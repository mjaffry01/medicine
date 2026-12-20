// Search by symptom: finds the medicines whose approved use in India, or whose guide, names the problem that was typed.
// It looks only at what a medicine is for, never at side effects, so a medicine that causes a symptom does not show up for it.
import 'clinic/guide.dart';
import 'clinic/models.dart';
import 'clinic/regulatory.dart';
import 'clinic/rules.dart';
import 'fda.dart' show routesFor;
import 'names.dart' show lettersApart;
import 'others.dart';
import 'sentence.dart';

const usesIndex = 'medicine-uses';

/// Everyday words, and how CDSCO's lists and the guides write the same thing. Each has to mean the same problem, not a
/// cause or a neighbour of it.
final _said = <(RegExp, List<String>)>[
  for (final (words, means) in const [
    (r'(pulmonary|lung) (arterial )?hypertension', ['pulmonaryhypertension']),
    (r'glaucoma|(high )?eye pressure|ocular hypertension', ['glaucoma', 'eyehypertension', 'intraocular pressure']),
    (r'low (blood )?sugar|hypogly[ca]+emia', ['lowsugar', 'hypoglycemia', 'hypoglycaemia']),
    (r'low (bp|blood pressure)|hypotension', ['hypotension']),
    (r'high (bp|blood pressure)|bp|blood pressure|hypertension', ['hypertension', 'hypertensive', 'blood pressure', 'lowers bp']),
    (
      r'(high )?(blood )?sugar|diabetes|diabetic',
      [
        'diabetes',
        'glycemic control',
        'glycaemic control',
        'anti diabetic',
        'antidiabetic',
        'lowers blood sugar',
        'blood glucose',
        'oral hypoglycemic',
        'oral hypoglycaemic',
        'niddm',
      ],
    ),
    (
      r'(high )?cholesterol|lipids?',
      [
        'cholesterol',
        'hypercholesterolemia',
        'hypercholesterolaemia',
        'hyperlipidemia',
        'hyperlipidaemia',
        'dyslipidemia',
        'dyslipidaemia',
      ],
    ),
    (r'loose (motions?|stools?)|diarrh?oea|diarrhea', ['diarrhea', 'diarrhoea', 'anti diarrhoeal', 'antidiarrhoeal']),
    (r'fever|high temperature', ['fever', 'pyrexia', 'antipyretic']),
    (r'dizziness|dizzy|giddiness|giddy|vertigo|head spinning|spinning head', ['vertigo', 'dizziness', 'giddiness']),
    (r'vomiting|vomit|nausea|feeling sick', ['vomiting', 'nausea', 'emesis', 'antiemetic', 'anti emetic']),
    (r'itching|itchy|itch', ['itching', 'itch', 'pruritus', 'pruritic']),
    (r'acidity|acid reflux|reflux|heart ?burn|gerd', ['hyperacidity', 'acid damage', 'heartburn', 'reflux', 'gerd', 'gord']),
    (r'(wind|gas|bloating|bloated|flatulence)', ['flatulence', 'bloating', 'antiflatulent', 'gaseous distension']),
    (r'indigestion|dyspepsia', ['indigestion', 'dyspepsia', 'dyspeptic']),
    (r'constipation|constipated|hard stools?', ['constipation', 'laxative']),
    (r'piles|ha?emorrhoids?', ['piles', 'haemorrhoids', 'hemorrhoids']),
    (
      r'runny nose|blocked nose|stuffy nose|blocked or runny nose',
      ['rhinitis', 'nasal decongestant', 'nasal congestion', 'common cold'],
    ),
    (r'common cold|cold', ['common cold']),
    (r'wheezing|wheeze|asthma', ['asthma', 'asthmatic', 'wheezing', 'bronchospasm']),
    (r'phlegm|mucus|wet cough', ['mucolytic', 'expectorant', 'bronchial secretions', 'sputum']),
    (r'cough(ing)?', ['cough', 'antitussive']),
    (r'allergy|allergic|allergies', ['allergy', 'allergic', 'antihistaminic', 'anti histaminic']),
    (r'hives', ['urticaria', 'hives']),
    (r'migraines?', ['migraine']),
    (r'headaches?', ['headache']),
    (
      r'(joints?|knees?|hip|shoulders?|elbows?|wrists?|fingers?|ankles?) (pains?|aches?|swelling)|arthritis',
      ['arthritis', 'osteoarthritis', 'joint pain', 'joint disorders', 'arthritic'],
    ),
    (r'gout|(high )?uric acid', ['gout', 'gouty', 'hyperuricemia', 'hyperuricaemia', 'uric acid']),
    (
      r'muscle (spasms?|cramps?|pain)',
      ['muscle spasm', 'muscle spasms', 'muscular spasm', 'musculoskeletal', 'skeletal muscle', 'painful spasms'],
    ),
    (r'period pains?|painful periods?|menstrual (pain|cramps?)', ['dysmenorrhoea', 'dysmenorrhea', 'period pain']),
    (r'heavy periods?|heavy bleeding', ['menorrhagia', 'heavy menstrual bleeding']),
    (
      r'(stomach|abdominal|tummy|belly) (pain|ache|cramps?)|stomach ?ache',
      ['abdominal pain', 'colic', 'abdominal cramps', 'smooth muscle spasm', 'antispasmodic'],
    ),
    (r'chest pain|angina', ['angina', 'angina pectoris', 'anginal']),
    (
      r'burning (urine|urination|pee)|urine (infection|burning)|uti|painful urination',
      ['urinary tract infection', 'urinary tract infections', 'uti', 'cystitis', 'dysuria'],
    ),
    (
      r'(frequent urination|overactive bladder|urine leak(ing|age)?)',
      ['overactive bladder', 'urinary frequency', 'urinary incontinence', 'urge incontinence'],
    ),
    (r'kidney stones?', ['renal stones', 'kidney stones', 'urolithiasis', 'nephrolithiasis', 'renal calculi']),
    (r'(enlarged )?prostate', ['benign prostatic hyperplasia', 'benign prostatic hypertrophy', 'bph']),
    (r"can ?t sleep|sleepless(ness)?|insomnia|trouble sleeping|poor sleep", ['insomnia', 'sleep disorders', 'hypnotic']),
    (r'anxiety|anxious|nervousness', ['anxiety', 'anxiolytic']),
    (r'depression|depressed|low mood', ['depression', 'depressive', 'antidepressant']),
    (r'fits|seizures?|epilepsy', ['seizures', 'epilepsy', 'epileptic', 'convulsions', 'antiepileptic']),
    (r'low thyroid|underactive thyroid|hypothyroidism', ['hypothyroidism']),
    (r'overactive thyroid|high thyroid|hyperthyroidism', ['hyperthyroidism', 'thyrotoxicosis']),
    (r'worms?', ['worms', 'helminthic', 'anthelmintic', 'helminthiasis', 'roundworm', 'hookworm', 'ascariasis']),
    (r'ring ?worm|fungal( infection)?|fungus', ['fungal', 'antifungal', 'anti fungal', 'tinea', 'candidiasis', 'ringworm']),
    (r'pimples?|acne', ['acne']),
    (r'hair loss|hair fall|baldness', ['alopecia', 'hair loss', 'baldness']),
    (r'anaemia|anemia|low blood|low h(a?e)?moglobin|low iron', ['anaemia', 'anemia', 'iron deficiency']),
    (r'weak bones?|osteoporosis', ['osteoporosis']),
    (r'pink ?eye|red eyes?|eye infection', ['conjunctivitis']),
    (r'dry eyes?', ['dry eye', 'dry eyes']),
    (r'sore throat|throat (pain|infection)', ['pharyngitis', 'tonsillitis', 'sore throat', 'throat infection']),
    (r'swelling|swollen|water retention', ['oedema', 'edema', 'swelling', 'inflammation']),
    (r'nerve pain', ['neuropathic pain', 'neuralgia', 'nerve pain']),
    (r'tooth ?ache|tooth pain|dental pain', ['dental pain', 'toothache', 'dental']),
    (r'(back|neck) ?(pains?|aches?)', ['back pain', 'backache', 'neck pain', 'musculoskeletal']),
    (
      r'breathless(ness)?|short(ness)? of breath|(difficulty|difficult|trouble|problem) (in )?breathing|breathing (problems?|difficulty|trouble)|can ?t breathe',
      ['breathlessness', 'dyspnoea', 'dyspnea', 'shortness of breath', 'bronchospasm'],
    ),
    (
      r'(prevent(ing|ion of)?|avoid(ing)?|stop(ping)?) pregnancy|pregnancy prevention|birth control|contraception|contraceptives?|family planning',
      ['contraception', 'contraceptive', 'prevention of pregnancy', 'prevent pregnancy'],
    ),
    (r'travel sickness|motion sickness', ['motion sickness']),
    (r'tb|tuberculosis', ['tuberculosis', 'antitubercular', 'anti tubercular']),
    // After the kinds of pain above.
    (r'pain|painful|body ?ache|aches?', ['pain', 'painful', 'analgesic']),
  ])
    (RegExp('\\b(?:$words)\\b'), means),
];

