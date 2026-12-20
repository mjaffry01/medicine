// Finds what a whole sentence is about: "what can I give for loose motion since two days" is about loose motion.
import 'names.dart' show apartUnits, lettersApart;

/// Everyday words that say nothing about which medicine or which problem is meant.
final commonWords = {
  ...'''
a able about above after again against ago all almost along already also although always am among an and another any anybody anyone
anything apart are area around as ask asked asking at away baby back bad badly be because became become been before began being below
best better between big bit body both boy boys brand brother but buy by bye call came can cannot case cause caused causes causing
change check child children clinic come comes coming common complain complained complaining complains complaint complaints condition could
cure cures daily daughter day days describe did different difficult difficulty discomfort disease diseases do doctor does doing don done
dont dose doses down drug drugs due during each earlier early eat eating effect effective effects eight either elderly else enough even
evening ever every everyday exactly explain face family father feel feeling feels felt female few find first five for four frequent
frequently friend from full gave general get gets getting girl girls give given gives giving go goes going good got great guide guy had
half hand hands happen happened happening happens has have having he heavy hello help helpful helps her here hers hi high him his history
hour hours how however husband i if ill illness in information inside instead into is issue it its itself just keep keeps kept kind know
lady last late lately later least left less let life like little long look looking lot lots low made main make makes male man many may me
mean means medication medications medicine medicines men mg might mild mine minute minutes ml moderate moment month months more morning most
mother much must my myself name names near need needed needs never new next nice night nights nine no nobody none normal not nothing now
occasional of off often ok okay old older on once one ones only onto or other others our out over own part past patient patients
people per perhaps person pill pills place please possible pregnant prescribe prescribed present problem problems proper properly put
question quick quickly quite rather really reason recently recommend recommended regular regularly relief relieve repeated right run said
same saw say saying says search second see seems seen seven several severe severely she should show side sign signs similar since sir
sister six slight slightly small so some somebody someone something sometimes son soon start started starts still stop stopped strong such
suddenly sudden suffer suffered suffering suffers suggest suggested suitable syrup tablet tablets capsule capsules injection injections
take taken takes taking tell ten than thank thanks that the their them then there these they thing things think this those though three
through till time times to today together told tomorrow tonight too took treat treated treating treatment tried trouble try trying twice two
type under until up upon us use used useful uses using usual usually very via wants want wanted was way we weak week weeks well went were
what when where whether which while who whole whom whose why wife will with within without woman women work working works worse would
year years yes yesterday yet you young your alternative alternatives option options substitute safe safely
level levels lower lowers lowering increase increases increasing reduce reduces reducing raise raised prevent prevents preventing lost losing gone
teacher driver farmer student worker voice licence license reading report test tests tested result results
known found diagnosed having
symptom symptoms attack attacks case adult adults aged male female really age whenever wherever compare versus difference
'''
      .trim()
      .split(RegExp(r'\s+')),
};

