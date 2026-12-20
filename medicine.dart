// Medicine: the names come from a private Google Sheet, a local Elasticsearch finds them, and openFDA says what they do.
// It listens on this computer only. Run with start.ps1, or:
//   dart medicine.dart            load the index, then open the page on port 8200
//   dart medicine.dart --compare  load the index, then measure both searches
import 'dart:convert';
import 'dart:io';

import 'clinic/guide.dart';
import 'clinic/models.dart';
import 'clinic/regulatory.dart';
import 'clinic/rules.dart';
import 'clinic/search.dart';
import 'fda.dart';
import 'names.dart';
import 'others.dart';
import 'sentence.dart';
import 'symptoms.dart';

const elastic = 'http://127.0.0.1:9200',
    namesIndex = 'medicine-names',
    guidesIndex = 'medicine-guides',
    fdaIndex = 'medicine-openfda',
    port = 8200;
final here = File.fromUri(Platform.script).parent;
final _http = HttpClient();
late final String _login;

Future<Map<String, dynamic>> ask(String method, String path, [Object? body, int? alsoFine]) async {
  final r = await _http.openUrl(method, Uri.parse('$elastic/$path'));
  r.headers
    ..set('authorization', 'Basic $_login')
    ..contentType = ContentType(
      body is String ? 'application' : 'application',
      body is String ? 'x-ndjson' : 'json',
      charset: 'utf-8',
    );
  if (body != null) r.add(utf8.encode(body is String ? body : jsonEncode(body)));
  final a = await r.close(), text = await utf8.decodeStream(a);
  if (a.statusCode >= 300 && a.statusCode != alsoFine) throw 'Elasticsearch said ${a.statusCode}: $text';
  return text.isEmpty ? {} : jsonDecode(text) as Map<String, dynamic>;
}

/// The git-ignored folder with the list. The C-DAC names in it may only be shared within India.
///
/// `list-folder.txt`, also git-ignored, can name a folder somewhere else.
final listFolder = () {
  final elsewhere = File('${here.path}/list-folder.txt');
  if (elsewhere.existsSync()) return Directory(elsewhere.readAsStringSync().trim());
  for (Directory? d = here; d != null; d = d.parent.path == d.path ? null : d.parent) {
    if (File('${d.path}/medicine-list/Medicines.xlsx').existsSync()) return Directory('${d.path}/medicine-list');
  }
  throw 'medicine-list/Medicines.xlsx was not found. Download the Google Sheet as Excel and put it there.';
}();

/// The private Google Sheet is the one list. Medicines.xlsx is only the copy of it that was fetched last.
final sheetId = () {
  final f = File('${listFolder.path}/google_sheet_id.txt');
  return f.existsSync() ? f.readAsStringSync().trim() : '';
}();

List<String> medicinesIn(String sheet) {
  final r = Process.runSync('python', ['${here.path}/read_excel.py', sheet], stdoutEncoding: utf8, stderrEncoding: utf8);
  if (r.exitCode != 0) throw 'The sheet could not be read. ${r.stderr}';
  if ('${r.stderr}'.trim().isNotEmpty) stderr.writeln('${r.stderr}'.trim());
  final found = const LineSplitter().convert(r.stdout as String).where((l) => l.isNotEmpty).toSet().toList();
  if (found.isEmpty) throw 'The sheet has no medicines in it.';
  return found;
}

List<String> names = const [], plains = const [];
List<bool> mixed = const [];
Set<String> _known = const {}, _ingredientWords = const {};

void useNames(List<String> list) {
  names = list;
  plains = [for (final n in list) plainName(n)];
  mixed = [for (final n in list) isMixed(n)];
  _known = list.toSet();
  _ingredientWords = ingredientWords(list);
}

var _updating = false;

