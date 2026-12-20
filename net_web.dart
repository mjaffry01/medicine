import 'dart:js_interop';

@JS('fetch')
external JSPromise<_Response> _fetch(JSString url, JSObject options);

extension type _Response(JSObject _) implements JSObject {
  external int get status;
  external JSPromise<JSString> text();
}

extension type _Options._(JSObject _) implements JSObject {
  external factory _Options({String referrerPolicy, String credentials});
}

/// The status and text of [url], when this runs in a web page. The other site is not told which page asked.
Future<(int, String)> fetchText(Uri url) async {
  final r = await _fetch(
    '$url'.toJS,
    _Options(referrerPolicy: 'no-referrer', credentials: 'omit'),
  ).toDart.timeout(const Duration(seconds: 25));
  return (r.status, (await r.text().toDart.timeout(const Duration(seconds: 25))).toDart);
}
