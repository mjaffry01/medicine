// Where to look when openFDA has no label: India's own list of approved medicines, then Wikipedia.
import 'dart:convert';
import 'dart:io';

import 'clinic/regulatory.dart';
import 'clinic/rules.dart';

/// One line of CDSCO's lists: what a medicine was approved for in India.
typedef Approval = ({String name, String use, String date, String url, Set<String> made});

var approvals = const <Approval>[];

/// "Tabs.", "cap" and "inj." as whole words, so that they are not taken for part of the medicine's name.
String _spelledOut(String name) => name
    .replaceAll(RegExp(r'\bdisp\b\.?', caseSensitive: false), 'dispersible ')
    .replaceAll(RegExp(r'\btabs?\b\.?', caseSensitive: false), ' tablet ')
    .replaceAll(RegExp(r'\bcaps?\b\.?', caseSensitive: false), ' capsule ')
    .replaceAll(RegExp(r'\binj\b\.?', caseSensitive: false), ' injection ');

/// The lists as get_cdsco.py saved them. CDSCO does not allow copies to be passed on, so the file is not in the code.
void readApprovals(String folder) {
  final f = File('$folder/cdsco.json');
  if (!f.existsSync()) return;
  approvals = [
    for (final x in jsonDecode(f.readAsStringSync()) as List)
      // Some lines only say that a use or strength was added, which tells a reader nothing.
      if (!RegExp(
            r'(veterinary)|^((same )?as (earlier |already )?approved|additional (higher |lower )?(strength|dosage form|indication)s?|-+)\W*$',
            caseSensitive: false,
          ).hasMatch(x['use'] as String) &&
          !_wrongInTheList(x['match'] as String, x['use'] as String))
        (
          name: x['match'] as String,
          use: x['use'] as String,
          date: x['date'] as String,
          url: x['url'] as String,
          made: ingredientsOf(_spelledOut(x['match'] as String)).keys.map(plainIngredient).toSet(),
        ),
  ];
}

/// How it is given, or a salt of perindopril, left in an ingredient's name.
final _given = RegExp(
  r'\b(inhalation|inhaler|respules?|rotacaps?|nebuli[sz]er|metered|dose|actuation|pressurised|prefilled|pen|rectal|suppository|'
  r'vaginal|pessary|buccal|oromucosal|lozenge|infusion|cartridge|micronized|transdermal|patch|hour|arginine|erbumine|tosylate|'
  r'besilate|and/or)\b|[/]|\s-\s',
);
String plainIngredient(String i) => i.replaceAll(_given, ' ').replaceAll(RegExp(r'\s+'), ' ').trim();

/// Lines that are wrong in CDSCO's own lists: the start of the medicine's name, and a word of the use beside it.
const _wrong = {
  // An anabolic steroid with a herpes medicine's use (no. 160, 1987).
  'stanozolol': 'herpes',
  // A cancer medicine with the use of medroxyprogesterone, two lines below it (no. 60, 2014).
  'paclitaxel': 'endometriosis',
};
bool _wrongInTheList(String name, String use) =>
    _wrong.entries.any((w) => name.toLowerCase().startsWith(w.key) && use.toLowerCase().contains(w.value));

/// Approvals of exactly [wanted], the newest first. At most four, since one medicine can have many strengths.
List<Map<String, String>> approvalsOf(Set<String> wanted, String form) {
  final seen = <String>{};
  // The form that was clicked comes first.
  final ordered = [
    for (final same in [true, false])
      for (final a in approvals.reversed)
        if ((formInName(a.name) == form) == same) a,
  ];
  return [
    for (final a in ordered)
      if (a.made.length == wanted.length && a.made.containsAll(wanted) && seen.add(a.use.toLowerCase()))
        {'name': a.name, 'use': a.use, 'date': a.date, 'url': a.url},
  ].take(4).toList();
}

final _http = HttpClient()
  ..connectionTimeout = const Duration(seconds: 10)
  ..userAgent = 'medicine-search/1.0';

const _parts = {
  'What it is used for': ['Medical uses', 'Medical use', 'Uses', 'Indications'],
  'How it works': ['Mechanism of action', 'Mechanism'],
  'Side effects': ['Side effects', 'Adverse effects', 'Side-effects'],
  'Who should not take it': ['Contraindications'],
};

/// The Wikipedia article on [ingredient], or null when there is none or it is not about a medicine.
Future<Map<String, dynamic>?> wikipedia(String ingredient) async {
  final title = ingredient[0].toUpperCase() + ingredient.substring(1);
  final r = await (await _http.getUrl(
    Uri.https('en.wikipedia.org', '/w/api.php', {
      'action': 'query', 'format': 'json', 'formatversion': '2', 'redirects': '1', 'titles': title, 'prop': 'extracts', //
      'explaintext': '1',
    }),
  )).close().timeout(const Duration(seconds: 20));
  final body = await utf8.decodeStream(r);
  if (r.statusCode != 200) throw 'Wikipedia said ${r.statusCode}';
  final page = (jsonDecode(body)['query']?['pages'] as List?)?.firstOrNull as Map<String, dynamic>?;
  final text = page?['extract'] as String? ?? '';
  final found = page?['title'] as String? ?? '';
  final lead = text.split(RegExp(r'\n=')).first.trim();
  if (!RegExp(
    r'medic|drug|antibiotic|treat|vitamin|supplement|vaccine|hormone|enzyme|relaxant|inhibitor|agonist|antagonist|pharma',
    caseSensitive: false,
  ).hasMatch(lead))
    return null;
  String? section(List<String> heads) {
    for (final h in heads) {
      final m = RegExp('^(=+) ${RegExp.escape(h)} =+\$', multiLine: true, caseSensitive: false).firstMatch(text);
      if (m == null) continue;
      // Up to the next heading of the same or a higher level; smaller headings inside it go.
      final rest = text.substring(m.end);
      final end = RegExp('^={2,${m[1]!.length}} [^=]', multiLine: true).firstMatch(rest);
      final s = rest.substring(0, end?.start ?? rest.length).replaceAll(RegExp(r'^=+.*=+$', multiLine: true), '').trim();
      if (s.isNotEmpty) return s;
    }
    return null;
  }

  List<Map<String, String>> blocks(String s) => [
    for (final p in s.split('\n'))
      if (p.trim().isNotEmpty) {'p': p.trim()},
  ];
  return {
    'title': found,
    'url': 'https://en.wikipedia.org/wiki/${Uri.encodeComponent(found.replaceAll(' ', '_'))}',
    'sections': [
      {'title': 'In short', 'blocks': blocks(lead).take(3).toList()},
      for (final MapEntry(:key, :value) in _parts.entries)
        if (section(value) case final s?) {'title': key, 'blocks': blocks(s)},
    ],
  };
}
