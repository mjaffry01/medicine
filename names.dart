// Finds medicines by name inside a web page, with the same order as the Elasticsearch search in medicine.dart.
import 'clinic/rules.dart';
import 'clinic/search.dart';
import 'clinic/regulatory.dart' show ingredientsOf;
import 'sentence.dart';

/// Words that say nothing about which medicine is meant, as in clinic/search.dart.
const fillers = {
  'tonic', 'medicine', 'medicines', 'med', 'meds', 'drug', 'drugs', 'for', 'problem', 'problems', 'care', 'disease', 'failure', //
  'patient', 'low', 'high',
};

bool isMixed(String name) => RegExp(r' and |[+,&]', caseSensitive: false).hasMatch(name);

/// The number of letters to add, drop, change or swap to make [b] from [a].
int lettersApart(String a, String b) {
  var last = <int>[], row = [for (var j = 0; j <= b.length; j++) j];
  for (var i = 1; i <= a.length; i++) {
    final next = [i];
    for (var j = 1; j <= b.length; j++) {
      var d = [row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1)].reduce((x, y) => x < y ? x : y);
      if (i > 1 && j > 1 && a[i - 1] == b[j - 2] && a[i - 2] == b[j - 1] && last[j - 2] + 1 < d) d = last[j - 2] + 1;
      next.add(d);
    }
    last = row;
    row = next;
  }
  return row.last;
}

/// Every word of the ingredients in [list].
Set<String> ingredientWords(List<String> list) => {
  for (final n in list)
    for (final i in ingredientsOf(n).keys)
      for (final w in i.split(RegExp('[^a-z]+')))
        if (w.length > 3) w,
};

/// "500mg" as "500 mg", so that both are the same.
String apartUnits(String s) => s.replaceAllMapped(RegExp(r'(\d)(mg|mcg|ml|gm|g|iu)\b'), (m) => '${m[1]} ${m[2]}');

typedef NameHit = ({String name, bool guess});

class NameSearch {
  final List<String> names;
  final _words = <String, List<int>>{}, _everyday = <String, List<int>>{};
  late final ingredients = ingredientWords(names);
  final _mixed = <bool>[], _length = <int>[];

  NameSearch(this.names) {
    final everyday = [
      for (final MapEntry(:key, :value) in everydayWords.entries)
        (key, RegExp('\\b(${value.map((v) => RegExp.escape(plainName(v))).join('|')})')),
    ];
    for (final (i, name) in names.indexed) {
      final plain = plainName(name);
      final words = apartUnits(plain).split(RegExp(r'[^a-z0-9.]+')).where((w) => w.isNotEmpty);
      for (final w in words.toSet()) {
        (_words[w] ??= []).add(i);
      }
      for (final (keys, meant) in everyday) {
        if (!meant.hasMatch(plain)) continue;
        for (final k in keys) {
          (_everyday[k] ??= []).add(i);
        }
      }
      _mixed.add(isMixed(name));
      _length.add(words.length);
    }
  }

  /// The medicines that fit one typed word: how well, and whether only by a similar spelling.
  Map<int, (int, bool)> _one(String w) {
    final found = <int, (int, bool)>{};
    void add(List<int> at, int points, bool guess) {
      for (final i in at) {
        if ((found[i]?.$1 ?? 0) < points) found[i] = (points, guess);
      }
    }

    final letters = !RegExp(r'\d').hasMatch(w), near = letters && w.length >= 5;
    _everyday.forEach((k, at) {
      // Everyday words are whole up to 3 letters, and beginnings of words from 4.
      if (k == w || k == '${w}s' || k.length > 3 && w.startsWith(k)) {
        add(at, 11, false);
      } else if (near && k[0] == w[0] && lettersApart(w, k) <= 1) {
        add(at, 2, true);
      }
    });
    _words.forEach((x, at) {
      if (x == w) {
        add(at, 10, false);
      } else if (letters && x.startsWith(w)) {
        add(at, 7, false);
      } else if (near && x[0] == w[0] && (x.length - w.length).abs() <= 2) {
        final d = lettersApart(w, x);
        if (d <= 1) {
          add(at, 4, true);
        } else if (d == 2 && w.length >= 6) {
          add(at, 3, true);
        }
      }
    });
    return found;
  }

  ({List<NameHit> hits, int total}) find(String query, int most) {
    // Split like the names themselves, so that "onco-care" is found.
    var words = apartUnits(plainName(query)).split(RegExp(r'[^a-z0-9.]+')).where((w) => w.isNotEmpty).toList();
    final said = words.where((w) => !fillers.contains(w)).toList();
    if (said.isNotEmpty) words = said;
    if (words.join().length < 3) return (hits: const [], total: 0);
    var found = _all(words);
    final tidied = tidySentence(query);
    // The everyday words for sugar and pressure mean the medicines that lower them.
    if (isTooLow(tidied)) found = const {};
    if (found.isEmpty && words.length > 1) {
      // A sentence: look for the medicine it names. Two that are never in one medicine are both shown.
      final named = medicineWords(tidied, ingredients);
      final numbers = RegExp(r'\b\d+(\.\d+)?\b').allMatches(tidied).map((m) => m[0]!).take(2);
      if (named.isNotEmpty) {
        if (numbers.isNotEmpty) found = _all([...named, ...numbers]);
        if (found.isEmpty) found = _all(named);
        if (found.isEmpty) found = {for (final w in named) ..._one(w)};
      } else if (!isTooLow(tidied) && !asksAboutHarm(query) && !aboutThePatient(query).contains(allergyNote)) {
        // "Blood sugar" is two everyday words for one thing. When nothing fits both, use the one the app understands.
        final everyday = MedicineSearch(tidied).everyday;
        if (everyday != null) found = _all([everyday]);
      }
    }
    num points(int i) => found[i]!.$1 + (_mixed[i] ? 0 : 2);
    final order = found.keys.toList()
      ..sort((a, b) {
        final p = points(b).compareTo(points(a));
        if (p != 0) return p;
        final l = _length[a].compareTo(_length[b]);
        return l != 0 ? l : a.compareTo(b);
      });
    return (hits: [for (final i in order.take(most)) (name: names[i], guess: found[i]!.$2)], total: order.length);
  }

  Map<int, (int, bool)> _all(List<String> words) {
    Map<int, (int, bool)>? all;
    for (final w in words) {
      final one = _one(w);
      all = all == null
          ? one
          : {
              for (final MapEntry(:key, :value) in all.entries)
                if (one[key] case final more?) key: (value.$1 + more.$1, value.$2 || more.$2),
            };
    }
    return all ?? const {};
  }
}
