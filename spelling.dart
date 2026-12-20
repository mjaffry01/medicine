// Puts right misspelled symptoms and everyday words, and asks about misspelled medicines. A medicine's name is never changed by
// itself, because two medicines can differ by one letter.
import 'clinic/rules.dart';
import 'clinic/search.dart';
import 'names.dart' show apartUnits, lettersApart;
import 'sentence.dart' show commonWords;

/// Words for problems, as they are spelled.
final _problems = {
  ...'''
abdomen abdominal ache acidity acne allergic allergy anaemia anemia angina anxiety anxious appetite arthritis asthma backache baldness
belly bladder bleeding bloating blocked blood bone bowel breast breath breathing breathless breathlessness bronchitis burning chest
chickenpox cholesterol cold colic conjunctivitis constipation contraception convulsions cough cramps dandruff dengue depressed
depression diabetes diabetic diarrhea diarrhoea discharge dizziness dizzy earache eczema epilepsy fever fits flatulence flu fracture fungal
fungus gastric gastritis giddiness glaucoma glucose gout haemorrhoids headache heartburn hemoglobin hernia hiccups high hives hyperglycemia
hypertension hyperthyroidism hypoglycemia hypotension hypothyroidism immunity incontinence indigestion infection infertility
inflammation influenza injury insomnia itching itchy jaundice joint kidney knee leprosy liver loose loss low lungs malaria measles
menopause menstrual migraine motion motions mouth mucus muscle nausea neck nerve nervousness nose obesity osteoporosis pain painful
dysentery palpitations paralysis period periods phlegm piles pimples pneumonia pregnancy pressure prostate psoriasis rash reflux rheumatism
ringworm runny scabies seizure seizures shoulder sinus sinusitis skin sleep sleeping smoking sneezing sore spasm sprain stiffness stomach
stomachache stone stones stool stools stroke sugar sunburn sweating swelling swollen thirst throat thyroid tired tiredness tonsillitis tooth
toothache travel tremor tuberculosis tummy typhoid ulcer ulcers urinary urination urine vaginal vertigo vomit vomiting water weakness
weight wheezing worms wound
'''
      .trim()
      .split(RegExp(r'\s+')),
};

/// Spellings by ear that are too far from the word to find by counting letters.
const _byEar = {
  'blud': 'blood', 'coff': 'cough', 'cof': 'cough', 'caugh': 'cough', 'loosmotion': 'loose motion', //
  'loosemotion': 'loose motion', 'dairia': 'diarrhoea', 'dayria': 'diarrhoea', 'dysentry': 'dysentery', 'numonia': 'pneumonia',
  'newmonia': 'pneumonia',
  'jondis': 'jaundice', 'throte': 'throat', 'throt': 'throat',
  'jondice': 'jaundice',
  'tention': 'tension',
  'bodyache': 'body ache',
  'bodypain': 'body pain',
  'backpain': 'back pain',
  'chestpain': 'chest pain', 'kneepain': 'knee pain', 'stomachpain': 'stomach pain', 'highbp': 'high bp', 'lowbp': 'low bp',
  'highsugar': 'high sugar',
  'lowsugar': 'low sugar',
  'bloodpressure': 'blood pressure',
  'bloodsugar': 'blood sugar',
  'eczma': 'eczema',
  'exema': 'eczema', 'soar': 'sore', 'pysical': 'physical', 'urin': 'urine', 'wometing': 'vomiting', 'womiting': 'vomiting',
};

/// Other words that are right as they are, though they look like a problem or a medicine.
final _words =
    '''
accident alcohol ankle arm arms beer bite bites bitten black blind blue boil boils breastfeeding bright brown bruise bus car cat clear cut
cuts dark deep diet dog drink drinking drowsy dry dull exam exercise fall falling falls fallen fat fell finger flat fluid food foot freezing green
gums hair hairs hear hearing hit hot hungry hurt hurts ice insect itch jaw legs lips lump male meal meals milk mood mosquito nail nails
numb office operation pale paint party pink plain pulse rice salt scalp school shaking shape sharp shock shop short skip smell smelling
smells smoke snake spicy spot spots steps sting strain strength stress sun sweat sweats swim talk taste tea teeth test thick thin
thumb tongue travelling unconscious vein veins vision voice walk walking wet wheat white winter wrist yellow
'''
        .trim()
        .split(RegExp(r'\s+'))
        .toSet();

/// The word as it sounds, so that "constipashun" and "constipation" are near.
String _sound(String w) => w
    .replaceAll(RegExp('(ti|si|sh|ssi)(on|un|an)'), 'sn')
    .replaceAll('ph', 'f')
    .replaceAll(RegExp('ck|q'), 'k')
    .replaceAll(RegExp('c(?=[eiy])|z'), 's')
    .replaceAll(RegExp('ch|c'), 'k')
    .replaceAll(RegExp('oea|aea|oe|ae|ea|ee|ie|ei|y'), 'i')
    .replaceAll(RegExp('(?<=[a-z])h'), '')
    .replaceAllMapped(RegExp(r'([a-z])\1+'), (m) => m[1]!);

