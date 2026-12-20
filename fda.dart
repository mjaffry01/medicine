// What openFDA says about a medicine: the text of United States labels, tidied for reading but not reworded.
import 'dart:convert';

import 'clinic/regulatory.dart';
import 'net_io.dart' if (dart.library.js_interop) 'net_web.dart';
import 'others.dart';

/// Raise this when the tidying changes, so that kept answers are fetched again.
const fdaVersion = 3;
const _api = 'https://api.fda.gov/drug/label.json';

/// American names, by the name [ingredientsOf] uses. Only where it is the same substance.
String americanName(String i) => _american[i] ?? i;

const _american = {
  'mecobalamin': 'methylcobalamin',
  'ursodeoxycholic acid': 'ursodiol',
  'alendronic acid': 'alendronate',
  'calcipotriol': 'calcipotriene',
  'ethinylestradiol': 'ethinyl estradiol', 'ciclosporine': 'cyclosporine', 'hyoscine': 'scopolamine', 'retinol': 'vitamin a',
  'nicotinamide': 'niacinamide', 'human regular insulin': 'insulin human', 'levamlodipine': 'levamlodipine',
  'paracetamol': 'acetaminophen', 'salbutamol': 'albuterol', 'levosalbutamol': 'levalbuterol', 'glibenclamide': 'glyburide', //
  'rifampicin': 'rifampin', 'clavulan': 'clavulanate', 'adrenaline': 'epinephrine', 'noradrenaline': 'norepinephrine',
  'pethidine': 'meperidine', 'isoprenaline': 'isoproterenol', 'suxamethonium': 'succinylcholine', 'aciclovir': 'acyclovir',
  'valproate': 'divalproex', 'phytomenadione': 'phytonadione', 'vitamin b12': 'cyanocobalamin', 'ciclosporin': 'cyclosporine',
  'vitamin c': 'ascorbic acid', 'vitamin b1': 'thiamine', 'vitamin b6': 'pyridoxine', 'torasemide': 'torsemide',
  'cefalexin': 'cephalexin', 'beclometasone': 'beclomethasone', 'mesalazine': 'mesalamine', 'ispaghula husk': 'psyllium husk',
  'acetylsalicylic acid': 'aspirin', 'glyceryl trinitrate': 'nitroglycerin', 'colecalciferol': 'cholecalciferol',
  'vitamin d3': 'cholecalciferol', 'hyoscine butylbromide': 'hyoscine butylbromide', 'lignocaine': 'lidocaine',
};

/// Words that may stand beside the ingredient in a label's name without making it another medicine.
final _besides = RegExp(
  r'^(hydrochloride|hcl|dihydrochloride|hydrobromide|hbr|maleate|fumarate|besylate|mesylate|sodium|potassium|magnesium|calcium|'
  r'citrate|sulfate|phosphate|acetate|succinate|tartrate|nitrate|trihydrate|dihydrate|monohydrate|hemihydrate|anhydrous|'
  r'tromethamine|proxetil|axetil|dipropionate|valerate|propionate|gluconate|mononitrate|furoate|medoxomil|strontium|acid|'
  r'axetil|propanediol|benzoate|disodium|hydrate|bromide|er|xr|dr|ec|mg|mcg|ml|tablets?|capsules?|oral|susp(ension)?|solution|'
  r'injection|cream|gel|ointment|topical|extended|delayed|release|for|and|usp|film|coated|[\d.%]+)$',
);

/// How the product is given, as openFDA names it, or an empty list when the name does not say.
List<String> routesFor(String name) {
  final n = name.toLowerCase();
  for (final (words, routes) in [
    (r'\beyes?\b|op[ht]*halmic|ocular', ['OPHTHALMIC']),
    (r'\bears?\b|otic\b', ['AURICULAR (OTIC)']),
    (r'nasal', ['NASAL']),
    (r'vaginal|pessar', ['VAGINAL']),
    (r'rectal|supposit|enema', ['RECTAL']),
    (r'inhal|respul|rotacap|nebuli', ['RESPIRATORY (INHALATION)']),
    (r'inject|infusion|\bvial|ampoule|insulin', ['INTRAVENOUS', 'INTRAMUSCULAR', 'SUBCUTANEOUS']),
    (r'cream|ointment|\bgel\b|lotion|cutaneous|topical|shampoo|soap', ['TOPICAL', 'CUTANEOUS']),
    (r'tab|cap(s|\b)|oral|syrup|suspension|sachet|lozenge|granule|drops', ['ORAL']),
  ]) {
    if (RegExp(words).hasMatch(n)) return routes;
  }
  return const [];
}