/// What was typed, as groups that each have to be found. Each group is a list of ways to say one thing. [typed] has the words
/// that were understood, to show them.
({List<List<String>> said, List<String> other, List<String> typed}) problemsIn(String query) {
  var q = ' ${tidySentence(query)} ';
  final groups = <List<String>>[], typed = <String>[];
  for (final (words, means) in _said) {
    final first = words.firstMatch(q);
    if (first == null) continue;
    typed.add(first[0]!.replaceAll('can t', 'can’t'));
    q = q.replaceAll(words, ' ');
    groups.add(means);
  }
  return (
    said: groups,
    other: {...tellingWords(q)}.difference(const {'pregnancy', 'pregnant', 'breastfeeding', 'infant', 'newborn'}).toList(),
    typed: typed,
  );
}

/// What to look for, one after the other until something is found: every word, then only the problems that are known, then any one
/// of them. Nothing when a medicine was named and no problem. [ingredients]: every word of the list's ingredients. The text is
/// what was understood of a sentence, to show it, and [left] is what was not looked at.
List<(List<List<String>>, bool whole, String? understood, List<String> left)> waysToLook(String query, Set<String> ingredients) {
  final (:said, :other, :typed) = problemsIn(query);
  if (asksAboutHarm(query)) return const [];
  // "Metformin" is also in the uses of the medicines it is given with.
  final names = {
    ...medicineWords(tidySentence(query), ingredients),
    for (final w in other)
      if (w.length > 3 && ingredients.any((i) => i.startsWith(w))) w,
  };
  if (said.isEmpty && names.isNotEmpty) return const [];
  final rest = [
    for (final w in other)
      if (!names.contains(w)) w,
  ];
  final words = [
    for (final w in rest) [w],
  ];
  // What a doctor would expect to matter, but is not looked at.
  final about = aboutThePatient(
    typed.any((t) => t.contains('pregnancy')) ? query.replaceAll(RegExp('pregnancy', caseSensitive: false), '') : query,
  );
  final sentence = query.trim().split(RegExp(r'\s+')).length > 2;
  return [
    if (said.isNotEmpty || rest.isNotEmpty) ([...said, ...words], true, sentence ? [...typed, ...rest].join(', ') : null, about),
    if (said.isNotEmpty && rest.isNotEmpty) (said, true, typed.join(', '), [...rest, ...about]),
    if (said.length > 1) (said, false, typed.join(', '), [...rest, ...about]),
  ];
}