/// Waits for the sheet that the browser is downloading, then makes it the list. The browser is signed in to Google, so
/// the sheet can stay private and this program needs no access to the account.
Future<String> updateList() async {
  if (_updating) throw 'An update is already running.';
  _updating = true;
  try {
    final from = DateTime.now().subtract(const Duration(seconds: 5)), until = DateTime.now().add(const Duration(seconds: 90));
    final downloads = Directory('${Platform.environment['USERPROFILE']}/Downloads');
    while (DateTime.now().isBefore(until)) {
      await Future<void>.delayed(const Duration(seconds: 1));
      for (final f in downloads.listSync().whereType<File>()) {
        if (!RegExp(r'^Medicines( ?\(\d+\))?\.xlsx$').hasMatch(f.uri.pathSegments.last) || f.lastModifiedSync().isBefore(from))
          continue;
        final before = _known, list = medicinesIn(f.path);
        f.copySync('${listFolder.path}/Medicines.xlsx');
        // Reading it at its place brings the SQLite copy up to date. The download has done its work.
        medicinesIn('${listFolder.path}/Medicines.xlsx');
        for (final made in [f.path, f.path.replaceFirst(RegExp(r'xlsx$'), 'sqlite')]) {
          if (File(made).existsSync()) File(made).deleteSync();
        }
        useNames(list);
        await load();
        return '${list.length} medicines. Added: ${_known.difference(before).length}. Removed: ${before.difference(_known).length}.';
      }
    }
    throw 'The sheet did not arrive. Open this page in the browser where you are signed in to Google, and try again.';
  } finally {
    _updating = false;
  }
}

/// The same order as AppState.findGenerics, which needs Flutter and so cannot be called here.
List<String> appSearch(String query) {
  final search = MedicineSearch(query), words = search.words;
  if (words.join().length < 3) return const [];
  final ranked = [<String>[], <String>[], <String>[], <String>[]];
  for (var i = 0; i < names.length; i++) {
    if (search.matchesPlain(plains[i])) ranked[(mixed[i] ? 2 : 0) + (plains[i].startsWith(words.first) ? 0 : 1)].add(names[i]);
  }
  return [for (final r in ranked) ...r];
}

Future<void> load() async {
  for (final i in [namesIndex, guidesIndex, usesIndex]) {
    await ask('DELETE', i, null, 404);
  }
  const one = {'number_of_shards': 1, 'number_of_replicas': 0};
  await ask('PUT', namesIndex, {
    'settings': {
      ...one,
      'analysis': {
        'char_filter': {
          'units': {'type': 'pattern_replace', 'pattern': r'(\d)(mg|mcg|ml|gm|g|iu)\b', 'replacement': r'$1 $2'},
        },
        'analyzer': {
          'medicine': {
            'tokenizer': 'standard',
            'char_filter': ['units'],
            'filter': ['lowercase'],
          },
        },
      },
    },
    'mappings': {
      'properties': {
        'name': {'type': 'keyword'},
        'plain': {'type': 'text', 'analyzer': 'medicine'},
        'everyday': {'type': 'keyword'},
        'mixed': {'type': 'boolean'},
        'guide': {'type': 'keyword'},
      },
    },
  });
  // Kept from the last start, so 400 only means that it is already there.
  {
    await ask('PUT', fdaIndex, {
      'settings': one,
      'mappings': {
        'properties': {
          'name': {'type': 'keyword'},
          'read': {'type': 'date'},
          'answer': {'type': 'text', 'index': false},
        },
      },
    }, 400);
  }
  final lines = StringBuffer();
  await ask('PUT', usesIndex, {'settings': one, 'mappings': usesMapping});
  final uses = usesFor(names);
  for (final (i, u) in uses.indexed) {
    lines
      ..writeln(
        jsonEncode({
          'index': {'_index': usesIndex, '_id': '$i'},
        }),
      )
      ..writeln(jsonEncode(u));
  }
  final everyday = [
    for (final MapEntry(:key, :value) in everydayWords.entries)
      (key, RegExp('\\b(${value.map((v) => RegExp.escape(plainName(v))).join('|')})')),
  ];
  for (var i = 0; i < names.length; i++) {
    final m = Medicine(id: '$i', salt: names[i]);
    lines
      ..writeln(
        jsonEncode({
          'index': {'_index': namesIndex, '_id': '$i'},
        }),
      )
      ..writeln(
        jsonEncode({
          'name': names[i],
          'plain': plains[i],
          'everyday': [
            for (final (keys, meant) in everyday)
              if (meant.hasMatch(plains[i])) ...keys,
          ],
          'mixed': mixed[i],
          'guide': guideIsWhole(m)
              ? 'whole'
              : guidesFor(m).isEmpty
              ? 'none'
              : 'part',
        }),
      );
  }
  const text = {'type': 'text', 'analyzer': 'english'};
  await ask('PUT', guidesIndex, {
    'settings': one,
    'mappings': {
      'properties': {
        for (final f in guideFields.keys) f: text,
        'sources': {'type': 'object', 'enabled': false},
      },
    },
  });
  for (final MapEntry(:key, value: g) in drugGuides.entries) {
    lines
      ..writeln(
        jsonEncode({
          'index': {'_index': guidesIndex, '_id': key},
        }),
      )
      ..writeln(
        jsonEncode({
          'name': g.name,
          'benefit': g.benefit,
          'tradeOff': g.tradeOff,
          'take': g.take,
          'avoid': g.avoid,
          'doses': [for (final d in g.doses) '${d.use}: ${d.dose}'],
          'older': g.older,
          'pregnancy': g.pregnancy,
          'illness': [for (final e in g.illness.entries) '${_illness[e.key] ?? e.key}: ${e.value}'],
          'sources': [
            for (final s in g.sources) {'name': s.name, 'url': s.url},
          ],
        }),
      );
  }
  final done = await ask('POST', '_bulk?refresh=true', lines.toString());
  if (done['errors'] == true) throw 'Some entries were not loaded.';
  print('Loaded ${names.length} medicines, ${drugGuides.length} guides and ${uses.length} uses.');
}