/// The sentence without what it says the patient does not have, and with the problem in its usual word order.
String tidySentence(String query) {
  var q = ' ${apartUnits(query.toLowerCase()).replaceAll(RegExp("[’'`]"), ' ')} ';
  // Never offer what the patient is allergic to. [aboutThePatient] says that the allergy was not looked at.
  q = q.replaceAll(
    RegExp(
      r'\ballerg(ic|y|ies) (to|with|from|against)\b[^.,;?!]*?(?=\b(but|has|have|having|with|now|needs?|who|and (has|is|needs?))\b|[.,;?!]|\s*$)',
    ),
    ' ',
  );
  // "BP 90/60" is low and "BP 170/100" is high. Sugar is in mg/dL, as laboratories in India give it.
  q = q.replaceAllMapped(
    RegExp(
      r'\b(bp|blood pressure)\W+(?:(?:is|was|of|reading|now|today|at|came|come|has|down|up|to|dropped|fell)\W+)*(\d{2,3})(?:\s*(?:/|by|over)\s*\d{2,3})?\b',
    ),
    (m) {
      final n = int.parse(m[2]!);
      return n <= 90
          ? ' low bp '
          : n >= 140
          ? ' high bp '
          : ' bp ';
    },
  );
  q = q.replaceAllMapped(
    RegExp(
      r'\b(?:blood )?(?:sugar|glucose)\W+(?:(?:is|was|of|level|reading|now|today|at|came|come|has|down|up|to|dropped|fell)\W+)*(\d{2,3})\b(?!\.)',
    ),
    (m) {
      final n = int.parse(m[1]!);
      return n >= 25 && n < 70
          ? ' low blood sugar '
          : n >= 126
          ? ' high blood sugar '
          : ' blood sugar ';
    },
  );
  // Not sleeping is a problem, not the absence of one.
  q = q.replaceAll(
    RegExp(
      r'\b((can|could) ?(no)?t|cant|not|unable to|difficulty( in)?|trouble( in)?|hardly|no)( (able|being able) to)?( get(ting)?)?( (any|proper|good))?( fall(ing)?)? (a)?sleep(ing)?\b',
    ),
    " can t sleep ",
  );
  q = q.replaceAll(RegExp(r'\b(does|do|did|is|am|are|has|have) ?n[o ]?t (sleep(ing)?|slept)\b'), ' can t sleep ');
  q = q.replaceAll(
    RegExp(
      r'\b(without|denies|denied|no (history|complaints?|signs?) of|no|(does|do|did) ?n[o ]?t have|(has|have|is|had) ?n[o ]?t (had|having|got)|not having|never had)\b'
      r'(?! (relief|improvement|better|longer|sleep))[^.,;?!]*?(?=\b(but|however|although|only|just|with|since|for|has|have|and (has|have|is|with|also|now))\b|[.,;?!]|\s*$)',
    ),
    ' ',
  );
  q = q.replaceAll(RegExp(r'[^a-z0-9.]+'), ' ').replaceAll(RegExp(r'\.(?!\d)'), ' ').replaceAll(RegExp(r' +'), ' ');
  const how = r'(very|too|so|quite|always|often|still|bit|little|a|really|extremely|suddenly)';
  // "Sugar is low" is the opposite of "sugar", so it must not be read as that.
  q = q.replaceAllMapped(
    RegExp(
      '\\b((?:blood )?sugar|(?:blood )?glucose|bp|blood pressure|pressure|thyroid|cholesterol|h(?:a?e)?moglobin|iron|uric acid)(?: levels?)?'
      '(?: (?:is|was|are|has|been|be|going|goes|gets|getting|became|becomes|becoming|dropped|drops|dropping|falls|falling|fell|stays|remains|running|come|came|coming|gone|went|too|$how))*'
      ' (low|down|less|high|up|raised|elevated|increased)\\b',
    ),
    (m) =>
        '${const {'low', 'down', 'less'}.contains(m[m.groupCount]) ? 'low' : 'high'} ${m[1] == 'pressure' ? 'blood pressure' : m[1]!.replaceAll('glucose', 'sugar')}',
  );
  q = q.replaceAllMapped(
    RegExp(
      r'\b(?:blood )?(sugar|glucose|pressure|bp) (?:has |is |was |suddenly )*(drop(?:s|ped|ping)?|fall(?:s|ing)?|fell|crash(?:ed|es)?)\b',
    ),
    (m) => 'low ${m[1] == 'pressure' || m[1] == 'bp' ? 'blood pressure' : 'sugar'}',
  );
  q = q.replaceAllMapped(
    RegExp(r'\b(low|high|raised|elevated|increased) (levels? of |level )?(blood )?(sugar|glucose)( levels?)?\b'),
    (m) => '${m[1] == 'low' ? 'low' : 'high'} blood sugar',
  );
  // "Pain in my stomach", "my stomach is hurting".
  q = q.replaceAllMapped(
    RegExp(
      r'\b(pain|pains|ache|aches|cramps?|swelling|infection|spasms?) (?:in|of|on|at|around|inside|near)(?: (?:the|my|his|her|their|both|one|a|left|right|lower|upper))* (head|stomach|tummy|belly|abdomen|chest|throat|back|neck|knees?|joints?|hips?|legs?|foot|feet|arms?|hands?|fingers?|wrists?|elbows?|ankles?|shoulders?|tooth|teeth|muscles?|ears?|eyes?|skin|urine|lungs?|kidneys?|nerves?|periods?)\b',
    ),
    (m) => '${m[2]} ${m[1]}',
  );
  q = q.replaceAllMapped(
    RegExp(
      '\\b(head|stomach|tummy|belly|abdomen|chest|throat|back|neck|knees?|joints?|legs?|tooth|teeth|muscles?|ears?|shoulders?)(?: (?:is|are|was|has|been|$how))* (?:hurt(?:s|ing)?|pain(?:s|ing)|ach(?:es|ing))\\b',
    ),
    (m) => '${m[1]} pain',
  );
  return q
      .replaceAll(RegExp(r'\bhead (pains?|aches?)\b'), 'headache')
      .replaceAll(RegExp(r'\b(tooth|teeth) (pains?|aches?)\b'), 'toothache')
      .replaceAll(RegExp(r'\babdomen (pains?|aches?|cramps?)\b'), 'abdominal pain')
      .replaceAll(
        RegExp(
          r'\bburn(s|ing)?( sensation)?( \w+)? (while|when|during|on|in|with)?( \w+)? ?(passing|pass|passes) (urine|water)\b',
        ),
        'burning urine',
      )
      .replaceAll(
        RegExp(r'\b(burn(s|ing)?|pain(ful)?)( sensation)? (while|when|during|on|in|with) (urinat(ing|ion|es)|peeing|urine)\b'),
        'burning urine',
      )
      .replaceAll(RegExp(r'\burine (is |was )?burn(s|ing)\b'), 'burning urine')
      .replaceAll(RegExp(r'\bnose (is |keeps )?(running|runny|blocked|stuffed|stuffy)\b'), 'runny nose')
      .replaceAll(RegExp(r'\b(stools?|motions?) (is |are |have been )?(very |too )?loose\b'), 'loose motion')
      .replaceAll(RegExp(r'\b(stools?|motions?) (is |are )?(very |too )?hard\b'), 'hard stool')
      .replaceAll(RegExp(r'\b(throwing up|throws up|threw up|vomit(s|ed)|puking|pukes)\b'), 'vomiting')
      .replaceAll(RegExp(r'\bcough(s|ed)\b'), 'cough')
      .replaceAll(RegExp(r'\bhair (is |are |has been )?(falling|thinning)( out)?\b'), 'hair fall')
      .trim();
}

/// The words of a sentence that may say which problem it is about.
List<String> tellingWords(String tidied) => [
  for (final w in tidied.split(' '))
    if (w.length > 2 && !commonWords.contains(w) && !RegExp(r'^[\d.]+$').hasMatch(w)) w,
];

const allergyNote = 'allergy to a medicine';

/// What the sentence says about the patient that the search does not look at, such as pregnancy.
List<String> aboutThePatient(String query) => [
  for (final (words, shown) in const [
    (r'pregnan(t|cy)', 'pregnancy'),
    (r'breast ?-?feeding|lactating', 'breastfeeding'),
    (r'child(ren)?|baby|babies|infant|newborn|toddler|kid|[0-9]+ ?-?(month|week)s?(-| )old', 'child'),
    (r'old (man|woman|lady|person)|elderly|aged', 'older person'),
    (r'allergic to', allergyNote),
  ])
    if (RegExp('\\b($words)\\b', caseSensitive: false).hasMatch(query)) shown,
];

/// "Which medicine causes dizziness" and "side effects of…" are not about treating it, and this search knows only what
/// medicines are for.
bool asksAboutHarm(String query) => RegExp(
  r'\bside ?-?effects?\b|\badverse\b|\b(medicines?|drugs?|tablets?|which|what|that|can|may|does) (can |may |could )?causes?\b',
  caseSensitive: false,
).hasMatch(query);

/// Whether sugar or pressure is too low. The everyday words "sugar" and "pressure" mean the medicines that lower it.
bool isTooLow(String tidied) => RegExp(r'\blow (blood )?(sugar|bp|pressure)\b|\bhypogly|\bhypotens').hasMatch(tidied);

/// The words of [tidied] that name a medicine in the list. [ingredients]: every word of the list's ingredients. A similar spelling
/// counts only for long words.
List<String> medicineWords(String tidied, Set<String> ingredients) => [
  for (final w in {...tidied.split(' ')})
    if (w.length > 3 && !commonWords.contains(w) && !_notNames.contains(w))
      if (ingredients.contains(w) ||
          w.length > 4 && ingredients.any((i) => i.startsWith(w)) ||
          w.length > 5 &&
              ingredients.any(
                (i) => i[0] == w[0] && (i.length - w.length).abs() <= 2 && lettersApart(w, i) <= (w.length > 8 ? 2 : 1),
              ))
        w,
];

final _notNames = 'acid water blood sugar pain cold liver skin heart stomach human normal urine pressure headache infection throat nose nasal face flower silver evening mouth bone muscle joint milk sleep cough fever itch wound burn'
    .split(' ')
    .toSet();
