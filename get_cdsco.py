"""Fetches CDSCO's lists of medicines approved in India, with the use each was approved for, into medicine-list/cdsco.json.
CDSCO's copyright policy does not allow copies without its permission, so the file stays in that git-ignored folder.
Run again now and then for new approvals: python get_cdsco.py   It needs pymupdf."""
import html, json, re, sys, urllib.parse, urllib.request
from bisect import bisect_left, bisect_right
from collections import Counter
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


DATE = re.compile(r'^(\d{1,2} \d{1,2} (20)?\d\d|\d{1,2}\s?[-./]\s?\d{1,2}\s?[-./]\s*(\d{2,4})?\.?|[A-Z][a-z]{2,8}\.?\s?-\s?\d{4}|\d{8}|(19|20)\d\d)[\s.]*$')


def joined(parts):
    """Cells of one column as one text. The files repeat a cell, or the start of it, in the column beside it."""
    out, flat = [], lambda t: re.sub(r'\W', '', t).lower()
    for p in parts:
        if not p or any(flat(p) in flat(o) for o in out):
            continue
        out = [o for o in out if flat(o) not in flat(p)] + [p]
    return ' '.join(out)


# Left out: these two have no lines between their rows, so the use of one medicine runs into the next, and the third gives
# manufacturers, not uses.
SKIPPED = ('from 01-01-2015 to 31-01-2015', 'from 01-01-2016 to till date', 'reference product')


def tidy(r):
    """Puts a use that stands in the name's column, and a date that stands in the use's column, in their places."""
    if DATE.match(r['use']) or len(r['use']) < 4:
        m = re.search(r'\s[“"]?(?=(For|Indicated|In|As) (the |an? |add|treat|patients|adult|use)|Indicated )', r['name'])
        if m:
            r['date'], r['name'], r['use'] = r['date'] or r['use'], r['name'][:m.start()], r['name'][m.start():].strip()
    m = re.search(r'\s(\d{1,2}\s?[-.,/]+\s?\d{1,2}\s?[-.,/ ]*\s?(19|20)\d\d)$', r['use'])
    if m:
        r['date'], r['use'] = r['date'] or m[1], r['use'][:m.start()]
    r['name'] = re.sub(r'^\d{2,3} (?=[A-Z][a-z])', '', r['name'])
    return r


def records(table, before):
    """The medicines in one table, as {name, use, date}. The number of columns differs from page to page, so the cells
    themselves say which column is which: dates look like dates, and the use is the last text before them.
    [before] is the last medicine of the page before, whose text can go on here."""
    def split(row):
        dates = [i for i, c in enumerate(row) if i and DATE.match(c)]
        end = dates[0] if dates else len(row)
        return [i for i in range(1, end) if row[i]], re.sub(r'(?<=\d) (?=\d)', '-', re.sub(r' ?([-./]) ?', r'\1', row[dates[0]])).strip(' .') if dates else ''

    # Where the use starts: the place most rows agree on.
    starts = Counter()
    for row in table:
        text, _ = split(row)
        if len(text) > 1:
            last = text[-1]
            while last - 1 in text and row[last - 1] and joined([row[last - 1], row[last]]) in (row[last - 1], row[last]):
                last -= 1
            starts[last] += 1
    if not starts:
        return []
    use_at = starts.most_common(1)[0][0]
    out, now = [], before
    for row in table:
        low = ' '.join(row).lower()
        if re.search(r'name of (the )?(new )?drugs?|pharmacological class|s\.? ?no\b', low) and not re.match(r'^\d', row[0]):
            continue
        text, date = split(row)
        number = bool(re.match(r'^\d+\W*$', row[0]))
        name, use = [row[i] for i in text if i < use_at], [row[i] for i in text if i >= use_at]
        if not number and not name and not use:
            if now and date and now['date'].endswith('-'):
                now['date'] += date  # the year, on a line of its own
            continue
        # Some files put the number under the first line of its medicine.
        late = number and now and not now['number'] and not use and not date
        if number and not late or name and use and date:
            now = {'name': [], 'use': [], 'date': '', 'number': number}
            out.append(now)
        elif now is None:
            continue
        now['number'] |= number
        now['name'] += name
        now['use'] += use
        now['date'] = now['date'] + date if now['date'].endswith('-') else now['date'] or date
    return out


def read(item):
    import pymupdf
    title, url, data = item
    rows = []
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
            cells = []
            for row in table.rows:
                here = chars[bisect_left(middles, row.bbox[1]):bisect_right(middles, row.bbox[3])]
                cells.append([
                    '' if box is None else words([
                        c for c in here
                        if box[0] <= (c['bbox'][0] + c['bbox'][2]) / 2 <= box[2] and box[1] <= (c['bbox'][1] + c['bbox'][3]) / 2 <= box[3]
                    ]) for box in row.cells
                ])
            rows += records(cells, rows[-1] if rows else None)
    return title, [tidy({'name': joined(r['name']), 'use': joined(r['use']), 'date': r['date'], 'url': url}) for r in rows]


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
        files = [f for f in pool.map(fetch, [x for x in lists() if not any(s in x[0].lower() for s in SKIPPED)]) if f]
    with ProcessPoolExecutor(6) as pool:
        done = list(pool.map(read, files))
    found = {}
    for title, rows in reversed(done):
        print(f'{len(rows):5} {title[:90]}')
        for r in rows:
            r['match'] = simple(r['name'])
            if len(r['use']) > 3 and r['match'] and not DATE.match(r['use']):
                found.setdefault((r['match'].lower(), r['use'].lower()), r)
    if len(found) < 1000:
        sys.exit(f'Only {len(found)} approvals were read, so nothing was saved.')
    (folder / 'cdsco.json').write_text(json.dumps(list(found.values()), ensure_ascii=False, indent=0), encoding='utf8')
    print(f'{len(found)} approvals saved.')