const _illness = {'bp': 'High BP', 'epilep': 'Epilepsy', 'diabet': 'Diabetes'};
const guideFields = {
  'name': 'Name',
  'benefit': 'Benefit',
  'tradeOff': 'Trade-off',
  'take': 'How to take it',
  'avoid': 'Avoid or take care',
  'doses': 'Adult dose',
  'older': 'Older people',
  'pregnancy': 'Pregnancy',
  'illness': 'With a long-term illness',
};

/// One typed word. Each way of matching has its own name with the word in it, because Elasticsearch
/// keeps only one of two that share a name, and the warning about a similar spelling depends on them.
Map<String, dynamic> _word(String w) {
  Map<String, dynamic> tier(String name, num boost, Map<String, dynamic> q) => {
    'constant_score': {'filter': q, 'boost': boost, '_name': '$name:$w'},
  };
  Map<String, dynamic> near(String field, int letters) => {
    'fuzzy': {
      field: {'value': w, 'fuzziness': letters, 'prefix_length': 1},
    },
  };
  final noDigit = !RegExp(r'\d').hasMatch(w);
  return {
    'dis_max': {
      'queries': [
        // Above a name, or "sugar" starts with sugar-free granules.
        // The app's everyday words are whole up to 3 letters, and beginnings of words from 4.
        tier('everyday', 11, {
          'terms': {
            'everyday': [w, for (var n = 4; n < w.length; n++) w.substring(0, n)],
          },
        }),
        tier('name', 10, {
          'match_phrase': {'plain': w},
        }),
        if (noDigit)
          tier('start', 7, {
            'prefix': {
              'plain': {'value': w},
            },
          }),
        if (w.length >= 5 && noDigit) ...[
          tier('guess1', 4, near('plain', 1)),
          if (w.length >= 6) tier('guess2', 3, near('plain', 2)),
          tier('guess3', 2, near('everyday', 1)),
        ],
      ],
    },
  };
}

/// Whether some typed word fits only by a similar spelling.
bool _guessed(List matched) {
  final sure = <String>{}, all = <String>{};
  for (final m in matched.cast<String>()) {
    final at = m.indexOf(':'), w = m.substring(at + 1);
    all.add(w);
    if (!m.startsWith('guess')) sure.add(w);
  }
  return all.difference(sure).isNotEmpty;
}

Future<Map<String, dynamic>> _names(List<String> words, int size, {bool any = false}) => ask('POST', '$namesIndex/_search', {
  'size': size,
  'track_total_hits': true,
  'query': {
    'bool': {
      'must': [
        if (any)
          {
            'bool': {
              'should': [for (final w in words) _word(w)],
            },
          }
        else
          for (final w in words) _word(w),
      ],
      'should': [
        {
          'constant_score': {
            'filter': {
              'term': {'mixed': false},
            },
            'boost': 2,
          },
        },
        // Only to settle ties: BM25 likes short names that contain the words.
        {
          'match': {
            'plain': {'query': words.join(' '), 'boost': 0.1},
          },
        },
      ],
    },
  },
});

const _noNames = {
  'hits': {
    'total': {'value': 0},
    'hits': <Map<String, dynamic>>[],
  },
  'took': 0,
};

typedef Hit = ({String name, String guide, bool guess});