/// The answer, or null when openFDA has nothing that fits.
Future<Map<String, dynamic>?> askFda(Map<String, String> query) async {
  final (status, text) = await fetchText(Uri.parse(_api).replace(queryParameters: query));
  if (status == 404) return null;
  if (status != 200) throw 'openFDA said $status';
  return jsonDecode(text) as Map<String, dynamic>;
}

List<String> _parts(String generic) => generic
    .toLowerCase()
    .split(RegExp(r'\s+and\s+|\s*[,;/+&]\s*(?:and\s+)?|\s+with\s+'))
    .where((p) => p.trim().isNotEmpty)
    .toList();

/// A label's name without salts and forms, to look it up. [sameMedicine] has to confirm what is found with it.
String looseKey(Iterable<String> parts) => ([
  for (final p in parts) p.toLowerCase().split(RegExp(r'\s+')).where((x) => x.isNotEmpty && !_besides.hasMatch(x)).join(' '),
]..sort()).join('|');
String looseKeyOf(String generic) => looseKey(_parts(generic));

/// Whether a label's name is exactly these ingredients, each with at most its salt.
bool sameMedicine(String generic, List<String> wanted) {
  final parts = _parts(generic);
  if (parts.length != wanted.length) return false;
  final left = [...wanted];
  for (final p in parts) {
    final i = left.indexWhere((w) {
      final m = RegExp('(^|\\s)${RegExp.escape(w)}(\\s|\$)').firstMatch(p);
      if (m == null) return false;
      return p.replaceRange(m.start, m.end, ' ').split(RegExp(r'\s+')).where((x) => x.isNotEmpty).every(_besides.hasMatch);
    });
    if (i < 0) return false;
    left.removeAt(i);
  }
  return true;
}

final _salt = RegExp(
  r'\b(succinate|tartrate|fumarate|maleate|besylate|mesylate|phosphate|acetate|axetil|proxetil|dipropionate|valerate|propionate|furoate|'
  r'mononitrate|dinitrate|palmitate|decanoate|epolamine)\b',
);

/// A salt in the name that can change how the medicine is dosed, or null.
String? saltIn(String name) => _salt.firstMatch(name.toLowerCase())?[0];

bool isSlow(String name) =>
    RegExp(r'\b(prolonged|extended|sustained|modified|controlled|sr|er|xr|mr|cr)\b').hasMatch(name.toLowerCase());

/// "500 mg", as labels write it, or null when the name gives no single strength.
String? strengthText(double? mg) {
  if (mg == null || mg <= 0) return null;
  String n(double x) => x == x.roundToDouble() ? '${x.round()}' : '$x';
  return mg < 0.5 ? '${n(double.parse((mg * 1000).toStringAsFixed(3)))} mcg' : '${n(mg)} mg';
}

/// The newest label of exactly [wanted], one for the same route and for a prescription first.
Future<Map<String, dynamic>?> _label(String name, List<String> wanted, List<String> routes, [double? mg]) async {
  final all = wanted.map((w) => 'openfda.generic_name:"$w"').join(' AND ');
  final names = await askFda({'search': all, 'count': 'openfda.generic_name.exact', 'limit': '1000'});
  final fit = [
    for (final x in names?['results'] ?? const [])
      if (sameMedicine(x['term'] as String, wanted)) x['term'] as String,
  ].take(6).toList();
  if (fit.isEmpty) return null;
  // Only products with an application number, which leaves out homeopathic and other unreviewed ones.
  final named = '(${fit.map((n) => 'openfda.generic_name.exact:"$n"').join(' OR ')}) AND _exists_:openfda.application_number';
  final route = routes.isEmpty ? '' : ' AND (${routes.map((r) => 'openfda.route.exact:"$r"').join(' OR ')})';
  const rx = ' AND openfda.product_type.exact:"HUMAN PRESCRIPTION DRUG"';
  // The same strength first: without it, a 500 mg tablet can get the label of a children's product.
  final amount = strengthText(mg);
  final strong = amount == null
      ? ''
      : ' AND (${[
          for (final f in ['active_ingredient', 'dosage_forms_and_strengths', 'package_label_principal_display_panel', 'how_supplied'])
            for (final a in {amount, amount.replaceAll(' ', ''), if (mg! >= 1000) '${mg / 1000} g'.replaceFirst('.0 ', ' ')}) '$f:"$a"',
        ].join(' OR ')})';
  // The salt and slow release change the dose, so they matter more than the strength.
  final salt = wanted.length == 1 ? saltIn(name) : null;
  final kind = [
    if (salt != null) ' AND openfda.substance_name:"$salt"',
    if (isSlow(name))
      ' AND (openfda.generic_name:"extended" OR openfda.brand_name:"extended" OR dosage_forms_and_strengths:"extended")',
  ].join();
  for (final extra in {
    '$kind$strong$route$rx', '$kind$strong$route', '$kind$route$rx', '$kind$route', //
    '$strong$route$rx', '$strong$route', '$route$rx', route, rx, '',
  }) {
    final found = await askFda({'search': '$named$extra', 'sort': 'effective_time:desc', 'limit': '1'});
    if (found != null) return found['results'][0] as Map<String, dynamic>;
  }
  return null;
}

