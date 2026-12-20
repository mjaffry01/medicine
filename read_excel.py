"""Prints the Medicine column of the downloaded Google Sheet, one name to a line, for medicine.dart.
It also writes the sheet to Medicines.sqlite beside it, so both always hold the same medicines."""
import os, sqlite3, sys
from pathlib import Path
from openpyxl import load_workbook

sys.stdout.reconfigure(encoding='utf8')
path = Path(sys.argv[1])
try:
    sheet = load_workbook(path, read_only=True, data_only=True).worksheets[0]
except PermissionError:
    sys.exit(f'{path.name} is in use. Close it in Excel and start again.')
rows = sheet.iter_rows(values_only=True)
head = [str(c or '').strip().lower() for c in next(rows)]
if 'medicine' not in head:
    sys.exit('The first sheet needs a column called Medicine.')
at, source = head.index('medicine'), head.index('list') if 'list' in head else None
found = {}
for row in rows:
    if len(row) > at and row[at] is not None and str(row[at]).strip():
        found.setdefault(' '.join(str(row[at]).split()), row[source] if source is not None and len(row) > source else None)

new = path.with_suffix('.sqlite.new')
try:
    new.unlink(missing_ok=True)
    db = sqlite3.connect(new)
    db.execute('CREATE TABLE medicines (id INTEGER PRIMARY KEY, medicine TEXT NOT NULL UNIQUE, list TEXT)')
    db.executemany('INSERT INTO medicines (medicine, list) VALUES (?, ?)', found.items())
    db.commit()
    db.close()
    os.replace(new, path.with_suffix('.sqlite'))
except (OSError, sqlite3.Error) as e:
    print(f'The SQLite copy was not updated: {e}', file=sys.stderr)
print('\n'.join(found))
