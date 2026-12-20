// Checks the symptom search on the open page: medicines that have to show for a symptom, and ones that must not, such as
// glucagon for high sugar, which it raises. Run: dart check_symptoms.dart
import 'dart:convert';
import 'dart:io';

/// Symptom: (has to show, must not show).
const _checks = {
  'blood sugar': ('metformin glimepiride gliclazide', 'glucagon desmopressin diazoxide'),
  'low blood sugar': ('glucagon', 'metformin glimepiride'),
  'high bp': ('amlodipine perindopril', 'testosterone bosentan sildenafil latanoprost timolol droxidopa'),
  'low bp': ('', 'amlodipine perindopril nitroprusside'),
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
  // Whole sentences.
  'what can I give for loose motion': ('loperamide', 'lactitol'),
  'my patient is feeling dizzy since two days': ('betahistine', ''),
  'he cannot sleep at night': ('zopiclone melatonin', ''),
  'burning while passing urine': ('nitrofurantoin', 'eye'),
  'her sugar is very high': ('metformin', 'glucagon diazoxide'),
  'her sugar is very low since morning': ('glucagon', 'metformin glimepiride insulin'),
  'his blood pressure has dropped': ('', 'amlodipine perindopril telmisartan'),
  'I have pain in my stomach': ('flavoxate', ''),
  'patient has vomiting but no fever': ('ondansetron', 'paracetamol'),
  'old man with high bp and no diabetes': ('amlodipine', 'metformin'),
  'patient is on metformin and has a headache': ('flupirtine', 'metformin'),
  'he is a known diabetic with high bp': ('metformin amlodipine', 'apixaban lorcaserin edoxaban'),
  'tablet to prevent pregnancy': ('', 'ganciclovir amlodipine rehydration'),
  'the driver lost his licence': null,
  'bp 90/60 feeling dizzy': ('droxidopa', 'amlodipine telmisartan perindopril'),
  'tablet for knee pain in old man': ('diclofenac', ''),
  'bp is 170/100': ('amlodipine', 'droxidopa'),
  'sugar is 48 what to give': ('glucagon', 'metformin'),
  'patient without fever has vomiting': ('ondansetron', 'paracetamol'),
  'child has fever since yesterday': ('paracetamol', ''),
  'what is metformin used for': null,
  'side effects of telmisartan': null,
  'which medicine causes dizziness': null,
  'I want to know about paracetamol 500': null,
  // Misspelled.
  'loos motion': ('loperamide', 'lactitol'),
  'high blood presure': ('amlodipine', 'iron folic'),
  'her sugur is low': ('glucagon', 'metformin'),
  'pateint has hedache and feaver': ('paracetamol', ''),
  'hypotention': ('', 'amlodipine telmisartan'),
  'hypetension': null,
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
  for (final MapEntry(key: q, value: want) in {
    'what is metformin used for': 'metformin',
    'side effects of telmisartan': 'telmisartan',
    'I want to know about paracetamol 500': 'paracetamol',
    'can I give warfarin with asprin': 'a',
    'tell me about telmisartn please': 'telmisartan',
    'patient is on metformin and has a headache': 'metformin',
    'her sugar is very low since morning': null,
    'low bp': null,
    'paracetamol 500mg': '500',
    'telmisartan 40mg': '40',
    'what is paracetamol 650mg': '650',
    'allergic to penicillin has throat infection': null,
    'bp 90/60 since morning': null,
    'sugar came down to 50': null,
    'allergic to penicillin, needs something for vomiting': null,
  }.entries) {
    final r = await (await http.getUrl(Uri.http('127.0.0.1:8200', '/search', {'q': q}))).close();
    final hits = jsonDecode(await utf8.decodeStream(r))['hits'] as List;
    final bad = want == null ? hits.isNotEmpty : hits.isEmpty || !'${hits.first['name']}'.toLowerCase().contains(want);
    if (bad) wrong++;
    print('${bad ? 'WRONG' : 'ok   '} names for: $q ${hits.take(2).map((h) => h['name'])}');
  }
  print(wrong == 0 ? 'All are right.' : '$wrong wrong.');
  exit(wrong == 0 ? 0 : 1);
}
