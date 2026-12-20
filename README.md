# Medicine

1. The medicine names are in one private Google Sheet. Edit them only there, then press "Update list" on the page, in the
   browser that is signed in to Google. It downloads the sheet, so the sheet is not shared and no program gets access to the account.
   `medicine-list/` holds its id (`google_sheet_id.txt`) and the copies made from it, `Medicines.xlsx` and `Medicines.sqlite`.
2. A local Elasticsearch finds a medicine by name, misspelled name or symptom. A symptom is looked for in what CDSCO approved each
   medicine for, and in the clinic app's guides, never in side effects. Banned medicines are left out. `symptoms.dart` holds the
   everyday words, such as "loose motion".
3. Clicking a medicine asks openFDA what it does, and shows the label's own words. Answers are kept for 30 days.
4. "Compare" beside a result adds it to a side-by-side view, up to three medicines.

For trying out only. The doctor has not checked the information yet.

From this folder:

    powershell -ExecutionPolicy Bypass -File start.ps1            # then open http://127.0.0.1:8200
    powershell -ExecutionPolicy Bypass -File start.ps1 -Compare   # measure the search against the clinic app's
    dart check_symptoms.dart                                      # with the page open: right and wrong medicines for a symptom
    dart check_fda.dart                                           # see how common medicines match openFDA

It needs Windows, Python with openpyxl, the Dart that comes with Flutter in `%USERPROFILE%\develop\flutter`, and
Elasticsearch 9.6.0 for Windows from elastic.co, unpacked in `%USERPROFILE%\develop\elastic`.

- "Approved in India for" comes from CDSCO's lists of approved medicines. `python get_cdsco.py` (needs pymupdf) fetches
  them into `medicine-list/cdsco.json`. CDSCO does not allow copies without its permission, so that file stays out of the code, and
  its permission is needed before this is given to anyone else.
- When openFDA has no label, Wikipedia is shown and marked as unchecked. The India ban alerts are the clinic app's own rules.
- `medicine-list/` is not in this repository. On a new computer, make the folder, put the Google Sheet in it as `Medicines.xlsx`
  and its id in `google_sheet_id.txt`, or write the path of a folder that has them in `list-folder.txt`.
- `clinic/` holds copies of seven files from the clinic app's `clinic_app/lib`: its guides, India rules and search. Change them
  there and copy them again.
- openFDA has United States labels only. The page says when a medicine is not there, and when the label is for another
  strength, salt, form or release.
- Only ingredient names and strengths are sent to openFDA and Wikipedia. No patient records go in.
- The C-DAC names may only be shared within India, so `medicine-list/` is git-ignored. Keep the
  Google Sheet private and the index on this computer.
- The password for Elasticsearch is made at the first start and kept beside it, in `password.txt`, not here.

## The public page

`python build_site.py` makes a page in `build/site` that runs wholly in the browser. It holds no medicine names, no draft guides
and nothing from CDSCO, and the script stops if it finds any of them. A doctor adds the list from the Google Sheet shared with
them: they paste its link, download the list, and choose that file. It stays in their browser, and the page can only talk to
openFDA, Wikipedia and, for signing in, Google. Symptoms are looked up in the United States labels, so fewer are found than on the computer.

Only the files in `build/site` go on the website. Never add the list, `cdsco.json` or the sheet's id to this repository.

"Sign in with Google" appears on the page when `site/google.json` holds `{"client_id": "…", "api_key": "…"}` from a Google Cloud
project with the Sheets and Picker APIs on. It can read only the one sheet the doctor chooses (`drive.file`), so Google needs no
review of it. An invitation can name the sheet: the page's address followed by `#sheet=` and the sheet's id.

## Sentences

`sentence.dart` finds what a whole sentence is about, for both pages: the medicine it names, or the problem. It leaves out what the
patient does not have, reads "BP 90/60" and "sugar is 48" as low, and the page says which words were used and which were not.
`dart check_symptoms.dart` checks sentences too.
