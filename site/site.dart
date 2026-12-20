// The public page's own part, compiled to JavaScript by build_site.py. It does in the browser what medicine.dart does on the
// computer, but holds no list: the doctor adds it from the Google Sheet that was shared with them, and it stays in their
// browser. No guides and nothing from CDSCO either: the guides are drafts, and CDSCO does not allow copies.
import 'dart:convert';
import 'dart:js_interop';

import '../clinic/models.dart';
import '../clinic/regulatory.dart';
import '../clinic/rules.dart';
import '../fda.dart';
import '../names.dart';
import '../others.dart' show wikipedia;
import '../sentence.dart' show asksAboutHarm;
import '../spelling.dart';
import '../symptoms.dart';

@JS('site')
external set _site(JSObject o);

extension type _Site._(JSObject _) implements JSObject {
  external factory _Site({JSFunction use, JSFunction read, JSFunction search, JSFunction medicine, JSFunction symptom});
}

void main() {
  JSPromise<JSString> later(Future<Object?> f) => f.then((x) => jsonEncode(x).toJS).toJS;
  _site = _Site(
    use: ((JSString names) => useNames((jsonDecode(names.toDart) as List).cast<String>())).toJS,
    read: ((JSString csv) => jsonEncode(medicinesIn(csv.toDart)).toJS).toJS,
    search: ((JSString q) => jsonEncode(search(q.toDart)).toJS).toJS,
    medicine: ((JSString name) => later(medicineInfo(name.toDart))).toJS,
    symptom: ((JSString q) => later(symptomSearch(q.toDart))).toJS,
  );
}

NameSearch _names = NameSearch(const []);
SpellCheck _spelling = SpellCheck(const [], const {});
ByIngredients _list = ByIngredients(const []);

/// The list's medicines by the name an American label would have, to find them from a label.
final _byLabel = <String, List<String>>{};

void useNames(List<String> names) {
  _names = NameSearch(names);
  _spelling = SpellCheck(names, _names.ingredients);
  _list = ByIngredients(names);
  _byLabel.clear();
  _looked.clear();
  for (final key in _list.names.keys) {
    (_byLabel[looseKey(key.split('|').map(americanName))] ??= []).add(key);
  }
}

/// The rows of a CSV file.
List<List<String>> _rows(String csv) {
  final rows = <List<String>>[], cell = StringBuffer();
  var row = <String>[], quoted = false;
  for (var i = 0; i < csv.length; i++) {
    final c = csv[i];
    if (quoted) {
      if (c != '"') {
        cell.write(c);
      } else if (i + 1 < csv.length && csv[i + 1] == '"') {
        cell.write(csv[++i]);
      } else {
        quoted = false;
      }
    } else if (c == '"') {
      quoted = true;
    } else if (c == ',' || c == '\n') {
      row.add('$cell'.trim());
      cell.clear();
      if (c == '\n') {
        rows.add(row);
        row = [];
      }
    } else {
      cell.write(c);
    }
  }
  if (cell.isNotEmpty || row.isNotEmpty) rows.add([...row, '$cell'.trim()]);
  return rows;
}

/// The Medicine column of the sheet, or nothing when it has none.
List<String> medicinesIn(String csv) {
  final rows = _rows(csv.replaceFirst('\uFEFF', ''));
  if (rows.isEmpty) return const [];
  final at = rows.first.indexWhere((c) => c.toLowerCase() == 'medicine');
  if (at < 0) return const [];
  return {
    for (final r in rows.skip(1))
      if (r.length > at && r[at].isNotEmpty) r[at].replaceAll(RegExp(r'\s+'), ' '),
  }.toList();
}

Map<String, dynamic> search(String typed) {
  final spelling = _spelling.check(typed), query = spelling.fixed;
  final found = _names.find(query, 40);
  return {
    'total': found.total,
    'spelling': spellingShown(spelling),
    // A known problem is looked up without a press of the button.
    'problem': !asksAboutHarm(query) && problemsIn(query).said.isNotEmpty,
    'hits': [
      for (final h in found.hits) {'name': h.name, 'guess': h.guess},
    ],
  };
}

final _kept = <String, Map<String, dynamic>>{};

Future<Map<String, dynamic>> medicineInfo(String name) async {
  if (_kept[name] case final kept?) return kept;
  final fda = await fdaFor(name), now = DateTime.now();
  var whole = true;
  final articles = <Map<String, dynamic>>[];
  for (final i in (fda['missing'] as List).cast<String>().take(4)) {
    try {
      if (await wikipedia(i) case final article?) articles.add(article);
    } catch (_) {
      whole = false;
    }
  }
  final info = {
    'name': name,
    'guides': const [], 'india': const [], 'indiaParts': const [], //
    'alerts': [
      for (final a in regAlerts(Medicine(id: 'x', salt: name, form: formInName(name)))) {'text': a.text, 'serious': a.blocks},
    ],
    'read': '${now.day}-${now.month}-${now.year}',
    'wikipedia': articles,
    ...fda,
  };
  if (whole) _kept[name] = info;
  return info;
}