/// Everything the page shows for [name]: one label for the product, or one for each ingredient.
Future<Map<String, dynamic>> fdaFor(String name) async {
  final amounts = <String, double?>{
    for (final MapEntry(:key, :value) in ingredientsOf(name).entries)
      // Two medicines under one name, and the way it is given left in the name.
      if (key == 'sulfamethoxazole trimethoprim') ...{
        'sulfamethoxazole': null,
        'trimethoprim': null,
      } else if (key.startsWith('amoxicillin clavulan')) ...{
        'amoxicillin': null,
        'clavulan': null,
      } else
        plainIngredient(key): value,
  }..remove('');
  final ingredients = amounts.keys.toList(), routes = routesFor(name);
  final wanted = [for (final i in ingredients) _american[i] ?? i];
  if (wanted.isEmpty)
    return {
      'labels': [],
      'missing': [name],
      'apart': false,
    };
  final mg = wanted.length == 1 ? amounts.values.single : null;
  final whole = await _label(name, wanted, routes, mg);
  if (whole != null)
    return {
      'labels': [tidyLabel(name, whole, wanted.join(' + '), routes, mg)],
      'missing': [],
      'apart': false,
    };
  if (wanted.length == 1) return {'labels': [], 'missing': ingredients, 'apart': false};
  final labels = <Map<String, dynamic>>[], missing = <String>[];
  for (var i = 0; i < wanted.length && i < 6; i++) {
    final one = await _label(name, [wanted[i]], routes, amounts[ingredients[i]]);
    one == null ? missing.add(ingredients[i]) : labels.add(tidyLabel(name, one, wanted[i], routes, amounts[ingredients[i]]));
  }
  missing.addAll(ingredients.skip(6));
  return {'labels': labels, 'missing': missing, 'apart': true};
}

/// The parts worth reading, in the order a reader needs them, with the label's own names for each.
const _sections = [
  ('Most serious warnings', ['boxed_warning']),
  ('What it is used for', ['indications_and_usage', 'purpose']),
  ('Dose and how to take it', ['dosage_and_administration']),
  ('Who should not take it', ['contraindications', 'do_not_use']),
  ('Side effects', ['adverse_reactions', 'stop_use']),
  ('Warnings', ['warnings_and_cautions', 'warnings', 'ask_doctor', 'ask_doctor_or_pharmacist', 'when_using', 'precautions']),
  ('With other medicines', ['drug_interactions']),
  ('Pregnancy', ['pregnancy', 'pregnancy_or_breast_feeding']),
  ('Children', ['pediatric_use']),
  ('Older people', ['geriatric_use']),
  ('If too much is taken', ['overdosage']),
  ('How it works', ['mechanism_of_action']),
];