Future<({List<Hit> hits, int total, int ms})> elasticSearch(String query, [int size = 20]) async {
  var words = apartUnits(plainName(query)).split(RegExp(r'[\s+,/()]+')).where((w) => w.isNotEmpty).toList();
  final said = words.where((w) => !fillers.contains(w)).toList();
  if (said.isNotEmpty) words = said;
  if (words.join().length < 3) return (hits: <Hit>[], total: 0, ms: 0);
  var a = await _names(words, size);
  final tidied = tidySentence(query);
  // The everyday words for sugar and pressure mean the medicines that lower them.
  if (isTooLow(tidied)) a = _noNames;
  if (a['hits']['total']['value'] == 0 && words.length > 1) {
    // A sentence: look for the medicine it names. Two that are never in one medicine are both shown.
    final named = medicineWords(tidied, _ingredientWords);
    final numbers = RegExp(r'\b\d+(\.\d+)?\b').allMatches(tidied).map((m) => m[0]!).take(2).toList();
    if (named.isNotEmpty) {
      if (numbers.isNotEmpty) a = await _names([...named, ...numbers], size);
      if (a['hits']['total']['value'] == 0) a = await _names(named, size);
      if (a['hits']['total']['value'] == 0) a = await _names(named, size, any: true);
    } else if (!isTooLow(tidied) && !asksAboutHarm(query) && !aboutThePatient(query).contains(allergyNote)) {
      // "Blood sugar" is two everyday words for one thing. When nothing fits both, use the one the app understands.
      final everyday = MedicineSearch(tidied).everyday;
      if (everyday != null) a = await _names([everyday], size);
    }
  }

  return (
    hits: [
      for (final h in a['hits']['hits'])
        (
          name: h['_source']['name'] as String,
          guide: h['_source']['guide'] as String,
          guess: _guessed((h['matched_queries'] as List?) ?? const []),
        ),
    ],
    total: a['hits']['total']['value'] as int,
    ms: a['took'] as int,
  );
}

/// The medicines that are for the problem that was typed. Nothing when a medicine's name was typed instead.
/// [named]: a medicine with exactly that name was found, so a symptom with a similar spelling is not looked for.
Future<Map<String, dynamic>?> symptomSearch(String query, bool named) async {
  Future<Map<String, dynamic>?> look(String query, String? meant) async {
    for (final (groups, whole, shown, left) in waysToLook(query, _ingredientWords)) {
      final a = (await ask('POST', '$usesIndex/_search', usesQuery(groups, all: whole)))['aggregations'];
      final found = a['medicines']['buckets'] as List;
      if (found.isEmpty) continue;
      return {
        'total': a['count']['value'],
        'all': whole,
        'meant': meant ?? shown,
        'left': left,
        'hits': [
          for (final b in found)
            if (b['top']['hits']['hits'][0] case final h)
              {
                for (final f in ['name', 'same', 'guide', 'made', 'date', 'url', 'limited']) f: h['_source'][f],
                'use': (h['highlight']?['use'] as List?)?.first ?? h['_source']['use'],
              },
        ],
      };
    }
    return null;
  }

  final found = await look(query, null);
  if (found != null || named) return found;
  final right = spelled(query);
  return right == null ? null : look(right, right);
}

Future<List<Map<String, dynamic>>> guideSearch(String query) async {
  if (query.trim().length < 3) return const [];
  final a = await ask('POST', '$guidesIndex/_search', {
    'size': 8,
    'query': {
      'multi_match': {
        'query': query,
        'type': 'most_fields',
        'fuzziness': 'AUTO',
        'prefix_length': 2,
        'minimum_should_match': 1,
        'fields': ['name^5', 'benefit^2', for (final f in guideFields.keys.skip(2)) f],
      },
    },
    'highlight': {
      'pre_tags': ['\u0001'],
      'post_tags': ['\u0002'],
      'number_of_fragments': 0,
      'fields': {for (final f in guideFields.keys.skip(1)) f: <String, dynamic>{}},
    },
  });
  return [
    for (final h in a['hits']['hits'])
      {
        'name': h['_source']['name'],
        'sources': h['_source']['sources'],
        'parts': [
          for (final f in guideFields.keys.skip(1))
            if (h['highlight']?[f] != null || f == 'benefit' || f == 'tradeOff')
              {
                'label': guideFields[f],
                'text': ((h['highlight']?[f] ?? [h['_source'][f]]) as List).join(' · '),
              },
        ],
      },
  ];
}