/// The medicines in the list whose American label says that they are for the problem. Only the first 20, since each one's label
/// is read to be sure, and openFDA answers 1,000 questions a day.
Future<Map<String, dynamic>> symptomSearch(String query) async {
  Future<Map<String, dynamic>?> look(List<List<String>> groups, bool whole, String? meant) async {
    final asked = [
      '(${[
        for (final g in groups) '(${[for (final w in g) 'indications_and_usage:"$w"'].join(' OR ')})',
      ].join(whole ? ' AND ' : ' OR ')})',
      '_exists_:openfda.application_number',
      // Labels of medicines for high BP all mention diabetes and cholesterol in this advice.
      if (!groups.any((g) => g.contains('hypertension'))) 'NOT indications_and_usage:"comprehensive cardiovascular risk"',
    ].join(' AND ');
    final names = await askFda({'search': asked, 'count': 'openfda.generic_name.exact', 'limit': '1000'});
    final found = <String, List<String>>{};
    for (final x in names?['results'] as List? ?? const []) {
      final generic = x['term'] as String;
      for (final key in _byLabel[looseKeyOf(generic)] ?? const <String>[]) {
        if (sameMedicine(generic, key.split('|').map(americanName).toList())) (found[key] ??= []).add(generic);
      }
    }
    if (found.isEmpty) return null;
    // Single medicines first, then those with the most labels.
    final keys = [...found.keys.where((k) => !k.contains('|')), ...found.keys.where((k) => k.contains('|'))];
    final hits = await Future.wait([
      for (final key in keys.take(20))
        () async {
          final r = await askFda({
            'search': '$asked AND (${found[key]!.take(4).map((g) => 'openfda.generic_name.exact:"$g"').join(' OR ')})',
            'sort': 'effective_time:desc',
            'limit': '1',
          });
          final label = r?['results']?[0] as Map<String, dynamic>?;
          if (label == null) return null;
          final use = (label['indications_and_usage'] as List).join(' ');
          final open = _list.fit(key, ((label['openfda']?['route'] as List?) ?? const []).cast<String>());
          final says = _saying(use, groups, whole);
          return open.isEmpty || says == null
              ? null
              : {
                  'name': open.first, 'same': open.length, 'limited': _list.limited(open.first), 'use': says, //
                  'guide': false, 'date': '', 'made': (label['openfda']['generic_name'] as List).first,
                };
        }(),
    ]);
    final sure = hits.nonNulls.toList();
    return sure.isEmpty ? null : {'total': sure.length, 'more': keys.length > 20, 'all': whole, 'meant': meant, 'hits': sure};
  }

  final q = _spelling.check(query).fixed;
  for (final (groups, whole, shown, left) in waysToLook(q, _names.ingredients)) {
    final found = _looked['$whole $groups'] ??= await look(groups, whole, null) ?? const {};
    if (found.isNotEmpty) return {...found, 'meant': shown, 'left': left};
  }
  return {'total': 0, 'hits': const []};
}

/// What was found before, since openFDA answers only so many questions a day.
final _looked = <String, Map<String, dynamic>>{};

/// The sentence of [use] that names each problem, with its words marked, or null when the label only mentions them otherwise.
String? _saying(String use, List<List<String>> groups, bool whole) {
  RegExp any(List<String> g) =>
      RegExp('\\b(${g.map(RegExp.escape).join('|').replaceAll(' ', r'[ -]+')})\\b', caseSensitive: false);
  final sentences = use.replaceAll(RegExp(r'\s+'), ' ').split(RegExp(r'(?<=[.;:•])\s+(?=[A-Z•(])'));
  final out = <String>{};
  for (final g in groups) {
    final words = any(g);
    final said = sentences.where((s) => isFor(s, words) && words.hasMatch(s)).firstOrNull;
    if (said != null) {
      out.add(said);
    } else if (whole) {
      return null;
    }
  }
  if (out.isEmpty) return null;
  final all = any(groups.expand((g) => g).toList());
  return out
      .map((s) {
        final at = all.firstMatch(s)!.start, from = s.length <= 260 || at < 120 ? 0 : s.indexOf(' ', at - 100) + 1;
        final to = s.length - from <= 260 ? s.length : s.lastIndexOf(' ', from + 250);
        return '${from > 0 ? '… ' : ''}${s.substring(from, to)}${to < s.length ? ' …' : ''}';
      })
      .join(' ')
      .replaceAllMapped(all, (m) => '\u0001${m[0]}\u0002');
}