Map<String, dynamic> tidyLabel(String name, Map<String, dynamic> l, String asked, List<String> routes, [double? mg]) {
  final fda = l['openfda'] as Map<String, dynamic>? ?? const {};
  String first(String key) => ((fda[key] as List?) ?? const ['']).first as String;
  final given = ((fda['route'] as List?) ?? const []).cast<String>();
  final date = '${l['effective_time'] ?? ''}';
  final amount = strengthText(mg);
  final said = [
    for (final k in ['active_ingredient', 'dosage_forms_and_strengths', 'package_label_principal_display_panel', 'how_supplied'])
      if (l[k] case final List x) x.join(' '),
  ].join(' ').replaceAll(RegExp(r'\s+'), '').replaceAll(',', '').toLowerCase();
  if (amount != null && mg! >= 1000 && said.contains('${mg / 1000}g'.replaceFirst('.0g', 'g'))) mg = null;
  final called = '${first('generic_name')} ${first('brand_name')} ${((fda['substance_name'] as List?) ?? const []).join(' ')}'
      .toLowerCase();
  final salt = asked.contains(' + ') ? null : saltIn(name), slow = isSlow(name);
  final slowLabel = called.contains('extended') || isSlow(called);
  return {
    'asked': asked,
    'otherSalt': salt != null && !called.contains(salt) ? salt : '',
    'otherRelease': slow
        ? (slowLabel || said.contains('extended') ? '' : 'slow')
        : slowLabel
        ? 'plain'
        : '',
    // Set when the label does not mention the strength that was clicked.
    'otherStrength':
        amount != null && mg != null && !RegExp('(?<![\\d.])${RegExp.escape(amount.replaceAll(' ', ''))}').hasMatch(said)
        ? amount
        : '',
    'brand': first('brand_name'),
    'children': RegExp(r"child|infant|pediatric|junior|\bkids?\b", caseSensitive: false).hasMatch(first('brand_name')),
    'generic': first('generic_name'),
    'maker': first('manufacturer_name'),
    'route': given.join(', ').toLowerCase(),
    'otherRoute': routes.isNotEmpty && given.isNotEmpty && !given.any(routes.contains),
    'date': date.length == 8 ? '${date.substring(6)}-${date.substring(4, 6)}-${date.substring(0, 4)}' : '',
    'url': 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${l['set_id']}',
    'sections': [
      for (final (title, keys) in _sections)
        if ([
              for (final k in keys)
                if (l[k] case final List texts)
                  ...tidyText(texts.join(' '), k, ((l['${k}_table'] as List?) ?? const []).cast<String>()),
            ]
            case final blocks when blocks.isNotEmpty)
          {'title': title, 'blocks': blocks},
    ],
  };
}

String _plain(String html) => html
    .replaceAll(RegExp(r'<[^>]*>'), ' ')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll(RegExp(r'&(nbsp|#160);'), ' ')
    .replaceAll('&amp;', '&')
    .replaceAll(RegExp(r'\s+'), ' ')
    .trim();

String _noReferences(String s) => s
    .replaceAll(RegExp(r'\[\s*see[^\]]*\]', caseSensitive: false), '')
    .replaceAll(RegExp(r'\(\s*see[^()]*(\([^()]*\)[^()]*)*\)', caseSensitive: false), '')
    .replaceAll(RegExp(r'[(\[]\s*\d{1,2}(\.\d+)?(\s*(,|and|-)\s*\d{1,2}(\.\d+)?)*\s*[)\]](?!\s*(mg|mcg|%|days))'), '')
    .replaceAllMapped(RegExp(r'\s+([.,;:)])'), (m) => m[1]!)
    .replaceAll(RegExp(r'\s+'), ' ')
    .trim();