/// What the page shows for one medicine. An openFDA answer is kept in Elasticsearch for 30 days, so it opens at once next time.
Future<Map<String, dynamic>> medicineInfo(String name) async {
  final now = DateTime.now(), id = base64Url.encode(utf8.encode('$fdaVersion|$name')).replaceAll('=', '');
  final kept = await ask('GET', '$fdaIndex/_doc/$id', null, 404);
  var read = DateTime.tryParse('${kept['_source']?['read']}');
  Map<String, dynamic> fda;
  if (read != null && now.difference(read).inDays < 30) {
    fda = jsonDecode(kept['_source']['answer'] as String) as Map<String, dynamic>;
  } else {
    fda = await fdaFor(name);
    read = now;
    var whole = true;
    fda['wikipedia'] = [
      for (final i in (fda['missing'] as List).cast<String>().take(4))
        if (await wikipedia(i).then<Map<String, dynamic>?>((x) => x).catchError((Object e) {
              stderr.writeln('$i: $e');
              whole = false;
              return null;
            })
            case final article?)
          article,
    ];
    if (whole) await ask('PUT', '$fdaIndex/_doc/$id', {'name': name, 'read': now.toIso8601String(), 'answer': jsonEncode(fda)});
  }
  return {
    'name': name,
    'india': approvalsOf(ingredientsOf(name).keys.map(plainIngredient).toSet(), formInName(name)),
    'indiaParts': [
      for (final i in (fda['missing'] as List).cast<String>())
        if (fda['apart'] as bool)
          for (final a in approvalsOf({i}, formInName(name)).take(2)) a,
    ],
    'alerts': [
      for (final a in regAlerts(Medicine(id: 'x', salt: name, form: formInName(name)))) {'text': a.text, 'serious': a.blocks},
    ],
    'read': '${read.day}-${read.month}-${read.year}',
    'guides': [
      for (final g in guidesFor(Medicine(id: 'x', salt: name))) {'name': g.name, 'benefit': g.benefit, 'tradeOff': g.tradeOff},
    ],
    ...fda,
  };
}

Future<void> serve() async {
  final server = await HttpServer.bind(InternetAddress.loopbackIPv4, port);
  print('Open http://127.0.0.1:$port');
  server.listen((r) async {
    final out = r.response;
    try {
      // Another website must not be able to read the list through this page.
      if (!{'127.0.0.1:$port', 'localhost:$port'}.contains(r.headers.value('host'))) {
        out.statusCode = 403;
      } else if (r.uri.path == '/') {
        out.headers.contentType = ContentType.html;
        out.write(File('${here.path}/page.html').readAsStringSync());
      } else if (r.uri.path == '/search') {
        final q = r.uri.queryParameters['q'] ?? '', found = await elasticSearch(q, 40);
        final uses = await symptomSearch(q, found.hits.any((h) => !h.guess));
        out.headers.contentType = ContentType.json;
        out.write(
          jsonEncode({
            'total': found.total,
            'uses': uses,
            'hits': [
              for (final h in found.hits) {'name': h.name, 'guess': h.guess},
            ],
          }),
        );
      } else if (r.uri.path == '/list') {
        out.headers.contentType = ContentType.json;
        out.write(jsonEncode({'count': names.length, 'sheet': sheetId}));
      } else if (r.uri.path == '/update') {
        // Only this page may start it, not another website.
        if (r.method != 'POST' || r.headers.value('origin') != 'http://${r.headers.value('host')}') {
          out.statusCode = 403;
        } else {
          out.headers.contentType = ContentType.json;
          try {
            out.write(jsonEncode({'done': await updateList()}));
          } catch (e) {
            out.write(jsonEncode({'failed': e is String ? e : 'The list could not be updated. $e'}));
          }
        }
      } else if (r.uri.path == '/medicine') {
        final name = r.uri.queryParameters['name'] ?? '';
        if (!_known.contains(name)) {
          out.statusCode = 404;
        } else {
          final info = await medicineInfo(name);
          out.headers.contentType = ContentType.json;
          out.write(jsonEncode(info));
        }
      } else {
        out.statusCode = 404;
      }
    } catch (e) {
      out.statusCode = 500;
      stderr.writeln(e);
    }
    await out.close();
  });
}

