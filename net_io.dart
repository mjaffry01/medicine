import 'dart:convert';
import 'dart:io';

final _http = HttpClient()
  ..connectionTimeout = const Duration(seconds: 10)
  ..userAgent = 'medicine-search/1.0';

/// The status and text of [url], when this runs as a program.
Future<(int, String)> fetchText(Uri url) async {
  final r = await (await _http.getUrl(url)).close().timeout(const Duration(seconds: 25));
  return (r.statusCode, await utf8.decodeStream(r).timeout(const Duration(seconds: 25)));
}