/// Everyday words that are often misspelled, for [spelled].
const _spellings = [
  'vertigo', 'dizziness', 'giddiness', 'vomiting', 'nausea', 'itching', 'acidity', 'heartburn', 'bloating', 'flatulence', //
  'indigestion', 'constipation', 'diarrhoea', 'diarrhea', 'asthma', 'wheezing', 'phlegm', 'cough', 'allergy', 'hives', 'migraine',
  'headache', 'arthritis', 'angina', 'insomnia', 'anxiety', 'depression', 'seizure', 'epilepsy', 'worms', 'fungal', 'pimples',
  'anaemia', 'anemia', 'osteoporosis', 'swelling', 'fever', 'diabetes', 'hypertension', 'cholesterol', 'toothache', 'motion',
  'stomach', 'burning', 'glaucoma', 'piles', 'malaria', 'tuberculosis', 'psoriasis', 'eczema', 'pneumonia', //
];

/// [query] with misspelled symptoms put right, or null when there is nothing to put right.
String? spelled(String query) {
  var changed = false;
  final words = [
    for (final w in query.toLowerCase().split(RegExp('[^a-z0-9]+')))
      if (w.length < 5 || _spellings.contains(w))
        w
      else if (_spellings.where((x) => x[0] == w[0] && lettersApart(w, x) <= (w.length > 8 ? 2 : 1)).firstOrNull
          case final right?)
        () {
          changed = true;
          return right;
        }()
      else
        w,
  ];
  return changed ? words.join(' ') : null;
}

