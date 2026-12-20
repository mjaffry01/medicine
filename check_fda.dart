// Asks openFDA about common medicines and shows how each was matched. Run: dart check_fda.dart
import 'dart:io';

import 'fda.dart';

Future<void> _timed(String name, Map<String, Map<String, dynamic>> answers) async {
  final watch = Stopwatch()..start();
  try {
    answers[name] = await fdaFor(name);
  } catch (e) {
    answers[name] = {
      'labels': [],
      'missing': ['$e'],
      'apart': false,
    };
  }
  if (watch.elapsed.inSeconds > 8) print('SLOW $name: ${watch.elapsed.inSeconds} s');
}

Future<void> main(List<String> args) async {
  final names = args.isNotEmpty
      ? args
      : '''Paracetamol 500 mg oral tablet;Amoxicillin 500 mg oral capsule;Amoxicillin 500 mg + Clavulanic acid 125 mg tablet;Azithromycin 500 mg tablet;
Telmisartan Tablets IP 40mg;Telmisartan 40 mg + Amlodipine 5 mg tablet;Losartan 50 mg tablet;Ramipril 5 mg capsule;Metoprolol succinate 50 mg tablet;
Hydrochlorothiazide 25 mg tablet;Metformin 500 mg tablet;Glimepiride 2 mg tablet;Glimepiride 1 mg + Metformin 500 mg tablet;Dapagliflozin 10 mg tablet;
Pioglitazone 15 mg tablet;Insulin glargine 100 IU/ml injection;Cefixime 200 mg tablet;Cefuroxime axetil 500 mg tablet;Ofloxacin 200 mg tablet;
Metronidazole 400 mg tablet;Omeprazole 20 mg capsule;Pantoprazole 40 mg tablet;Domperidone 10 mg tablet;Ondansetron 4 mg tablet;Salbutamol 100 mcg inhalation;
Montelukast 10 mg tablet;Prednisolone 5 mg tablet;Ambroxol 30 mg/5 ml syrup;Aceclofenac 100 mg tablet;Tramadol 50 mg capsule;Diclofenac 1% gel;
Cetirizine 10 mg tablet;Atorvastatin 10 mg tablet;Levothyroxine 50 mcg tablet;Ciprofloxacin eye drops 0.3%;Ceftriaxone 1 g injection;Ibuprofen 400 mg tablet;
Aspirin 75 mg tablet;Nimesulide 100 mg tablet;Co-trimoxazole 960 mg tablet;Doxycycline 100 mg capsule;Metformin 500 mg prolonged-release tablet;Metoprolol tartrate 25 mg tablet;Isosorbide mononitrate 20 mg tablet;
Aceclofenac 100 mg + Paracetamol 325 mg tablet'''
            .split(RegExp(r';\n?'));
  final watch = Stopwatch()..start();
  // A few at a time, to stay well under openFDA's 240 a minute.
  final answers = <String, Map<String, dynamic>>{};
  for (var i = 0; i < names.length; i += 6) {
    await Future.wait([for (final n in names.skip(i).take(6)) _timed(n, answers)]);
  }
  for (final n in names) {
    final a = answers[n]!;
    print('$n${a['apart'] as bool ? ' [each alone]' : ''}');
    for (final l in a['labels'] as List) {
      print(
        '   ${l['generic']} (${l['route']}${l['otherRoute'] as bool ? ' OTHER FORM' : ''}, ${l['date']}) [${l['brand']}]${l['otherStrength'] == '' ? '' : ' NOT ${l['otherStrength']}'}${l['otherSalt'] == '' ? '' : ' NOT ${l['otherSalt']}'}${l['otherRelease'] == '' ? '' : ' NOT ${l['otherRelease']}'}${l['children'] as bool ? ' CHILDREN' : ''} ${(l['sections'] as List).length} parts',
      );
      if (args.isNotEmpty) {
        for (final s in l['sections'] as List) {
          print('== ${s['title']}\n${(s['blocks'] as List).take(9).join('\n')}');
        }
      }
    }
    if ((a['missing'] as List).isNotEmpty) print('   NOT IN openFDA: ${(a['missing'] as List).join(', ')}');
  }
  print('${watch.elapsed.inSeconds} s');
  exit(0);
}
