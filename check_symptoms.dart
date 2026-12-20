// Checks the symptom search on the open page: medicines that have to show for a symptom, and ones that must not, such as
// glucagon for high sugar, which it raises. Run: dart check_symptoms.dart
import 'dart:convert';
import 'dart:io';

/// Symptom: (has to show, must not show).
const _checks = {
  'blood sugar': ('metformin glimepiride gliclazide', 'glucagon desmopressin diazoxide'),
  'low blood sugar': ('glucagon', 'metformin glimepiride'),
  'high bp': ('amlodipine perindopril', 'testosterone bosentan sildenafil latanoprost timolol droxidopa'),
  'low bp': ('', 'amlodipine perindopril'),
  'glaucoma': ('timolol latanoprost', 'amlodipine'),
  'vertigo': ('betahistine cinnarizine', ''),
  'vertgo': ('betahistine', ''),
  'loose motion': ('loperamide racecadotril', 'lactitol ispaghula'),
  'constipation': ('lactitol ispaghula', 'loperamide'),
  'constipaton': ('lactitol', ''),
  'acidity': ('pantoprazole rabeprazole', 'allopurinol uric'),
  'gout': ('allopurinol', ''),
  'fever': ('paracetamol', 'vaccine'),
  'burning urine': ('nitrofurantoin', 'eye'),
  "can't sleep": ('zopiclone melatonin', ''),
  'chest pain': ('amlodipine', ''),
  'itching': ('hydroxyzine', ''),
  'fever and cough': ('paracetamol', ''),
  'tb': ('', 'amlodipine'),
  // Names, not symptoms.
  'metformin': null,
  'telmisartn': null,
  'paracetmol': null,
  'insulin': null,
  'zzzz': null,
};

Future<void> main() async {
  final http = HttpClient();
  var wrong = 0;
  for (final MapEntry(key: symptom, value: want) in _checks.entries) {
    final r = await (await http.getUrl(Uri.http('127.0.0.1:8200', '/search', {'q': symptom}))).close();
    final uses = jsonDecode(await utf8.decodeStream(r))['uses'] as Map<String, dynamic>?;
    final names = [for (final h in (uses?['hits'] as List?) ?? const []) (h['name'] as String).toLowerCase()];
    final bad = want == null
        ? [if (uses != null) 'is a name, but was taken for a symptom']
        : [
            for (final m in want.$1.split(' '))
              if (m.isNotEmpty && !names.any((n) => n.contains(m))) 'no $m',
            for (final m in want.$2.split(' '))
              if (m.isNotEmpty && names.any((n) => n.contains(m))) 'shows $m',
          ];
    wrong += bad.length;
    print('${bad.isEmpty ? 'ok   ' : 'WRONG'} $symptom (${uses?['total'] ?? 'none'})${bad.isEmpty ? '' : ': ${bad.join(', ')}'}');
  }
  print(wrong == 0 ? 'All ${_checks.length} are right.' : '$wrong wrong.');
  exit(wrong == 0 ? 0 : 1);
}