/// The use without what would be found by mistake: other things that contain a symptom's word, illnesses the patient also
/// has, and parts that say what a medicine is not for.
String findable(String use) {
  String not(String s, String p, String to) => s.replaceAllMapped(RegExp(p, caseSensitive: false), (_) => to);
  var s = not(use, r'\bhay fever', 'hayfever');
  s = not(s, r'\bfever blisters?', 'coldsore');
  s = not(s, r'\bjock itch', 'jockitch');
  s = s.replaceAllMapped(
    RegExp(r'\b(typhoid|enteric|yellow|rheumatic|dengue|scarlet|paratyphoid|q)[ -]*(\([^)]*\))?[ -]*fever', caseSensitive: false),
    (m) => '${m[1]}fever',
  );
  s = not(s, r'\bpulmonary (arterial |osterial )?hypertension', 'pulmonaryhypertension');
  s = not(s, r'\b(intra-?)?ocular (hypertension|pressure)|\bhypertension of the eye', 'eyehypertension');
  s = not(s, r'\b(portal|intracranial) hypertension', 'otherhypertension');
  // Who else it is for, when the illness is not what is treated: "to reduce the risk of stroke in adults with diabetes".
  s = s.replaceAllMapped(
    RegExp(
      r'(?<!(treatment|management|therapy|control) (of|in) (\w+ )?)\b(patients?|adults?|people|individuals|those|children|and older) '
      r'with (established |known |underlying )?(type[ -]*\w+ )?(diabetes( mellitus)?|hypertension)',
      caseSensitive: false,
    ),
    (m) => 'with${m[7]!.substring(0, 4)}',
  );
  // Medicines that bring the pressure down in an operation, and a cystitis that another medicine caused.
  s = not(s, r'\b(controlled|deliberate|induced|produc\w+|induc\w+)( \w+)? hypotension', 'loweredpressure');
  s = not(s, r'\bha?emorrhagic cystitis', 'othercystitis');
  // "Risk factors such as hypertension and diabetes" are not what is treated.
  s = not(s, r'\b(risk factors?|co-?morbid\w*( conditions?)?)\b(e\.g\.|i\.e\.|[^.])*', ' ');
  // Another illness, with nothing to do with sugar.
  s = not(s, r'\bdiabetes insipidus', 'insipidus');
  // "Hypoglycemic agent" is for high sugar, a hypoglycemic reaction is sugar that is too low.
  s = not(s, r'\bhypoglyc[a]?emi(a|c (reactions?|episodes?|coma|attacks?))', 'lowsugar');
  // Neuropathy, a foot infection and so on, in someone with diabetes.
  s = not(s, r'\b(?<!anti[- ]?)diabetic(?! mellitus)', 'withdiabetes');
  s = not(s, r'\brespiratory depression', 'slowbreathing');
  return not(
    s,
    r'\b(not (indicated|recommended|approved|intended|to be (used|given|prescribed)|for( use)?)|contra-?indicated|without|excluding|'
        r'except|other than|gentler on|rarely causes)\b[^.;]*',
    ' ',
  );
}

final _does = RegExp(
  r'\b(indicated|treat(s|ment|ing)?|relie(f|ves?|ving)|prevent(s|ion|ing)?|prophylaxis|management of|controls?|(to )?lowers?|'
  r'reduc(es?|tion|ing)|improves?|used for|helps)\b',
  caseSensitive: false,
);

/// Sentences about who must take care, what can go wrong or how an illness is recognised, and not about what is treated.
final _aside = RegExp(
  r"not (been|be|for|use|indicated|recommended|known)|stop use|ask a doctor|see a doctor|limitations?|potential|monitor|appear|reported|"
  r"at least|symptoms? (include|are|of the following)|characteri[sz]ed|diagnos|criteria|caution|contraindicated|adverse|side effect|"
  r"comprehensive cardiovascular|superimposed on|may cause|can cause|discontinu|failed|unless|should not|do not",
  caseSensitive: false,
);

/// Between "treatment of" and the symptom, these make the symptom a circumstance: "in patients with", "in the presence of".
final _circumstance = RegExp(
  r'(?<!(treatment|management|therapy|relief) of )(?<!(treatment|management) of (adult|pediatric) )\b(patients|adults|people|children|those|women|men) '
  r'(\w+ )?(with|who)\b|\bpresence of|\brisk|\bassociated with|\baccompanied|\bresulting from|\bsecondary to|\bfollowing\b|'
  r'(?<!\b(aches?|pains?|aches and pains) )\b(due to|caused by)|\bincluding\b.*\bmanagement|\bfactors?\b|\bsuch as excess|\bhistory of|\bmay occur in|\buncontrolled $',
  caseSensitive: false,
);

/// Whether a label's [sentence] says that the medicine is for one of these [words].
bool isFor(String sentence, RegExp words) {
  if (_aside.hasMatch(sentence)) return false;
  sentence = findable(sentence);
  for (final m in words.allMatches(sentence)) {
    final before = sentence.substring(m.start > 260 ? m.start - 260 : 0, m.start);
    final does = _does.allMatches(before).lastOrNull;
    if (does != null && !_circumstance.hasMatch(before.substring(does.start))) return true;
  }
  return false;
}

String _key(Iterable<String> ingredients) => (ingredients.toList()..sort()).join('|');

