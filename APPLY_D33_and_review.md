# D33 Diaspora layer (Romania): how to apply it, and what is still unpushed

Prepared 18 Dec 2026 against the published site, commit c2ca378 of 11 Dec ("data trim").

## A. Unpushed or unfinished items (published site checked against the project notes)

| # | Item | State on GitHub | What to do |
|---|---|---|---|
| 1 | **D32 Hishatakaran**: 29 Artsakh settlements on the Chronotope (16 Dec) | Missing | If your Desktop copy already contains it, commit it (step B4). If not, apply `AOE_D32_Hishatakaran_settlements.zip` (or `AOE_D32_hishatakaran.patch`) **before** D33: the D32 patch was made against c2ca378 and will not apply once D33 is in. |
| 2 | **Catalogue rebuild** (CATALOGUE.csv, datapackage.json, all-datasets zip) | Has neither D32 nor D33 | Run `tools/open_data/run_all.sh` after D33 (step B3). |
| 3 | **D30 row in the index Coverage table** (3 cells where the table has 4) | Glitch since 9 Dec | The D33 script fixes it: a proper Coverage row, and the old row moved to the Data tab, where D30 was missing. |
| 4 | **Chronotope wording "appear when first recorded"** | Conflicts with your rule of 12 Dec (do not fix a name's beginning) | The D33 script changes the subtitle and the first intro paragraph (EN/HY) to "shown from its earliest record in the sources used… the record attests the name; it does not mark its beginning". |
| 5 | Western Armenian (ԱմՀայ) as the third site language (decided 9–10 Dec) | Not on the site | Not yet built: no files to push. |
| 6 | Climate zones and marz boundaries (accepted 10 Dec) | Not on the site | Not yet built. |
| 7 | CIAE geolocations, CIAE DOI | Waiting for CIAE's releases | Nothing to push. |
| 8 | AOE on ArmOSS | Not listed | External step, outside the repo. |

I cannot see your Desktop copy, so I cannot tell whether you have local commits that were never pushed. Step B1 shows you.

## B. Steps (Git Bash, in the Desktop folder hovgaya.github.io)

**B1. See what is waiting.** Open the folder in File Explorer, right-click inside it, choose *Open Git Bash here*, then type:

    git status
    git log origin/main..HEAD --oneline

The first command lists changed files that are not yet committed. The second lists commits made but not yet pushed. If D32 files show up (`data/D32_hishatakaran_settlement_names.csv`), D32 is in your copy: go on. If not, apply D32 first (item A1).

**B2. Put the D33 files in place.** Unzip this package. Copy:
- `data/D33_romania_ethnotoponyms.csv` and `data/D33_romania_attestations.csv` → into `hovgaya.github.io\data\`
- the folder `tools\diaspora\` → into `hovgaya.github.io\tools\` (tools/ is in .gitignore, so it is never published)

Then run:

    python tools/diaspora/add_D33_romania.py

(If Windows says `python` is not found, use `py` instead.) The script prints one line for each change. Running it twice does nothing the second time.

**B3. Rebuild the catalogue.**

    bash tools/open_data/run_all.sh

**B4. Check, then commit and push.** Open `chronotope.html` in your browser and zoom out to the west: Romania shows blue points. Then:

    git add -A
    git commit -m "D33: Diaspora layer, Romania ethnotoponyms; D30 row fixed; Chronotope wording"
    git push

(If D32 was uncommitted, it goes into the same commit. To keep them separate, commit D32 first with its own message, then run B2–B4.)

## C. What the D33 script changes

- `data/chronotope.json`, `data/chronotope_data.js`: new layer "Diaspora: Romania, ethnotoponyms (D33, Condurățeanu 2010)" with 34 points; new record language "Romanian/Hungarian/Latin record (Armenian transcription)", shown in blue.
- `data/chronotope_names.csv` (D16): +34 rows.
- `chronotope.html`: Armenian labels for the layer and the language; a Diaspora paragraph in the introduction (EN/HY); the D33 entry in Sources; the wording fix (A4); the historical-Armenia count stays as it is, and the diaspora count is stated separately.
- `index.html`: D33 rows in Coverage and the Data tab; the D16 counts; the D30 fix (A3).
- `LICENSES.md`: D33 marked "to be confirmed", because Condurățeanu 2010 has no open licence (your rule of 10 Dec).
- `aoe_bibliography.csv`: Condurățeanu 2010, Suciu 1968, Bănățeanu 1960, Iordan 1963, Lahovari et al. 1898–1902.

## D. The data

70 places, 57 dated forms (1291–1913). The 34 points on the map are only the places that have coordinates, a date, and an Armenian origin the author asserts. The other 36 stay in the dataset, each with its reason:
- 23 without coordinates yet, 10 of them streets
- 8 waiting for an etymological check: Var and Gherman (doubted by the author); Ormeniș/Ürmös in Brașov (possibly Hungarian *üröm* 'wormwood'); Orman (Cluj)
- 3 rejected by the author: Orminiș/Hangani (from *ulm* 'elm'), and Armășești (a map error)
- 2 with no date in the source: Elisabetopol/Dumbrăveni, and Odaia Armenilor

Labels are AOE transcriptions into Armenian. Each recorded form and its date stand in the point's popup. Settlements from the article with no earlier date carry 2010, the date of the article that records them, and are marked as attested by it.