/// Ingredients to misspell: those with a guide, and the ones proposed next.
const _tested = [
  'amoxicillin',
  'ceftriaxone',
  'azithromycin',
  'ciprofloxacin',
  'doxycycline',
  'nitrofurantoin',
  'paracetamol',
  'ibuprofen',
  'diclofenac',
  'naproxen',
  'etodolac',
  'nimesulide',
  'morphine',
  'carbamazepine',
  'lamotrigine',
  'phenytoin',
  'allopurinol',
  'levocetirizine',
  'cetirizine',
  'pantoprazole',
  'amlodipine',
  'metformin',
  'atorvastatin',
  'telmisartan',
  'losartan',
  'ramipril',
  'metoprolol',
  'hydrochlorothiazide',
  'glimepiride',
  'dapagliflozin',
  'pioglitazone',
  'cefixime',
  'cefuroxime',
  'ofloxacin',
  'metronidazole',
  'omeprazole',
  'domperidone',
  'ondansetron',
  'salbutamol',
  'montelukast',
  'prednisolone',
  'ambroxol',
  'aceclofenac',
  'tramadol',
];

Future<void> compare() async {
  final slips = <String, String Function(String)>{
    'spelled correctly': (w) => w,
    'one letter missing': (w) => w.replaceRange(w.length ~/ 2, w.length ~/ 2 + 1, ''),
    'two letters swapped': (w) {
      final i = w.length ~/ 2;
      return w.replaceRange(i, i + 2, w[i + 1] + w[i]);
    },
    'one letter doubled': (w) => w.replaceRange(3, 4, w[3] * 2),
    'a vowel wrong': (w) {
      final i = w.lastIndexOf(RegExp('[aeiou]'), w.length - 3);
      return w.replaceRange(i, i + 1, w[i] == 'e' ? 'a' : 'e');
    },
  };
  final missed = <String>[], mixUps = <String>[];
  var silent = 0;
  print('Right medicine first, out of ${_tested.length}:          Elasticsearch   App today');
  for (final MapEntry(:key, value: slip) in slips.entries) {
    var es = 0, app = 0;
    await Future.wait([
      for (final w in _tested)
        () async {
          final q = slip(w), want = plainName(w), hits = (await elasticSearch(q, 5)).hits, old = appSearch(q);
          bool right(String n) => RegExp('\\b${RegExp.escape(want)}').hasMatch(plainName(n));
          if (hits.isNotEmpty && right(hits.first.name)) {
            es++;
          } else {
            missed.add('$q -> ${hits.isEmpty ? 'nothing' : hits.first.name}');
          }
          if (old.isNotEmpty && right(old.first)) app++;
          if (q != w) silent += hits.where((h) => !h.guess && !plainName(h.name).contains(q)).length;
          final other = hits.where((h) => !right(h.name)).map((h) => h.name).firstOrNull;
          if (other != null && right(hits.first.name)) mixUps.add('$q -> $other');
        }(),
    ]);
    print('  ${key.padRight(36)} ${'$es'.padLeft(8)} ${'$app'.padLeft(14)}');
  }
  print('\nElasticsearch put another medicine first, or found nothing (${missed.length}):\n  ${missed.join('\n  ')}');
  print(
    '\nRight one first, but another medicine also in the top 5 (${mixUps.length}), such as:\n  ${mixUps.take(15).join('\n  ')}',
  );
  print('\nFound by a similar spelling but not marked so: $silent');
  print('\nEveryday words, first 3 from each:');
  for (final q in [
    'liver tonic',
    'blood sugar',
    'kidney stone',
    'high blood pressure',
    'diabetis',
    'diarrhoea',
    'cough syrup',
    'kideny',
    'amoxicillin 500',
    'paracetamol syrup',
    'telma',
  ]) {
    final e = await elasticSearch(q, 3), a = appSearch(q);
    print('  $q\n    E ${e.total}: ${e.hits.map((h) => h.name).join(' | ')}\n    A ${a.length}: ${a.take(3).join(' | ')}');
  }
  print('\nGuide searches:');
  for (final q in ['kidney disease', 'safe in pregnancy', 'stomach bleeding', 'take with food', 'raises potassium']) {
    print('  $q: ${(await guideSearch(q)).map((g) => g['name']).join(' | ')}');
  }
}

Future<void> main(List<String> args) async {
  final key = Platform.environment['MEDICINE_ELASTIC_PASSWORD'];
  if (key == null) {
    stderr.writeln('Start this with start.ps1, which passes on the password for the local Elasticsearch.');
    exit(1);
  }
  _login = base64Encode(utf8.encode('elastic:$key'));
  useNames(medicinesIn('${listFolder.path}/Medicines.xlsx'));
  final lists = File('${listFolder.path}/cdsco.json');
  if (lists.existsSync()) readApprovals(lists.readAsStringSync());
  await load();
  if (args.contains('--compare')) {
    await compare();
    exit(0);
  }
  await serve();
}
