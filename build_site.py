"""Makes the public page in build/site from page.html and site/. Nothing from medicine-list/ goes in, and it stops if any does.
python build_site.py"""
import json, os, re, shutil, subprocess, sys
from pathlib import Path

here = Path(__file__).resolve().parent
out = here / 'build' / 'site'
dart = Path(os.environ['USERPROFILE']) / 'develop/flutter/bin/cache/dart-sdk/bin/dart.exe'
shutil.rmtree(out, ignore_errors=True)
out.mkdir(parents=True)
subprocess.run([dart, 'compile', 'js', '-O2', '--no-source-maps', '-o', out / 'site.js', here / 'site/site.dart'], check=True, stdout=subprocess.DEVNULL)
(out / 'site.js.deps').unlink(missing_ok=True)

page = (here / 'page.html').read_text('utf8')


def swap(a, b):
    global page
    assert page.count(a) == 1, a
    page = page.replace(a, b)


script = re.search(r'<script>(.*)</script>', page, re.S)[1]
start = script.index('async function count(){')
end = script.index('count()\n', start) + len('count()\n')
page = page.replace('<script>' + script + '</script>', '<script src="site.js"></script><script src="page.js"></script>')
# The page may only talk to these sites, so the list cannot be sent anywhere else.
# Sign in with Google is there once site/google.json has {"client_id": …, "api_key": …}. Both are made to be seen in a page.
signs = here / 'site/google.json'
listing, form = (here / 'site/list.js').read_text('utf8'), (here / 'site/list.html').read_text('utf8')
scripts = frames = calls = ''
referrer = 'no-referrer'
if signs.exists():
    key = json.loads(signs.read_text('utf8'))
    assert re.fullmatch(r'\d+-\w+\.apps\.googleusercontent\.com', key['client_id']) and re.fullmatch(r'[\w-]{30,60}', key['api_key'])
    google = (here / 'site/google.js').read_text('utf8').replace('CLIENT_ID', key['client_id']).replace('API_KEY', key['api_key'])
    listing = listing.replace('/*google*/', google)
    form = re.sub('<!--/?google-->', '', form)
    scripts = ' https://accounts.google.com/gsi/client https://apis.google.com'
    frames = 'frame-src https://accounts.google.com/gsi/ https://docs.google.com; '
    calls = ' https://sheets.googleapis.com https://accounts.google.com/gsi/'
    referrer = 'strict-origin'  # Google checks which page uses the key.
else:
    listing = listing.replace('/*google*/', '')
    form = re.sub('(?s)<!--google-->.*?<!--/google-->', '', form)
swap('<title>', '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'' + scripts + '; ' + frames + 'style-src \'unsafe-inline\'; '
     'connect-src https://api.fda.gov https://en.wikipedia.org' + calls + '; base-uri \'none\'; form-action \'none\'">'
     '<meta name="robots" content="noindex"><meta name="referrer" content="' + referrer + '"><title>')
swap('<div id="find">', form + '<div id="find" hidden>')
swap('medicines, from your <a id="sheet" target="_blank" rel="noreferrer">Google Sheet</a>.', 'medicines in your list.')
swap('<span id="updated" role="status">', '<button type="button" class="more" id="remove">Remove list</button> <span id="updated" role="status">')
swap('</div></main>', '</div>\n<p class="small" id="foot">For doctors, to look things up. A trial: no doctor has checked it. Not for choosing a treatment, and not medical advice. '
     'Do not type anything about a patient: what you look up goes to openFDA and Wikipedia.</p></main>')
(out / 'index.html').write_text(page, 'utf8')
(out / 'page.js').write_text(script[:start] + script[end:] + listing, 'utf8')
(out / '.nojekyll').touch()

# The names may only be shared within India and CDSCO's text only with permission, so look for both before anything is published.
made = '\n'.join(f.read_text('utf8') for f in out.iterdir() if f.suffix in ('.js', '.html')).lower()
elsewhere = here / 'list-folder.txt'
lists = Path(elsewhere.read_text('utf8').strip()) if elsewhere.exists() else here / 'medicine-list'
sys.stdout.reconfigure(encoding='utf8')
bad = []
if (lists / 'Medicines.xlsx').exists():
    names = subprocess.run([sys.executable, here / 'read_excel.py', lists / 'Medicines.xlsx'], capture_output=True, encoding='utf8', check=True).stdout
    bad += [n for n in names.splitlines() if len(n) > 22 and n.lower() in made]
if (lists / 'cdsco.json').exists():
    bad += [x['use'] for x in json.loads((lists / 'cdsco.json').read_text('utf8')) if len(x['use']) > 40 and x['use'].lower() in made]
if (lists / 'google_sheet_id.txt').exists() and (lists / 'google_sheet_id.txt').read_text().strip().lower() in made:
    bad.append('the id of the Google Sheet')
bad += re.findall(r"benefit: ?'([^']+)'", (here / 'clinic/guide.dart').read_text('utf8')) and [
    g for g in re.findall(r"benefit: ?'([^']+)'", (here / 'clinic/guide.dart').read_text('utf8')) if g.lower() in made]
if bad:
    shutil.rmtree(out)
    sys.exit('Not made, because this would be public:\n' + '\n'.join(bad[:20]) + f'\n({len(bad)} in all)')
print('\n'.join(f'{f.stat().st_size:9,} {f.name}' for f in sorted(out.iterdir())))