/// The medicines in the list, by their ingredients.
class ByIngredients {
  final names = <String, List<String>>{};
  final _banned = <String, bool>{};

  ByIngredients(List<String> list) {
    for (final n in list) {
      final made = ingredientsOf(n).keys.map(plainIngredient).toSet();
      if (made.isNotEmpty) (names[_key(made)] ??= []).add(n);
    }
  }

  bool limited(String n) => regAlerts(Medicine(id: 'x', salt: n, form: formInName(n))).isNotEmpty;
  bool _allowed(String n) => !(_banned[n] ??= regAlerts(Medicine(id: 'x', salt: n, form: formInName(n))).any((a) => a.blocks));

  /// Those given the same way, because eye drops and tablets of one medicine are for different problems. Not the banned ones.
  List<String> fit(String key, List<String> routes) {
    final all = [
      for (final n in names[key] ?? const <String>[])
        if (routes.isEmpty || routesFor(n).any(routes.contains)) n,
    ];
    if (routes.isEmpty) {
      // The list does not say how it is given. It is taken as a tablet, or an injection, and not as eye drops or a cream,
      // unless there is only one way to give it.
      for (final route in ['ORAL', 'INTRAVENOUS']) {
        final by = all.where((n) => routesFor(n).contains(route));
        if (by.isNotEmpty) return by.where(_allowed).toList();
      }
      if ({for (final n in all) routesFor(n).join()}.length > 1) return const [];
    }
    return all.where(_allowed).toList();
  }
}

/// One entry for each approved use and guide that fits a medicine in the list: what to find, and the medicine to open.
List<Map<String, dynamic>> usesFor(List<String> names) {
  final list = ByIngredients(names);
  return [
    for (final a in approvals)
      if (list.fit(_key(a.made), routesFor(a.name)) case final found when found.isNotEmpty)
        {
          'find': findable(a.use), 'use': a.use, 'key': _key(a.made), 'mixed': a.made.length > 1, 'guide': false, //
          'name': found.first,
          'limited': list.limited(found.first),
          'same': found.length,
          'made': a.name,
          'date': a.date,
          'url': a.url,
        },
    for (final MapEntry(:key, value: same) in list.names.entries)
      if (!key.contains('|'))
        for (final g in guidesFor(Medicine(id: 'x', salt: same.first)).take(1))
          if (list.fit(key, const ['ORAL']) case final found when found.isNotEmpty)
            {
              'find': findable('${g.benefit} ${[for (final d in g.doses) d.use].join('. ')}'), 'use': g.benefit, 'key': key, //
              'mixed': false,
              'guide': true,
              'name': found.first,
              'limited': list.limited(found.first),
              'same': found.length,
              'made': g.name,
              'date': '',
              'url': '',
            },
  ];
}

final usesMapping = {
  'properties': {
    'find': {'type': 'text', 'analyzer': 'english'},
    'use': {'type': 'text', 'analyzer': 'english'},
    'key': {'type': 'keyword'},
    'mixed': {'type': 'boolean'},
    'guide': {'type': 'boolean'},
    for (final f in ['name', 'made', 'date', 'url']) f: {'type': 'keyword', 'index': false, 'doc_values': false},
    'same': {'type': 'integer', 'index': false},
    'limited': {'type': 'boolean', 'index': false},
  },
};

/// [all]: every problem has to be in the one use.
Map<String, dynamic> usesQuery(List<List<String>> problems, {required bool all}) {
  Map<String, dynamic> one(List<String> ways) => {
    'dis_max': {
      'tie_breaker': 0.1,
      'queries': [
        for (final w in ways)
          {
            'match_phrase': {'find': w},
          },
      ],
    },
  };
  final groups = problems.map(one).toList();
  return {
    'size': 0,
    'query': {
      'bool': {all ? 'must' : 'should': groups, if (!all) 'minimum_should_match': 1},
    },
    'aggs': {
      'count': {
        'cardinality': {'field': 'key'},
      },
      // One line for each medicine, its best fitting use first.
      'medicines': {
        'terms': {
          'field': 'key',
          'size': 40,
          'order': [
            {'single': 'asc'},
            {'best': 'desc'},
          ],
        },
        'aggs': {
          'best': {
            'max': {
              'script': {'source': '_score'},
            },
          },
          'single': {
            'min': {'field': 'mixed'},
          },
          'top': {
            'top_hits': {
              'size': 1,
              'highlight': {
                'pre_tags': ['\u0001'], 'post_tags': ['\u0002'], 'number_of_fragments': 0, //
                'fields': {
                  'use': {'require_field_match': false},
                },
              },
            },
          },
        },
      },
    },
  };
}
