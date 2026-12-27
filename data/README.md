# AOE data / AOE տվյալներ

This folder holds the open datasets of the Armenian Onomastic Ecology (AOE). The website reads its own display files (`*.js`); researchers should use the CSV, GeoJSON and JSON files listed here. Counts are as of the current records (2026-12-18).

Այս թղթապանակում են Հայոց անվանաբանական էկոլոգիայի (AOE) բաց տվյալաշարերը։ Կայքը կարդում է իր ցուցադրական ֆայլերը (`*.js`), իսկ հետազոտողների համար են այստեղ թվարկված CSV, GeoJSON և JSON ֆայլերը։ Թվերը՝ այս պահի գրանցումներով (2026-12-18)։

## Start here / Սկսել այստեղից

- [`CATALOGUE.csv`](CATALOGUE.csv): one row per file, with dataset, title (EN/HY), records, licence, download and query links. / մեկ տող՝ յուրաքանչյուր ֆայլի համար։
- [`../datapackage.json`](../datapackage.json): the same catalogue in the [Frictionless Data Package](https://specs.frictionlessdata.io/data-package/) standard, with column names and types. / նույն ցուցակը՝ Frictionless ստանդարտով։
- [`AOE_datasets_all.zip`](AOE_datasets_all.zip): every open file in one download, with `MANIFEST.csv` (SHA-256 checksums). / բոլոր ֆայլերը՝ մեկ ներբեռնումով։

## Conventions / Պայմանականություններ

| | EN | ՀՅ |
|---|---|---|
| Encoding | CSV, UTF-8 with BOM (opens correctly in Excel), comma-separated, one header row | CSV, UTF-8 BOM-ով (ճիշտ է բացվում Excel-ում), ստորակետով բաժանված, մեկ վերնագրային տող |
| File names | Start with the dataset code: `D` = AOE datasets, `S` = epigraphic pilot study; `chronotope_*` = D16 | Սկսվում են տվյալաշարի կոդով. `D`՝ AOE տվյալաշարեր, `S`՝ վիմագրական փորձնական ուսումնասիրություն, `chronotope_*`՝ D16 |
| Coordinates | WGS84 decimal degrees (`lat`, `lon`); precision column where available | WGS84, տասնորդական աստիճաններ (`lat`, `lon`) |
| Years | Integers; negative = BC (−600 = 600 BC) | Ամբողջ թվեր. բացասականը՝ մ.թ.ա. (−600 = մ.թ.ա. 600) |
| Identifiers | Record IDs are stable between releases; Wikidata QIDs link to the wider web of data | Գրառումների նույնացուցիչները կայուն են թողարկումից թողարկում |
| Lists in a cell | Separated by ` ; ` or ` \| `; structured values as JSON | Բջջի ներսի ցուցակները՝ ` ; ` կամ ` \| ` բաժանիչով |
| Status | `published` = on the site; `excluded-records` = kept apart by AOE rules, given for transparency; `working` = reserve or review lists | `published`՝ կայքում. `excluded-records`՝ առանձնացված AOE կանոններով. `working`՝ պահուստ կամ ստուգում |

## Query and load / Հարցում և բեռնում

Each CSV opens in [Datasette Lite](https://lite.datasette.io/) in the browser, with SQL, filters and facets; the link is in `CATALOGUE.csv` (`query_url`). Յուրաքանչյուր CSV բացվում է Datasette Lite-ում՝ դիտարկիչում, SQL-ով և զտիչներով։

```python
import pandas as pd
base = "https://hovgaya.github.io/data/"
d24 = pd.read_csv(base + "D24_artsakh_monuments.csv", encoding="utf-8-sig")
```

```r
d24 <- read.csv("https://hovgaya.github.io/data/D24_artsakh_monuments.csv", fileEncoding = "UTF-8-BOM")
```

```python
# the whole package, with types
from frictionless import Package
pkg = Package("https://hovgaya.github.io/datapackage.json")
```

## Licences and citation / Արտոնագրեր և հղում

Each file carries its own licence (column `licence` in the catalogue; details in [LICENSES.md](../LICENSES.md)). Share-alike files (CC BY-SA) stay share-alike in any derived work; CC BY-NC files are for non-commercial use. Յուրաքանչյուր ֆայլ ունի իր արտոնագիրը։ Cite as / Հղել այսպես՝

> Hovhannisyan, G. R. (2026). *Armenian Onomastic Ecology (AOE)* [datasets]. https://hovgaya.github.io/ — then the dataset code and file, e.g. "D24, D24_artsakh_monuments.csv".

## Files and columns / Ֆայլեր և սյունակներ

### S1

**[`S01_worked_examples.csv`](S01_worked_examples.csv)**: Worked-example transformations — 22 rows = 21 independent transformations: H8 and H9 are the same Apcar transformation measured against two templates, counted once  
Մշակված օրինակների փոխակերպումներ — 22 տող = 21 անկախ փոխակերպում. H8-ը և H9-ը Ափքարի նույն փոխակերպումն են՝ չափված երկու կաղապարի նկատմամբ և հաշվված մեկ անգամ  
_CSV, 22 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `example_id` | string |  |  |
| `source_form` | string |  |  |
| `target_form` | string |  |  |
| `segments` | string |  |  |
| `environment` | string |  |  |
| `pole` | string |  |  |
| `agent` | string |  |  |
| `assertion_status` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `note` | string |  |  |

### S7–S9

**[`S07-S09_eap1721_persons.csv`](S07-S09_eap1721_persons.csv)**: EAP1721 bilingual gravestones, Calcutta and Bombay, 1799–1965 — Persons: segment coding  
EAP1721 երկլեզու տապանաքարեր, Կալկաթա և Բոմբեյ, 1799–1965 — Անձինք. բաղադրիչների կոդավորում  
_CSV, 55 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `person_id` | string | Stable person identifier | Անձի կայուն նույնացուցիչ |
| `stone_id` | string |  |  |
| `city` | string | City | Քաղաք |
| `year` | integer | Year (normalized) | Տարի (միասնականացված) |
| `role` | string |  |  |
| `name_armenian` | string | Name in Armenian script | Անունը հայերեն գրով |
| `name_romanized` | string |  |  |
| `name_english` | string |  |  |
| `template_armenian` | string |  |  |
| `template_english` | string |  |  |
| `operations` | string | Modification operations by segment (SEGMENT:operation | …) | Փոփոխության գործողություններ՝ ըստ բաղադրիչի |
| `lineage_armenian` | boolean |  |  |
| `lineage_english` | boolean |  |  |
| `excluded_from_comparison` | string |  |  |
| `origin` | string |  |  |
| `period` | string |  |  |
| `probate_link` | string |  |  |
| `segments_armenian` | string |  |  |
| `segments_english` | string |  |  |
| `base_substitution` | string |  |  |

**[`S07-S09_eap1721_stones.csv`](S07-S09_eap1721_stones.csv)**: EAP1721 bilingual gravestones, Calcutta and Bombay, 1799–1965 — Stones: transcriptions and dates  
EAP1721 երկլեզու տապանաքարեր, Կալկաթա և Բոմբեյ, 1799–1965 — Քարեր. վերծանություններ և թվականներ  
_CSV, 47 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `stone_id` | string |  |  |
| `city` | string | City | Քաղաք |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `text_english` | string |  |  |
| `text_armenian` | string |  |  |
| `title_english` | string |  |  |
| `title_armenian` | string |  |  |

### S10

**[`S10_artsakhepic_names.csv`](S10_artsakhepic_names.csv)**: ArtsakhEpiC inscriptions, 1211–1728  
ArtsakhEpiC արձանագրություններ, 1211–1728  
_CSV, 47 records / գրառում; CC BY-NC 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `inscription_id` | string |  |  |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `monument` | string |  |  |
| `item_no` | integer |  |  |
| `diplomatic_form` | string |  |  |
| `element` | string |  |  |
| `etymology_note` | string |  |  |
| `evidential_status` | string |  |  |
| `lemma` | string |  |  |
| `naming_template` | string |  |  |
| `role_in_text` | string |  |  |
| `segments` | string |  |  |

### S11–S12

**[`S11-S12_eap1721_segment_measures.csv`](S11-S12_eap1721_segment_measures.csv)**: EAP1721 bilingual gravestones, Calcutta and Bombay, 1799–1965 — Persons: segment measures (join on person_id)  
EAP1721 երկլեզու տապանաքարեր, Կալկաթա և Բոմբեյ, 1799–1965 — Անձինք. բաղադրիչների չափումներ (միացնել person_id-ով)  
_CSV, 55 records / գրառում; CC BY-NC 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `person_id` | string | Stable person identifier | Անձի կայուն նույնացուցիչ |
| `weighted_distance_dw` | number |  |  |
| `normalized_levenshtein_nlev` | number |  |  |
| `jaro_winkler` | number |  |  |
| `retention_form_armenian` | number |  |  |
| `retention_function_armenian` | number |  |  |
| `retention_form_english` | number |  |  |
| `retention_function_english` | number |  |  |

### D1–D5

**[`D01-D05_places_of_origin.csv`](D01-D05_places_of_origin.csv)**: Armenian Immigration Project, North America to 1939 — Places of origin (aggregates)  
Հայկական ներգաղթի նախագիծ, Հյուսիսային Ամերիկա, մինչև 1939 — Ելակետեր (ամփոփումներ)  
_CSV, 37 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `place_of_origin` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `entries` | integer | Number of entries | Գրառումների թիվը |
| `top_surnames` | string |  |  |
| `top_destinations` | string |  |  |

**[`D01-D05_destinations.csv`](D01-D05_destinations.csv)**: Armenian Immigration Project, North America to 1939 — Destinations (aggregates)  
Հայկական ներգաղթի նախագիծ, Հյուսիսային Ամերիկա, մինչև 1939 — Նպատակակետեր (ամփոփումներ)  
_CSV, 33 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `destination` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `entries` | integer | Number of entries | Գրառումների թիվը |
| `top_origins` | string |  |  |
| `first_year` | integer |  |  |
| `last_year` | integer |  |  |

**[`D01-D05_origin_destination_flows.csv`](D01-D05_origin_destination_flows.csv)**: Armenian Immigration Project, North America to 1939 — Origin–destination flows  
Հայկական ներգաղթի նախագիծ, Հյուսիսային Ամերիկա, մինչև 1939 — Ելակետ–նպատակակետ հոսքեր  
_CSV, 70 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `place_of_origin` | string |  |  |
| `destination` | string |  |  |
| `entries` | integer | Number of entries | Գրառումների թիվը |

### D6

**[`us2000_armenian_surname_candidates.csv`](us2000_armenian_surname_candidates.csv)**: 2000 US Census surnames scored for Armenian origin  
ԱՄՆ 2000 թ. մարդահամարի ազգանունները՝ գնահատված ըստ հայկական ծագման  
_CSV, 801 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `surname` | string |  |  |
| `score` | number |  |  |
| `tier` | string |  |  |
| `evidence` | string |  |  |
| `stem` | string |  |  |
| `count_us_2000` | integer |  |  |
| `rank_us_2000` | integer |  |  |
| `pctwhite` | number |  |  |
| `pctapi` | string |  |  |
| `pcthispanic` | string |  |  |
| `verified` | string |  |  |
| `note` | string |  |  |

### D9

**[`D09_surname_operations.csv`](D09_surname_operations.csv)**: Modification operations in the immigration records — Surname operations (aggregates)  
Փոփոխության գործողությունները ներգաղթի գրառումներում — Ազգանվան գործողություններ (ամփոփումներ)  
_CSV, 26 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `segment` | string |  |  |
| `operation` | string | Modification operation (AOE typology) | Փոփոխության գործողություն (AOE տիպաբանություն) |
| `entries` | integer | Number of entries | Գրառումների թիվը |
| `percent` | number | Share, % | Բաժին, % |
| `examples` | string |  |  |

**[`D09_given_name_types.csv`](D09_given_name_types.csv)**: Modification operations in the immigration records — Given-name types (aggregates)  
Փոփոխության գործողությունները ներգաղթի գրառումներում — Անձնանվան տիպեր (ամփոփումներ)  
_CSV, 5 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `given_name_type` | string |  |  |
| `entries` | integer | Number of entries | Գրառումների թիվը |
| `percent` | number | Share, % | Բաժին, % |

**[`aoe_modification_types.zip`](aoe_modification_types.zip)**: Modification operations in the immigration records — Full tables and report  
Փոփոխության գործողությունները ներգաղթի գրառումներում — Ամբողջական աղյուսակներ և զեկույց  
_ZIP; CC BY 4.0; status: published_

### D14

**[`D14_gbnames_screening.csv`](D14_gbnames_screening.csv)**: Armenian names screened against GBNames (Great Britain)  
Հայոց անունների ստուգումը GBNames-ի (Մեծ Բրիտանիա) համեմատ  
_CSV, 1 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `id` | string | Record identifier | Գրառման նույնացուցիչ |
| `title` | string |  |  |
| `citation` | string |  |  |
| `url` | string |  |  |
| `licence` | string |  |  |
| `place_label` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `unit` | string |  |  |
| `period` | string |  |  |
| `notes` | string |  |  |
| `kind` | string |  |  |
| `persons` | integer |  |  |
| `armenian` | integer |  |  |
| `share` | integer |  |  |
| `categories` | string |  |  |
| `status` | string |  |  |
| `variants` | string |  |  |
| `sources` | string | Source citations | Աղբյուրների հղումներ |

### D16

**[`chronotope_names.csv`](chronotope_names.csv)**: Chronotope, 3026 BC – AD 2026 — Dated place-names  
Քրոնոտոպ, մ.թ.ա. 3026 – մ.թ. 2026 — Թվագրված տեղանուններ  
_CSV, 6437 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `place` | string | Place | Վայր |
| `title` | string |  |  |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `form` | string | Name form as attested | Անվան վկայված ձևը |
| `rom` | string | Romanization | Լատինատառ տառադարձություն |
| `lang` | string | Language of the form | Ձևի լեզուն |
| `start` | integer | Start year (negative = BC) | Սկզբի տարի (բացասական՝ մ.թ.ա.) |
| `end` | integer | End year (negative = BC) | Վերջի տարի (բացասական՝ մ.թ.ա.) |
| `prec` | string | Date basis, position and, for settlements before 1915, what each source says of the population | Թվագրման հիմքը, դիրքը և, մինչև 1915 թ. բնակավայրերի համար, յուրաքանչյուր աղբյուրի վկայությունը բնակչության մասին |
| `layer` | string |  |  |
| `src` | string |  |  |
| `uri` | string |  |  |
| `status` | string | State of the name today: continues; replaced; missing = in the source, not found in GeoNames, position approximate; check = GeoNames has only a similar name, or several; empty = not assessed | Անվան այսօրվա վիճակը. continues՝ շարունակվում է, replaced՝ փոխարինված է, missing՝ կա աղբյուրում, GeoNames-ում չի գտնվել, դիրքը մոտավոր է, check՝ միայն նման անուն կամ մի քանի համանուն, դատարկ՝ գնահատված չէ |

**[`chronotope.json`](chronotope.json)**: Chronotope, 3026 BC – AD 2026 — Chronotope records, compact JSON as used by the map  
Քրոնոտոպ, մ.թ.ա. 3026 – մ.թ. 2026 — Քրոնոտոպի գրառումներ՝ քարտեզի կոմպակտ JSON  
_JSON; CC BY 4.0; status: published_

**[`D16_chronotope_states.geojson`](D16_chronotope_states.geojson)**: Chronotope, 3026 BC – AD 2026 — States layer (polygons by period)  
Քրոնոտոպ, մ.թ.ա. 3026 – մ.թ. 2026 — Պետությունների շերտ (բազմանկյուններ՝ ըստ ժամանակաշրջանի)  
_GEOJSON, 1059 records / գրառում; CC BY 4.0; status: published_

**[`chronotope_excluded_non_armenian_forms.csv`](chronotope_excluded_non_armenian_forms.csv)**: Chronotope, 3026 BC – AD 2026 — Excluded: non-Armenian forms  
Քրոնոտոպ, մ.թ.ա. 3026 – մ.թ. 2026 — Դուրս թողնված. ոչ հայերեն ձևեր  
_CSV, 1773 records / գրառում; CC BY 4.0; status: excluded-records_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `place` | string | Place | Վայր |
| `title` | string |  |  |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `form` | string | Name form as attested | Անվան վկայված ձևը |
| `rom` | string | Romanization | Լատինատառ տառադարձություն |
| `lang` | string | Language of the form | Ձևի լեզուն |
| `start` | integer | Start year (negative = BC) | Սկզբի տարի (բացասական՝ մ.թ.ա.) |
| `end` | integer | End year (negative = BC) | Վերջի տարի (բացասական՝ մ.թ.ա.) |
| `prec` | string |  |  |
| `layer` | string |  |  |
| `src` | string |  |  |
| `uri` | string |  |  |
| `status` | string |  |  |

**[`chronotope_excluded_outside_armenia.csv`](chronotope_excluded_outside_armenia.csv)**: Chronotope, 3026 BC – AD 2026 — Excluded: outside historical Armenia  
Քրոնոտոպ, մ.թ.ա. 3026 – մ.թ. 2026 — Դուրս թողնված. պատմական Հայաստանից դուրս  
_CSV, 104 records / գրառում; CC BY 4.0; status: excluded-records_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `place` | string | Place | Վայր |
| `title` | string |  |  |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `form` | string | Name form as attested | Անվան վկայված ձևը |
| `rom` | string | Romanization | Լատինատառ տառադարձություն |
| `lang` | string | Language of the form | Ձևի լեզուն |
| `start` | integer | Start year (negative = BC) | Սկզբի տարի (բացասական՝ մ.թ.ա.) |
| `end` | integer | End year (negative = BC) | Վերջի տարի (բացասական՝ մ.թ.ա.) |
| `prec` | string |  |  |
| `layer` | string |  |  |
| `src` | string |  |  |
| `uri` | string |  |  |
| `status` | string |  |  |
| `excluded_because` | string |  |  |

**[`chronotope_excluded_not_placenames.csv`](chronotope_excluded_not_placenames.csv)**: Chronotope, 3026 BC – AD 2026 — Excluded: not place-names  
Քրոնոտոպ, մ.թ.ա. 3026 – մ.թ. 2026 — Դուրս թողնված. տեղանուն չեն  
_CSV, 23 records / գրառում; CC BY 4.0; status: excluded-records_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `place` | string | Place | Վայր |
| `title` | string |  |  |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `form` | string | Name form as attested | Անվան վկայված ձևը |
| `rom` | string | Romanization | Լատինատառ տառադարձություն |
| `lang` | string | Language of the form | Ձևի լեզուն |
| `start` | integer | Start year (negative = BC) | Սկզբի տարի (բացասական՝ մ.թ.ա.) |
| `end` | integer | End year (negative = BC) | Վերջի տարի (բացասական՝ մ.թ.ա.) |
| `prec` | string |  |  |
| `layer` | string |  |  |
| `src` | string |  |  |
| `uri` | string |  |  |
| `status` | string |  |  |
| `excluded_because` | string |  |  |

### D18

**[`aoe_whole_form_change.zip`](aoe_whole_form_change.zip)**: Whole-form replacement in the immigration records  
Ամբողջ ձևի փոխարինումը ներգաղթի գրառումներում  
_ZIP; CC BY 4.0; status: published_

### D20

**[`D20_wikidata_armenian_names.csv`](D20_wikidata_armenian_names.csv)**: Armenian names in Wikidata and English Wikipedia  
Հայոց անունները Վիքիտվյալներում և անգլերեն Վիքիպեդիայում  
_CSV, 5339 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `record_id` | string | Stable AOE record identifier | AOE գրառման կայուն նույնացուցիչ |
| `wikidata` | string | Wikidata QID | Վիքիտվյալների QID |
| `wikipedia_en` | string |  |  |
| `name_armenian` | string | Name in Armenian script | Անունը հայերեն գրով |
| `name_abroad` | string |  |  |
| `name_russian` | string |  |  |
| `sex` | string |  |  |
| `birth_year` | integer |  |  |
| `death_year` | integer |  |  |
| `birthplace` | string |  |  |
| `birth_lat` | number |  |  |
| `birth_lon` | number |  |  |
| `birth_country` | string |  |  |
| `birth_environment` | string |  |  |
| `deathplace` | string |  |  |
| `death_lat` | number |  |  |
| `death_lon` | number |  |  |
| `death_country` | string |  |  |
| `diaspora_status` | string |  |  |
| `citizenship` | string |  |  |
| `occupation` | string |  |  |
| `surname_armenian` | string |  |  |
| `surname_abroad` | string |  |  |
| `surname_basis` | string |  |  |
| `PREFIX` | string |  |  |
| `BASE` | string |  |  |
| `base_type` | string |  |  |
| `base_armenian` | string |  |  |
| `base_gloss` | string |  |  |
| `LIN` | string |  |  |
| `ending_class` | string |  |  |
| `spelling_features` | string |  |  |
| `base_operation` | string |  |  |
| `lin_operation` | string |  |  |
| `base_similarity` | number |  |  |
| `given_names` | string |  |  |
| `inclusion_route` | string |  |  |
| `wikipedia_categories` | string |  |  |
| `evidential_status` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |

### D21

**[`D21_stanislawow_registers_names.csv`](D21_stanislawow_registers_names.csv)**: Stanisławów registers, 1703–1834 — Person mentions in the registers (5,089 of the 5,164 attestations; the other 75 are the 1739 census, in D22 stratum S2)  
Ստանիսլավովի մատյաններ, 1703–1834 — Անձանց հիշատակումները մատյաններում (5164 վկայությունից 5089-ը. մնացած 75-ը 1739 թ. մարդահամարից են՝ D22, S2 շերտ)  
_CSV, 5089 records / գրառում; CC BY-SA 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `record_id` | string | Stable AOE record identifier | AOE գրառման կայուն նույնացուցիչ |
| `source_id` | string |  |  |
| `register` | string |  |  |
| `year` | integer | Year (normalized) | Տարի (միասնականացված) |
| `role` | string |  |  |
| `sex` | string |  |  |
| `diplomatic_form` | string |  |  |
| `restored_form` | string |  |  |
| `nominative_restoration` | string |  |  |
| `string` | string |  |  |
| `GIVEN` | string |  |  |
| `given_armenian` | string |  |  |
| `given_origin` | string |  |  |
| `given_alias` | string |  |  |
| `ECC` | string |  |  |
| `BASE` | string |  |  |
| `base_origin` | string |  |  |
| `base_armenian` | string |  |  |
| `suffix` | string |  |  |
| `suffix_segment` | string |  |  |
| `gender_marker` | string |  |  |
| `byname` | string |  |  |
| `byname_type` | string |  |  |
| `predicate` | string |  |  |
| `surname_inferred` | string |  |  |
| `origin_recorded` | string |  |  |
| `origin_place` | string |  |  |
| `origin_modern` | string |  |  |
| `armenian_script` | string |  |  |
| `alt_forms` | string |  |  |
| `office` | string |  |  |
| `lineage` | string |  |  |
| `operations` | string | Modification operations by segment (SEGMENT:operation | …) | Փոփոխության գործողություններ՝ ըստ բաղադրիչի |
| `evidential_status` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |

**[`D21_stanislawow_strings.csv`](D21_stanislawow_strings.csv)**: Stanisławów registers, 1703–1834 — Name strings (all 5,164 attestations, registers and 1739 census)  
Ստանիսլավովի մատյաններ, 1703–1834 — Անվանաշարեր (բոլոր 5164 վկայությունները՝ մատյաններ և 1739 թ. մարդահամար)  
_CSV, 2456 records / գրառում; CC BY-SA 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `string_id` | string |  |  |
| `place` | string | Place | Վայր |
| `string` | string |  |  |
| `variants` | string |  |  |
| `mentions` | integer |  |  |
| `sources` | string | Source citations | Աղբյուրների հղումներ |
| `first_year` | integer |  |  |
| `last_year` | integer |  |  |
| `roles` | string |  |  |
| `armenian_script` | string |  |  |
| `GIVEN` | string |  |  |
| `BASE` | string |  |  |
| `suffix` | string |  |  |
| `operations` | string | Modification operations by segment (SEGMENT:operation | …) | Փոփոխության գործողություններ՝ ըստ բաղադրիչի |
| `record_ids` | string |  |  |

**[`D21_kirorenki_armenian_polish_pairs.csv`](D21_kirorenki_armenian_polish_pairs.csv)**: Stanisławów registers, 1703–1834 — Armenian–Polish pairs in the marriage contracts  
Ստանիսլավովի մատյաններ, 1703–1834 — Հայերեն–լեհերեն զույգեր ամուսնական պայմանագրերում  
_CSV, 93 records / գրառում; CC BY-SA 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `armenian_form` | string |  |  |
| `armenian_suffix` | string |  |  |
| `polish_form` | string |  |  |
| `polish_suffix` | string |  |  |
| `contracts` | integer |  |  |
| `first_contract` | integer |  |  |
| `year_hint` | integer |  |  |
| `operation` | string | Modification operation (AOE typology) | Փոփոխության գործողություն (AOE տիպաբանություն) |
| `source` | string | Source citation | Աղբյուրի հղում |

### D22

**[`D22_galicia_podolia_names.csv`](D22_galicia_podolia_names.csv)**: Galicia and Podolia, 1564–1882 — Person records  
Գալիցիա և Պոդոլիա, 1564–1882 — Անձանց գրառումներ  
_CSV, 1731 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `record_id` | string | Stable AOE record identifier | AOE գրառման կայուն նույնացուցիչ |
| `stratum` | string |  |  |
| `place` | string | Place | Վայր |
| `place_modern` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `year` | integer | Year (normalized) | Տարի (միասնականացված) |
| `role` | string |  |  |
| `sex` | string |  |  |
| `diplomatic_form` | string |  |  |
| `GIVEN` | string |  |  |
| `given_origin` | string |  |  |
| `given_armenian` | string |  |  |
| `ECC` | string |  |  |
| `RANK_office` | string |  |  |
| `BASE` | string |  |  |
| `base_origin` | string |  |  |
| `base_armenian` | string |  |  |
| `suffix` | string |  |  |
| `suffix_segment` | string |  |  |
| `gender_marker` | string |  |  |
| `byname` | string |  |  |
| `byname_type` | string |  |  |
| `alt_forms` | string |  |  |
| `naming_template` | string |  |  |
| `operations` | string | Modification operations by segment (SEGMENT:operation | …) | Փոփոխության գործողություններ՝ ըստ բաղադրիչի |
| `rite` | string |  |  |
| `evidential_status` | string |  |  |
| `source_id` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `note` | string |  |  |

**[`D22_galicia_podolia_variants.csv`](D22_galicia_podolia_variants.csv)**: Galicia and Podolia, 1564–1882 — Variant pairs  
Գալիցիա և Պոդոլիա, 1564–1882 — Տարբերակների զույգեր  
_CSV, 72 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `form_a` | string |  |  |
| `form_b` | string |  |  |
| `operation` | string | Modification operation (AOE typology) | Փոփոխության գործողություն (AOE տիպաբանություն) |
| `source` | string | Source citation | Աղբյուրի հղում |

### D23

**[`D23_arathoon_thread.csv`](D23_arathoon_thread.csv)**: The Arathoon thread  
Արաթունի թելը  
_CSV, 11 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `node_id` | string |  |  |
| `order` | integer |  |  |
| `place` | string | Place | Վայր |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `coord_precision` | string | Precision of the coordinates | Կոորդինատների ճշտությունը |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `person_or_record` | string |  |  |
| `recorded_form` | string |  |  |
| `armenian_form` | string |  |  |
| `segment_reading` | string |  |  |
| `operation` | string | Modification operation (AOE typology) | Փոփոխության գործողություն (AOE տիպաբանություն) |
| `agent` | string |  |  |
| `evidential_status` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `source_url` | string |  |  |

### D24

**[`D24_artsakh_monuments.csv`](D24_artsakh_monuments.csv)**: Monuments of Artsakh: official list and Center list  
Արցախի հուշարձաններ. պետական ցուցակ և Կենտրոնի ցուցակ  
_CSV, 3004 records / գրառում; CC BY-SA 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `monument_id` | string | Monument identifier (source list number) | Հուշարձանի նույնացուցիչ (աղբյուրի ցուցակի համար) |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `settlement` | string |  |  |
| `district` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `location_precision` | string | Precision of the coordinates | Կոորդինատների ճշտությունը |
| `type` | string |  |  |
| `photos` | integer |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |

**[`D24_artsakh_monuments_other_cultures.csv`](D24_artsakh_monuments_other_cultures.csv)**: Monuments of Artsakh: official list and Center list — Monuments of other cultures (kept apart)  
Արցախի հուշարձաններ. պետական ցուցակ և Կենտրոնի ցուցակ — Այլ մշակույթների հուշարձաններ (առանձին)  
_CSV, 10 records / գրառում; CC BY-SA 4.0; status: excluded-records_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `monument_id` | string | Monument identifier (source list number) | Հուշարձանի նույնացուցիչ (աղբյուրի ցուցակի համար) |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `settlement` | string |  |  |
| `district` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `location_precision` | string | Precision of the coordinates | Կոորդինատների ճշտությունը |
| `photos` | integer |  |  |
| `note` | string |  |  |

### D25

**[`D25_vishaps.csv`](D25_vishaps.csv)**: Vishaps (dragon stones) of the Republic of Armenia  
Հայաստանի Հանրապետության վիշապաքարեր  
_CSV, 49 records / գրառում; CC BY-SA 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `monument_id` | string | Monument identifier (source list number) | Հուշարձանի նույնացուցիչ (աղբյուրի ցուցակի համար) |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `settlement` | string |  |  |
| `region` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `location_precision` | string | Precision of the coordinates | Կոորդինատների ճշտությունը |
| `type` | string |  |  |
| `photos` | integer |  |  |
| `photo_files` | string |  |  |
| `wikidata` | string | Wikidata QID | Վիքիտվյալների QID |
| `note` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |

### D26

**[`D26_armenian_monuments_abroad.csv`](D26_armenian_monuments_abroad.csv)**: Armenian monuments abroad (Wikidata)  
Հայկական հուշարձաններ սահմաններից դուրս (Վիքիտվյալներ)  
_CSV, 52 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `region` | string |  |  |
| `wikidata` | string | Wikidata QID | Վիքիտվյալների QID |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `name_en` | string | Name in English | Անվանումը անգլերեն |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `city` | string | City | Քաղաք |
| `country` | string | Country | Երկիր |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `type` | string |  |  |
| `status` | string |  |  |
| `note` | string |  |  |
| `photos` | integer |  |  |
| `photo_files` | string |  |  |
| `wikipedia_en` | string |  |  |
| `wikipedia_hy` | string |  |  |

**[`D26_adopted_or_shared_buildings.csv`](D26_adopted_or_shared_buildings.csv)**: Armenian monuments abroad (Wikidata) — Adopted or shared buildings (kept apart)  
Հայկական հուշարձաններ սահմաններից դուրս (Վիքիտվյալներ) — Յուրացված կամ համատեղ շենքեր (առանձին)  
_CSV, 11 records / գրառում; CC BY 4.0; status: excluded-records_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `wikidata` | string | Wikidata QID | Վիքիտվյալների QID |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `name_en` | string | Name in English | Անվանումը անգլերեն |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `city` | string | City | Քաղաք |
| `country` | string | Country | Երկիր |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `type` | string |  |  |
| `status` | string |  |  |
| `reason` | string |  |  |
| `wikipedia_en` | string |  |  |

**[`D26_reserve.csv`](D26_reserve.csv)**: Armenian monuments abroad (Wikidata) — Reserve list (not on the map)  
Հայկական հուշարձաններ սահմաններից դուրս (Վիքիտվյալներ) — Պահուստային ցուցակ (քարտեզում չէ)  
_CSV, 313 records / գրառում; CC BY 4.0; status: working_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `wikidata` | string | Wikidata QID | Վիքիտվյալների QID |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `name_en` | string | Name in English | Անվանումը անգլերեն |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `city` | string | City | Քաղաք |
| `country` | string | Country | Երկիր |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `type` | string |  |  |
| `status` | string |  |  |
| `note` | string |  |  |
| `photos` | integer |  |  |
| `photo_files` | string |  |  |
| `wikipedia_en` | string |  |  |
| `wikipedia_hy` | string |  |  |

**[`D26_review.csv`](D26_review.csv)**: Armenian monuments abroad (Wikidata) — Under review (not on the map)  
Հայկական հուշարձաններ սահմաններից դուրս (Վիքիտվյալներ) — Ստուգման փուլում (քարտեզում չէ)  
_CSV, 12 records / գրառում; CC BY 4.0; status: working_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `wikidata` | string | Wikidata QID | Վիքիտվյալների QID |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `name_en` | string | Name in English | Անվանումը անգլերեն |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `city` | string | City | Քաղաք |
| `country` | string | Country | Երկիր |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `type` | string |  |  |
| `status` | string |  |  |
| `reason` | string |  |  |
| `wikipedia_en` | string |  |  |

### D27

**[`D27_armenian_monuments_of_the_world.csv`](D27_armenian_monuments_of_the_world.csv)**: Armenian Monuments of the World, 4 vols (Yerevan, 2011–2013)  
Armenian Monuments of the World, 4 հատոր (Երևան, 2011–2013)  
_CSV, 559 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `id` | string | Record identifier | Գրառման նույնացուցիչ |
| `volume` | integer |  |  |
| `page` | integer |  |  |
| `year_of_volume` | integer |  |  |
| `country_in_book` | string |  |  |
| `place` | string | Place | Վայր |
| `city` | string | City | Քաղաք |
| `city_hy` | string |  |  |
| `title_en` | string |  |  |
| `site` | string |  |  |
| `material` | string |  |  |
| `authors` | string |  |  |
| `initiative` | string |  |  |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `note` | string |  |  |
| `latitude` | number |  |  |
| `longitude` | number |  |  |
| `position` | string |  |  |
| `city_wikidata` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `source_url` | string |  |  |
| `photo_commons` | string |  |  |
| `photo_author` | string |  |  |
| `photo_licence` | string |  |  |

### D28

**[`D28_armenian_coinage.csv`](D28_armenian_coinage.csv)**: Coins of Armenia, 3rd c. BC – today  
Հայաստանի դրամներ, մ.թ.ա. 3-րդ դ. – մեր օրեր  
_CSV, 187 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `id` | string | Record identifier | Գրառման նույնացուցիչ |
| `period` | string |  |  |
| `group` | string |  |  |
| `group_label` | string |  |  |
| `issuer` | string |  |  |
| `issuer_hy` | string |  |  |
| `reign` | string |  |  |
| `mint` | string |  |  |
| `mint_hy` | string |  |  |
| `latitude` | number |  |  |
| `longitude` | number |  |  |
| `position` | string |  |  |
| `start` | integer | Start year (negative = BC) | Սկզբի տարի (բացասական՝ մ.թ.ա.) |
| `end` | integer | End year (negative = BC) | Վերջի տարի (բացասական՝ մ.թ.ա.) |
| `metal` | string |  |  |
| `denomination` | string |  |  |
| `obverse` | string |  |  |
| `reverse` | string |  |  |
| `reference` | string |  |  |
| `record` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `note` | string |  |  |
| `photo_commons` | string |  |  |
| `photo_author` | string |  |  |
| `photo_licence` | string |  |  |

### D29

**[`D29_eponyms_theonyms.csv`](D29_eponyms_theonyms.csv)**: Eponyms and theonyms  
Էպոնիմներ և դիցանուններ  
_CSV, 19 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `id` | string | Record identifier | Գրառման նույնացուցիչ |
| `type` | string |  |  |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `name_translit` | string |  |  |
| `tradition` | string |  |  |
| `ethnonyms` | string |  |  |
| `place_names` | string |  |  |
| `star_name` | string |  |  |
| `etymology_and_rival_readings` | string |  |  |
| `status_of_etymology` | string |  |  |
| `given_name_D20` | string |  |  |
| `primary_source` | string | Primary source with book and chapter | Առաջնային աղբյուր՝ գրքով և գլխով |
| `sources` | string | Source citations | Աղբյուրների հղումներ |

### D30

**[`D30_lost_monuments.csv`](D30_lost_monuments.csv)**: Lost monuments  
Կորսված հուշարձաններ  
_CSV, 2 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `id` | string | Record identifier | Գրառման նույնացուցիչ |
| `name_hy` | string | Name in Armenian | Անվանումը հայերեն |
| `name_en` | string | Name in English | Անվանումը անգլերեն |
| `place_hy` | string |  |  |
| `place_en` | string |  |  |
| `type` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `coordinates_source` | string |  |  |
| `wikidata` | string | Wikidata QID | Վիքիտվյալների QID |
| `aoe_record` | string |  |  |
| `built_from` | integer |  |  |
| `built_to` | integer |  |  |
| `built_hy` | string |  |  |
| `built_en` | string |  |  |
| `built_note_en` | string |  |  |
| `lost_from` | integer |  |  |
| `lost_to` | integer |  |  |
| `lost_hy` | string |  |  |
| `lost_en` | string |  |  |
| `status` | string |  |  |
| `history_en` | string |  |  |
| `history_hy` | string |  |  |
| `sources` | string | Source citations | Աղբյուրների հղումներ |
| `photos` | string |  |  |

### D31

**[`D31_ciae_records.csv`](D31_ciae_records.csv)**: Inscriptions of the Divan (CIAE, Calfa)  
Դիվանի արձանագրությունները (CIAE, Calfa)  
_CSV, 7592 records / գրառում; CC BY-SA 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `record_id` | string | Stable AOE record identifier | AOE գրառման կայուն նույնացուցիչ |
| `divan_volume` | string |  |  |
| `divan_page` | string |  |  |
| `divan_number` | string |  |  |
| `heading` | string |  |  |
| `reference` | string |  |  |
| `description` | string |  |  |
| `transcription` | string |  |  |
| `note` | string |  |  |
| `lines` | string |  |  |
| `text_status` | string |  |  |
| `corrected_fields` | string |  |  |
| `review_status` | string |  |  |
| `bracket_check` | string |  |  |
| `ciae_permalink` | string |  |  |
| `citation_en` | string |  |  |
| `citation_hy` | string |  |  |

### contact chains

**[`contact/contact_clusters.csv`](contact/contact_clusters.csv)**: Contact chains (Galicia, Transylvania, Kamianets)  
Շփման շղթաներ (Գալիցիա, Տրանսիլվանիա, Կամենեց)  
_CSV, 11 records / գրառում; CC BY 4.0; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `id` | string | Record identifier | Գրառման նույնացուցիչ |
| `meaning` | string |  |  |
| `armenian_or_source_form` | string |  |  |
| `source_lang` | string |  |  |
| `contact_forms` | string |  |  |
| `contact_languages` | string |  |  |
| `eastern_armenian_forms` | string |  |  |
| `lineage_status` | string |  |  |
| `process` | string |  |  |
| `link_to_galician_strata` | string |  |  |

**[`contact/contact_given_names.csv`](contact/contact_given_names.csv)**: Contact chains (Galicia, Transylvania, Kamianets)  
Շփման շղթաներ (Գալիցիա, Տրանսիլվանիա, Կամենեց)  
_CSV, 25 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `armenian` | string |  |  |
| `stanislawow_18c (Kopczyńska-Kłos 2014)` | string |  |  |
| `mechanism_galicia` | string |  |  |
| `transylvania_1898 (Szongott)` | string |  |  |
| `mechanism_transylvania` | string |  |  |
| `comparison` | string |  |  |

**[`contact/contact_route_places.csv`](contact/contact_route_places.csv)**: Contact chains (Galicia, Transylvania, Kamianets)  
Շփման շղթաներ (Գալիցիա, Տրանսիլվանիա, Կամենեց)  
_CSV, 31 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `name` | string |  |  |
| `modern_name` | string |  |  |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `role` | string |  |  |
| `evidence` | string |  |  |
| `precision` | string |  |  |

**[`contact/contact_map_points.csv`](contact/contact_map_points.csv)**: Language-contact map: names with a place  
Լեզվական շփումների քարտեզ. վայր ունեցող անուններ  
_CSV, 1,000 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `point_id` | string |  |  |
| `contact_language` | string |  |  |
| `source_language` | string |  |  |
| `name` | string |  |  |
| `armenian_form` | string |  |  |
| `direction` | string |  |  |
| `contact_evidence` | string |  |  |
| `meaning_or_etymology` | string |  |  |
| `place` | string | Place | Վայր |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `coord_precision` | string | Precision of the coordinates | Կոորդինատների ճշտությունը |
| `coord_source` | string |  |  |
| `basis_of_place` | string |  |  |
| `first_year` | string |  |  |
| `last_year` | string |  |  |
| `mentions` | integer |  |  |
| `certainty` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `record_id` | string | Stable AOE record identifier | AOE գրառման կայուն նույնացուցիչ |

**[`contact/contact_map_threads.csv`](contact/contact_map_threads.csv)**: Language-contact map: name threads  
Լեզվական շփումների քարտեզ. անվան թելեր  
_CSV, 95 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `thread_id` | string |  |  |
| `thread_title` | string |  |  |
| `thread_kind` | string |  |  |
| `node_id` | string |  |  |
| `order` | integer |  |  |
| `place` | string | Place | Վայր |
| `lat` | number | Latitude, WGS84 decimal degrees | Լայնություն, WGS84, տասնորդական աստիճաններ |
| `lon` | number | Longitude, WGS84 decimal degrees | Երկայնություն, WGS84, տասնորդական աստիճաններ |
| `coord_precision` | string | Precision of the coordinates | Կոորդինատների ճշտությունը |
| `date` | string | Date as given by the source | Թվականը՝ ըստ աղբյուրի |
| `recorded_form` | string |  |  |
| `armenian_form` | string |  |  |
| `segment_reading` | string |  |  |
| `operation` | string | Modification operation (AOE typology) | Փոփոխության գործողություն (AOE տիպաբանություն) |
| `agent` | string |  |  |
| `evidential_status` | string |  |  |
| `linked_from` | string |  |  |
| `link_status` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `record_ids` | string |  |  |

**[`contact/contact_map_unmapped.csv`](contact/contact_map_unmapped.csv)**: Language-contact map: names without a place, with the reason  
Լեզվական շփումների քարտեզ. վայր չունեցող անուններ՝ պատճառով  
_CSV, 354 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `unmapped_id` | string |  |  |
| `contact_language` | string |  |  |
| `name` | string |  |  |
| `armenian_form` | string |  |  |
| `reason` | string |  |  |
| `source` | string | Source citation | Աղբյուրի հղում |
| `record_id` | string | Stable AOE record identifier | AOE գրառման կայուն նույնացուցիչ |

**[`contact/kamianets_equivalences.csv`](contact/kamianets_equivalences.csv)**: Contact chains (Galicia, Transylvania, Kamianets)  
Շփման շղթաներ (Գալիցիա, Տրանսիլվանիա, Կամենեց)  
_CSV, 72 records / գրառում; to be confirmed; status: published_

| column | type | meaning | նշանակություն |
|---|---|---|---|
| `form_a` | string |  |  |
| `see_also` | string |  |  |
| `operation` | string | Modification operation (AOE typology) | Փոփոխության գործողություն (AOE տիպաբանություն) |
| `source` | string | Source citation | Աղբյուրի հղում |


### D41

**[`D41_szongott_surnames.csv`](D41_szongott_surnames.csv)**: Armenian surnames and given names of Hungary, after Szongott 1898: Surnames, one row per headword  
Հունգարիայի հայերի ազգանուններն ու անձնանունները՝ ըստ Սոնգոտի (1898)՝ Ազգանուններ՝ մեկ տող յուրաքանչյուր գլխաբառի համար  
_CSV, 1183 records / գրառում; CC BY 4.0; status: published_

| column | type |
|---|---|
| `record_id` | string |
| `headword` | string |
| `printed_page` | string |
| `pdf_page` | string |
| `armenian_script_printed` | string |
| `etymology_szongott` | string |
| `armenian_original` | string |
| `armenian_relation` | string |
| `source_language_part3` | string |
| `status_1897_part3` | string |
| `part3_classes` | string |
| `family_set` | string |
| `eastern_parallel` | string |
| `cross_references` | string |
| `notes` | string |
| `part3_check` | string |
| `citation` | string |

**[`D41_szongott_attestations.csv`](D41_szongott_attestations.csv)**: Armenian surnames and given names of Hungary, after Szongott 1898: Name strings from the registers and newspapers, as Szongott cites them  
Հունգարիայի հայերի ազգանուններն ու անձնանունները՝ ըստ Սոնգոտի (1898)՝ Անվանական կապակցություններ մատյաններից և թերթերից՝ ըստ Սոնգոտի մեջբերումների  
_CSV, 1884 records / գրառում; CC BY 4.0; status: published_

| column | type |
|---|---|
| `att_id` | string |
| `record_id` | string |
| `headword` | string |
| `string_as_printed` | string |
| `szongott_gloss` | string |
| `source_as_cited` | string |
| `source_type` | string |
| `town` | string |
| `volume` | string |
| `page` | string |
| `item_or_no` | string |
| `year` | string |
| `date` | string |
| `given_name` | string |
| `patronymic` | string |
| `surname_or_byname` | string |
| `honorific_or_formula` | string |
| `pdf_page` | string |
| `printed_page` | string |
| `display_wording` | string |

**[`D41_szongott_family_sets.csv`](D41_szongott_family_sets.csv)**: Armenian surnames and given names of Hungary, after Szongott 1898: Family sets: surnames that Szongott ties to one family  
Հունգարիայի հայերի ազգանուններն ու անձնանունները՝ ըստ Սոնգոտի (1898)՝ Ընտանեկան խմբեր՝ ազգանուններ, որոնք Սոնգոտը կապում է մեկ ընտանիքի  
_CSV, 217 records / գրառում; CC BY 4.0; status: published_

| column | type |
|---|---|
| `set_id` | string |
| `meaning` | string |
| `members` | string |
| `evidence` | string |
| `process` | string |
| `link_to_file_08` | string |
| `notes` | string |

**[`D41_szongott_places.csv`](D41_szongott_places.csv)**: Armenian surnames and given names of Hungary, after Szongott 1898: Places named in the entries  
Հունգարիայի հայերի ազգանուններն ու անձնանունները՝ ըստ Սոնգոտի (1898)՝ Հոդվածներում հիշատակված վայրեր  
_CSV, 96 records / գրառում; CC BY 4.0; status: published_

| column | type |
|---|---|
| `form_in_source` | string |
| `place_today` | string |
| `county_or_region` | string |
| `D33_or_other_link` | string |
| `role_in_entries` | string |
| `other_forms` | string |

**[`D41_szongott_given_names.csv`](D41_szongott_given_names.csv)**: Armenian surnames and given names of Hungary, after Szongott 1898: Given names, Part II of the book  
Հունգարիայի հայերի ազգանուններն ու անձնանունները՝ ըստ Սոնգոտի (1898)՝ Անձնանուններ՝ գրքի II մասը  
_CSV, 308 records / գրառում; CC BY 4.0; status: published_

| column | type |
|---|---|
| `gn_id` | string |
| `headword` | string |
| `equivalents` | string |
| `sex` | string |
| `armenian_form` | string |
| `etymology_szongott` | string |
| `source_language_szongott` | string |
| `printed_page` | string |
| `pdf_page` | string |
| `same_as_surname` | string |
| `notes` | string |
| `check` | string |

**[`D41_szongott_name_changes.csv`](D41_szongott_name_changes.csv)**: Armenian surnames and given names of Hungary, after Szongott 1898: Official name changes of Armenian families, 1800–1893 (Századunk névváltoztatásai, 1895)  
Հունգարիայի հայերի ազգանուններն ու անձնանունները՝ ըստ Սոնգոտի (1898)՝ Հայ ընտանիքների պաշտոնական անվանափոխությունները, 1800–1893 (Századunk névváltoztatásai, 1895)  
_CSV, 20 records / գրառում; CC BY 4.0; status: published_

| column | type |
|---|---|
| `nc_id` | string |
| `new_name` | string |
| `old_name` | string |
| `given_name` | string |
| `family_members` | string |
| `occupation` | string |
| `residence_printed` | string |
| `residence_today` | string |
| `country` | string |
| `lat` | string |
| `lon` | string |
| `geonames_id` | string |
| `authority` | string |
| `decree_no` | string |
| `year` | string |
| `register_page` | string |
| `register_pdf_page` | string |
| `szongott_old_record` | string |
| `szongott_new_record` | string |
| `armenian_confidence` | string |
| `relation` | string |
| `evidence` | string |
| `notes` | string |
| `check` | string |
| `citation` | string |

**[`D41_szongott_migration.csv`](D41_szongott_migration.csv)**: Armenian surnames and given names of Hungary, after Szongott 1898: Origins and moves of families, for mapping  
Հունգարիայի հայերի ազգանուններն ու անձնանունները՝ ըստ Սոնգոտի (1898)՝ Ընտանիքների ծագումն ու տեղափոխությունները՝ քարտեզագրման համար  
_CSV, 85 records / գրառում; CC BY 4.0; status: published_

| column | type |
|---|---|
| `mig_id` | string |
| `szongott_record` | string |
| `headword` | string |
| `family_set` | string |
| `from_place` | string |
| `from_today` | string |
| `from_country` | string |
| `from_lat` | string |
| `from_lon` | string |
| `from_geonames` | string |
| `from_level` | string |
| `to_place` | string |
| `to_today` | string |
| `to_country` | string |
| `to_lat` | string |
| `to_lon` | string |
| `to_geonames` | string |
| `to_level` | string |
| `period` | string |
| `movement_type` | string |
| `evidence` | string |
| `source` | string |
| `check` | string |

### D46

**[`D46_nor_census.csv`](D46_nor_census.csv)**: Names with Նոր, ‘new’: settlements and monuments: Census of names, with the older name, date, history and source  
Նոր-ով անուններ. բնակավայրեր և հուշարձաններ՝ Անունների ցանկ՝ հին անունով, թվականով, պատմությամբ և աղբյուրով  
_CSV, 263 records / գրառում; CC BY-SA 4.0; status: published; notes: [`D46_README.md`](D46_README.md)_

| column | type |
|---|---|
| `census_id` | string |
| `kind` | string |
| `kind_hy` | string |
| `name_hy` | string |
| `type` | string |
| `type_hy` | string |
| `name_class` | string |
| `name_class_hy` | string |
| `older_name_hy` | string |
| `older_name` | string |
| `older_lat` | string |
| `older_lon` | string |
| `distance_km` | string |
| `evidence` | string |
| `evidence_hy` | string |
| `how_named` | string |
| `how_named_hy` | string |
| `year_or_period` | string |
| `year_source` | string |
| `earlier_name_hy` | string |
| `history` | string |
| `history_hy` | string |
| `history_source` | string |
| `name_status` | string |
| `name_status_hy` | string |
| `other_name` | string |
| `country_in_source` | string |
| `place_note` | string |
| `lat` | string |
| `lon` | string |
| `register_id` | string |
| `operations` | string |
| `transfer_id` | string |
| `record_sources` | string |
| `name_variants` | string |
| `check` | string |

**[`D46_name_transfer.csv`](D46_name_transfer.csv)**: Names with Նոր, ‘new’: settlements and monuments: Transfers of names, coded by route, agent and role  
Նոր-ով անուններ. բնակավայրեր և հուշարձաններ՝ Անունների փոխանցումներ՝ կոդավորված ըստ ուղու, կատարողի և դերի  
_CSV, 60 records / գրառում; CC BY-SA 4.0; status: published; notes: [`D46_README.md`](D46_README.md)_

| column | type |
|---|---|
| `transfer_id` | string |
| `evidence_group` | string |
| `new_name` | string |
| `new_name_hy` | string |
| `older_name` | string |
| `older_name_hy` | string |
| `new_place` | string |
| `lat` | string |
| `lon` | string |
| `older_lat` | string |
| `older_lon` | string |
| `distance_km` | string |
| `year` | string |
| `year_basis` | string |
| `new_entity` | string |
| `route` | string |
| `route_hy` | string |
| `people_moved_from_older_place` | string |
| `agent` | string |
| `role_home` | string |
| `role_ownership` | string |
| `role_continuity` | string |
| `operations` | string |
| `older_entity_after` | string |
| `later_change` | string |
| `evidential_status` | string |
| `source` | string |
| `check` | string |

---
Contact / Կապ: gayanehovhannisyan65@gmail.com · ORCID 0000-0002-3480-3755