/// Blocks to show: {h: heading}, {p: paragraph}, {li: bullet} or {table: rows}. The words are the label's own.
List<Map<String, dynamic>> tidyText(String text, String key, [List<String> tables = const []]) {
  text = text.replaceAll(RegExp(r'\s+'), ' ').trim();
  final rows = <List<List<String>>>[];
  for (final t in tables) {
    final table = [
      for (final r in RegExp(r'<tr[\s>].*?</tr>', dotAll: true).allMatches(t))
        [for (final c in RegExp(r'<t[dh](?:\s[^>]*)?(?:/>|>(.*?)</t[dh]>)', dotAll: true).allMatches(r[0]!)) _plain(c[1] ?? '')],
    ].where((r) => r.any((c) => c.isNotEmpty)).toList();
    if (table.isEmpty) continue;
    // The same table is also run together in the text. Take it out there and show it as a table.
    final words = _plain(t).split(' ').where((w) => w.isNotEmpty);
    final list = words.toList();
    String run(Iterable<String> w) => w.map(RegExp.escape).join(r'\s*');
    final at =
        RegExp(run(list)).firstMatch(text) ??
        // Footnote marks can differ, so its beginning and end are enough, if what is between is about as long.
        (list.length < 16
            ? null
            : RegExp('${run(list.take(6))}.{0,${_plain(t).length + 60}}?${run(list.skip(list.length - 5))}').firstMatch(text));
    if (at != null) text = text.replaceRange(at.start, at.end, ' \u0003${rows.length}\u0003 ');
    rows.add([for (final r in table) r.map(_noReferences).toList()]);
    if (at == null) text = '$text \u0003${rows.length - 1}\u0003';
  }
  text = text
      .replaceAll(RegExp(r'To report SUSPECTED ADVERSE.*?(medwatch\b\.?|1088\b\.?)', caseSensitive: false), '')
      .replaceAll(RegExp(r'See full prescribing information for complete boxed warning\.?', caseSensitive: false), '');
  // The page has its own titles. "Stop use" and "Do not use" stay, because they begin the sentence.
  if (key != 'stop_use' && key != 'do_not_use' && !key.startsWith('ask_') && key != 'when_using') {
    final title = key.replaceAll('_', r'[\s_]+').replaceFirst('contraindications', 'contraindications?');
    text = text.replaceFirst(
      RegExp(
        '^\\d{0,2}(?:\\.\\d+)?\\s*(?:$title|(?:boxed )?warnings?(?: and precautions)?|uses?|directions|purposes?)\\b\\s*:?\\s*(?:Risk Summary\\s)?',
        caseSensitive: false,
      ),
      '',
    );
  }
  final blocks = <Map<String, dynamic>>[], seen = StringBuffer(), runs = <String>{};
  String bare(String s) => s.toLowerCase().replaceAll(RegExp('[^a-z0-9]'), '');

  /// Labels say most things twice, in brief and in full. Anything with a number or a "not" that is new is kept.
  bool repeated(String s) {
    final x = bare(s);
    if (x.length > 25 && seen.toString().contains(x)) return true;
    final w = s
        .toLowerCase()
        .split(RegExp('[^a-z0-9.%]+'))
        .map((x) => x.replaceAll(RegExp(r'\.$'), ''))
        .where((x) => x.isNotEmpty)
        .toList();
    final fours = [for (var i = 0; i + 4 <= w.length; i++) w.skip(i).take(4).join(' ')],
        fresh = fours.where((r) => !runs.contains(r));
    final again =
        fours.length >= 12 &&
        fresh.length <= 4 &&
        !fresh.any((r) => RegExp(r'\d|\b(no|not|never|avoid|only|unless|except)\b').hasMatch(r));
    runs.addAll(fours);
    return again;
  }

  void prose(String s) {
    s = _noReferences(s);
    final bullets = s.split(RegExp(r'\s*[•●▪◦■\uF000-\uF0FF]\s*'));
    for (final (i, piece) in bullets.indexed) {
      final fresh = [
        for (final x in piece.trim().split(RegExp(r'(?<=[a-z0-9)%][.!?])\s+(?=[A-Z])')))
          if (bare(x).length > 2 && !repeated(x)) x.trim(),
      ];
      for (final x in fresh) {
        seen.write('${bare(x)}|');
      }
      if (i > 0) {
        if (fresh.isNotEmpty) blocks.add({'li': fresh.join(' ')});
      } else {
        for (var j = 0; j < fresh.length; j += 2) {
          blocks.add({'p': fresh.skip(j).take(2).join(' ')});
        }
      }
    }
  }

  // "2.1 Hypertension Telmisartan is..." starts a part called Hypertension.
  final starts = RegExp(r'(?:^|\s)\d{1,2}\.\d{1,2}\s+(?=[A-Z])');
  var from = 0;
  final cuts = [...starts.allMatches(text).map((m) => (m.start, m.end)), (text.length, text.length)];
  for (final (n, (at, next)) in cuts.indexed) {
    var part = text.substring(from, at);
    from = next;
    if (n > 0) {
      final words = part.split(' ');
      var run = 0;
      while (run < words.length &&
          run < 14 &&
          RegExp(r'^([(\[]?[A-Z0-9].*|and|or|of|in|with|for|the|to|on|by|from|&|–|-)$').hasMatch(words[run])) {
        run++;
      }
      // The last capital before a small letter begins the first sentence.
      var end = run - 1;
      while (end > 0 && !RegExp(r'^[(\[]?[A-Z]').hasMatch(words[end])) {
        end--;
      }
      if (end > 0 && end < 12 && !words.take(end).any((w) => RegExp(r'[.:•\u0003]').hasMatch(w))) {
        blocks.add({'h': _noReferences(words.take(end).join(' '))});
        part = words.skip(end).join(' ');
      }
    }
    for (final (i, piece) in part.split('\u0003').indexed) {
      i.isOdd ? blocks.add({'table': rows[int.parse(piece)]}) : prose(piece);
    }
  }
  // A heading with nothing under it says nothing.
  return [
    for (final (i, b) in blocks.indexed)
      if (!b.containsKey('h') || i + 1 < blocks.length && !blocks[i + 1].containsKey('h')) b,
  ];
}
