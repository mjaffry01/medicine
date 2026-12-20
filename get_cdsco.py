"""Fetches CDSCO's lists of medicines approved in India, with the use each was approved for, into medicine-list/cdsco.json.
CDSCO's copyright policy does not allow copies without its permission, so the file stays in that git-ignored folder.
Run again now and then for new approvals: python get_cdsco.py   It needs pymupdf."""
import html, json, re, sys, urllib.parse, urllib.request
from bisect import bisect_left, bisect_right
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

SITE = 'https://cdsco.gov.in'
PAGE = SITE + '/opencms/opencms/en/Approval_new/Approved-New-Drugs/'


def get(url):
    ask = urllib.request.Request(urllib.parse.quote(url, safe=':/?=&%'), headers={'User-Agent': 'Mozilla/5.0 medicine-search'})
    with urllib.request.urlopen(ask, timeout=60) as r:
        return r.read()


def lists():
    """Title and address of each list. The links open a small page that holds the PDF in a frame."""
    page = get(PAGE).decode('utf8', 'ignore')
    for row in re.findall(r'<tr.*?</tr>', page, re.S):
        link = re.search(r"href='([^']+)'", row)
        if link:
            yield html.unescape(' '.join(re.sub('<[^>]+>', ' ', re.findall(r'<td.*?</td>', row, re.S)[1]).split())), SITE + link[1]


def fetch(item):
    title, link = item
    try:
        frame = re.search(r'src=["\']?([^"\' >][^"\'>]*)', get(link).decode('utf8', 'ignore'))
        url = urllib.parse.urljoin(SITE, html.unescape(frame[1]).strip())
        return title, url, get(url)
    except Exception as e:
        print(f'Not fetched: {title}. {e}', file=sys.stderr)


def words(chars):
    """Text from the positions of its letters, because many of the PDFs leave the spaces out."""
    lines = []
    for c in sorted(chars, key=lambda c: (c['origin'][1], c['origin'][0])):
        if lines and abs(lines[-1][0]['origin'][1] - c['origin'][1]) < 3.5:
            lines[-1].append(c)
        else:
            lines.append([c])
    out = []
    for line in lines:
        line.sort(key=lambda c: c['bbox'][0])
        text, end = '', None
        for c in line:
            if c['c'].isspace():
                text += ' '
            else:
                if end is not None and c['bbox'][0] - end > c['size'] * 0.12:
                    text += ' '
                text += c['c']
            end = c['bbox'][2]
        out.append(text)
    return ' '.join(re.sub(r'\s+([.,;:)])', r'\1', ' '.join(out)).split())


def read(item):
    import pymupdf
    title, url, data = item
    rows, columns = [], None
    try:
        doc = pymupdf.open(stream=data, filetype='pdf')
    except Exception:
        return title, rows
    for page in doc:
        chars = [
            {**c, 'size': s['size']}
            for b in page.get_text('rawdict')['blocks'] for l in b.get('lines', []) for s in l['spans'] for c in s['chars']
        ]
        middles = [(c['bbox'][1] + c['bbox'][3]) / 2 for c in chars]
        order = sorted(range(len(chars)), key=middles.__getitem__)
        chars, middles = [chars[i] for i in order], sorted(middles)
        for table in page.find_tables(use_layout=False).tables:
            for row in table.rows:
                cells = []
                here = chars[bisect_left(middles, row.bbox[1]):bisect_right(middles, row.bbox[3])]
                for box in row.cells:
                    inside = [] if box is None else [
                        c for c in here
                        if box[0] <= (c['bbox'][0] + c['bbox'][2]) / 2 <= box[2] and box[1] <= (c['bbox'][1] + c['bbox'][3]) / 2 <= box[3]
                    ]
                    cells.append(words(inside))
                low = [c.lower() for c in cells]
                use = next((i for i, c in enumerate(low) if c.startswith(('indication', 'pharmacological'))), None)
                name = next((i for i, c in enumerate(low) if 'name' in c or c.startswith('drug')), None)
                if use is not None and name is not None and use != name:
                    columns = name, use, len(cells)
                    continue
                n, u, size = columns or (1, len(cells) - 2, len(cells))
                if len(cells) != size:
                    n, u = 1, len(cells) - 2
                if u <= n or len(cells) < 4:
                    continue
                if not cells[n] and cells[u] and rows:
                    rows[-1]['use'] += ' ' + cells[u]  # carried over from the page before
                elif cells[n]:
                    rows.append({'name': ' '.join(cells[n:u]), 'use': cells[u], 'date': cells[-1].replace(' ', ''), 'url': url})
    return title, rows


def simple(name):
    """The name without what is not an ingredient, for matching."""
    name = re.split(r'\s*\b(?:ii|2|b)\)', name)[0]
    name = re.sub(r'^\s*(?:i|1|a)\)\s*', '', name)
    name = re.sub(r'\([^)]*(?:addition|bulk|indication|strength|drug substance)[^)]*\)', ' ', name, flags=re.I)
    name = re.sub(r'\b(?:bulk(?: drug)?s?|drug substance|additional (?:indication|strength|dosage form)s?|film|coated|lyophili[sz]ed|sterile)\b', ' ', name, flags=re.I)
    return ' '.join(re.sub(r'^\W+|[&+,\s]+$', '', re.sub(r'\s*&\s*(?=&|$|\d)', ' ', name)).split())


if __name__ == '__main__':
    here = Path(__file__).resolve()
    elsewhere = here.with_name('list-folder.txt')
    folder = Path(elsewhere.read_text(encoding='utf8').strip()) if elsewhere.exists() else next(
        p / 'medicine-list' for p in here.parents if (p / 'medicine-list').is_dir())
    with ThreadPoolExecutor(8) as pool:
        files = [f for f in pool.map(fetch, list(lists())) if f]
    with ProcessPoolExecutor(6) as pool:
        done = list(pool.map(read, files))
    found = {}
    for title, rows in reversed(done):
        print(f'{len(rows):5} {title[:90]}')
        for r in rows:
            r['match'] = simple(r['name'])
            if len(r['use']) > 3 and r['match']:
                found.setdefault((r['match'].lower(), r['use'].lower()), r)
    if len(found) < 1000:
        sys.exit(f'Only {len(found)} approvals were read, so nothing was saved.')
    (folder / 'cdsco.json').write_text(json.dumps(list(found.values()), ensure_ascii=False, indent=0), encoding='utf8')
    print(f'{len(found)} approvals saved.')