typedef Spelling = ({String fixed, List<({String typed, String right})> changes, List<String> ask});

/// What the page shows about the spelling, or null.
Map<String, dynamic>? spellingShown(Spelling s) => s.changes.isEmpty && s.ask.isEmpty
    ? null
    : {
        'fixed': s.changes.isEmpty ? null : s.fixed,
        'typed': [for (final c in s.changes) c.typed],
        'ask': s.ask,
      };

class SpellCheck {
  final Set<String> ingredients;
  final Set<String> _known;
  late final _all = {
    for (final w in {..._problems, ...commonWords, ...ingredients})
      if (w.length > 2) w: _sound(w),
  };

  SpellCheck(List<String> names, this.ingredients)
    : _known = {
        for (final n in names)
          for (final w in '${apartUnits(plainName(n))} ${apartUnits(n.toLowerCase())}'.split(RegExp('[^a-z]+')))
            if (w.length > 2) w,
        ..._problems,
        ...commonWords,
        ..._words,
        'bp',
        'uti',
        'gerd',
        'copd',
        'hiv',
        'aids',
        'covid',
      };

  final _kept = <String, List<(int, String)>>{};

  /// The words nearest to [w], the best first, with how far they are.
  List<(int, String)> _near(String w) => _kept[w] ??= () {
    final s = _sound(w), most = w.length < 8 ? 1 : 2, found = <(int, String)>[];
    _all.forEach((x, sound) {
      if ((x.length - w.length).abs() > 3 || x.length < 3) return;
      final l = lettersApart(w, x);
      if (l <= most && (x[0] == w[0] || w.length > 4)) {
        found.add((l * 2, x));
      } else if (sound[0] == s[0] && w.length > 3) {
        final d = lettersApart(s, sound);
        if (d == 0 || d == 1 && w.length > 6) found.add((d * 2 + 1, x));
      }
    });
    return found..sort((a, b) => a.$1 != b.$1 ? a.$1 - b.$1 : a.$2.length - b.$2.length);
  }();

  Spelling check(String query) {
    final changes = <({String typed, String right})>[], ask = <String>[];
    final typed = query.trim();
    // "Loos motion" and "lose motion": loss, lost and look are as near as loose.
    final loose = RegExp(
      r'\b(loos|loss|lose|lost|luse|lus|loose)(?=\s+(moti?on|moshun|stool)s?\b)',
      caseSensitive: false,
    ).firstMatch(typed);
    final words = RegExp('[A-Za-z]+').allMatches(typed).toList();
    final fixed = StringBuffer();
    var at = 0;
    for (final (i, m) in words.indexed) {
      final w = m[0]!.toLowerCase(), last = i == words.length - 1;
      String? right;
      if (loose != null && m.start == loose.start) {
        if (w != 'loose') right = 'loose';
      } else if (_byEar[w] case final heard? when !_known.contains(w)) {
        right = heard;
      } else if (w.length > 3 && !_understood(w, last)) {
        final near = _near(w);
        if (near.isNotEmpty) {
          final best = near.first.$1;
          final first = [
            for (final (d, x) in near)
              if (d == best) x,
          ];
          final common = first.any((x) => commonWords.contains(x) && !_problems.contains(x));
          final medicines = [
            for (final (d, x) in near)
              if (d <= best + (_problems.contains(first.first) ? 1 : 2) && ingredients.contains(x) && !_problems.contains(x)) x,
          ];
          // "Hypetension" can be too high or too low, so it is asked and not guessed.
          final opposite = near.any((n) => n.$2.startsWith('hypo')) && near.any((n) => n.$2.startsWith('hyper'));
          if (common) {
            // Most likely an everyday word, which does not change what is looked for.
          } else if (medicines.isEmpty && !opposite && first.every((x) => _alike(x, first.first))) {
            right = first.first;
          } else {
            final options = medicines.isNotEmpty ? medicines : [for (final (_, x) in near) x];
            ask.addAll([for (final x in options.take(3)) typed.replaceRange(m.start, m.end, x)]);
          }
        }
      }
      fixed.write(typed.substring(at, m.start));
      fixed.write(right ?? m[0]);
      at = m.end;
      if (right != null) changes.add((typed: m[0]!, right: right));
    }
    fixed.write(typed.substring(at));
    return (fixed: '$fixed', changes: changes, ask: ask.take(3).toList());
  }

  /// "Allergy" and "allergic" are one thing.
  bool _alike(String a, String b) => a == b || a.length > 4 && b.length > 4 && a.substring(0, 5) == b.substring(0, 5);

  /// Spelled right, or the beginning of a word that is still being typed.
  bool _understood(String w, bool last) =>
      _known.contains(w) ||
      ingredients.any((x) => x.startsWith(w)) ||
      everydayWords.keys.any((k) => k.contains(w)) ||
      last && _all.keys.any((x) => x.startsWith(w)) ||
      // "Headaches", "coughing".
      RegExp(r'(s|es|ing|ed)$').hasMatch(w) && _known.contains(w.replaceFirst(RegExp(r'(es|s|ing|ed)$'), ''));
}
