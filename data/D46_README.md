# D46 · Names with Նոր, ‘new’: settlements and monuments · Նոր-ով անուններ. բնակավայրեր և հուշարձաններ

Version of 27 December 2026. Compiled by Gayane R. Hovhannisyan for the Armenian Onomastic Ecology.
2026 թ. դեկտեմբերի 27-ի տարբերակ։ Կազմող՝ Գայանե Ռ. Հովհաննիսյան, «Հայոց անվանաբանական էկոլոգիա»։

- `D46_nor_census.csv`: 263 names, 196 settlements and 67 monuments.
- `D46_name_transfer.csv`: 60 transfers coded by route, agent and role, with controls and two non-Armenian comparisons.

| Class | Settlements | Monuments |
|---|---|---|
| transfer | 67 | 4 |
| transfer? | 29 | 0 |
| descriptive | 86 | 12 |
| uncertain | 14 | 6 |
| named after a settlement with Նոր | 0 | 45 |

## Rules · Կանոններ

- A name is a transfer when Նոր is added to a base that is itself the name of another place. · Անունը փոխանցված է, երբ Նոր-ը դրվում է այնպիսի հիմքի վրա, որն ինքն այլ վայրի անուն է։
- A monument is included when Նոր is part of its own name, not merely of its address. · Հուշարձանը ներառվում է, եթե Նոր-ն իր անվան մեջ է, ոչ միայն հասցեում։
- Field names, springs and farms were left out. · Հանդերի, աղբյուրների և տնտեսությունների անունները չեն ներառվել։

## Gazetteers and historical evidence · Տեղանվանական շտեմարաններ և պատմական վկայություն

- GeoNames chiefly records the names in use today, and Wikidata only what has been entered there. They help to locate a place; they do not decide whether it existed. · GeoNames-ը հիմնականում գրանցում է այսօր գործածվող անունները, իսկ Wikidata-ն՝ միայն այն, ինչ մուտքագրվել է։ Դրանք օգնում են տեղորոշել վայրը, բայց չեն որոշում՝ այն գոյություն ունեցե՞լ է, թե՞ ոչ։
- The existence of a place is established by documents, records and archaeological finds. A name attested there is kept even when no gazetteer has it. · Վայրի գոյությունը հաստատում են փաստաթղթերը, գրանցումները և հնագիտական գտածոները։ Դրանցով վկայված անունը պահպանվում է, եթե նույնիսկ ոչ մի շտեմարանում չկա։

## Sources of the histories · Պատմական տեղեկությունների աղբյուրները

Each statement is cited to volume and page. · Յուրաքանչյուր տեղեկություն հղվում է հատորով և էջով։

- Հակոբյան Թ. Խ., Մելիք-Բախշյան Ստ. Տ., Բարսեղյան Հ. Խ., Հայաստանի և հարակից շրջանների տեղանունների բառարան, Երևան, ԵՊՀ հրատ., հ. 1 (1986), հ. 2 (1988), հ. 3 (1991), հ. 4 (1998), հ. 5 (2001). In the files: Hakobyan, Melik-Bakhshyan and Barseghyan.
- Kiesling, B. 1999. Rediscovering Armenia: An Archaeological/Touristic Gazetteer and Map Set for the Historical Monuments of Armenia. Yerevan. Pages are those of the PDF.
- Korkmaz, A. 2020. At ‘Home’ Away from ‘Home’. Journal of Migration History 6(1): 129–150.
- Sanamyan, E. 2016. The Logic of Occupation in the Nagorno-Karabakh War. MA thesis, Virginia Tech.
- Other works are cited in full in the row. · Մյուս աշխատանքները լրիվ հղված են տողում։

Where two sources differ, both are given. · Երբ երկու աղբյուր տարբերվում են, նշվում են երկուսն էլ։

## Limits · Սահմանափակումներ

- 79 of the 263 names have a history; the others are recorded as names only. · 263 անունից 79-ն ունի պատմական տեղեկություն, մյուսները գրանցված են միայն որպես անուն։
- Two rows still rest on Wikipedia and are marked so in `check`: Nor Khulgumo (D46N-039) and the monument Nor Sebastia (D46N-244). · Երկու տող դեռ հենվում է Վիքիպեդիայի վրա և նշված է `check` սյունակում՝ Նոր Խուլգումո (D46N-039) և «Նոր Սեբաստիա» հուշարձանը (D46N-244)։
- The names themselves were partly collected from the Armenian Wikipedia, GeoNames and Wikidata: see `record_sources`. · Անունների մի մասը հավաքվել է հայերեն Վիքիպեդիայից, GeoNames-ից և Wikidata-ից. տե՛ս `record_sources`։
- The dictionary was read for the entries under Նոր (vol. 4, pp. 14–34; vol. 5, pp. 776–779) and for the older names in the list. Its other names of the same kind in Western Armenia are not all in the census. · Բառարանից կարդացվել են Նոր-ով սկսվող գլխաբառերը (հ. 4, էջ 14–34, հ. 5, էջ 776–779) և ցանկի հին անունները։ Արևմտյան Հայաստանի նույնատիպ մյուս անունները դեռ լրիվ ներառված չեն։
- The register numbers of the Noragyugh caves were matched to GeoNames by their serial number. · Նորագյուղի քարայր-կացարանների համարները GeoNames-ին համադրվել են ըստ հերթական թվի։

## Columns · Սյունակներ

| Column | English | Հայերեն |
|---|---|---|
| `census_id` | Record number | Գրառման համար |
| `kind` | settlement or monument | բնակավայր կամ հուշարձան |
| `name_hy` | Name in Armenian, as in the source | Հայերեն անունը՝ ըստ աղբյուրի |
| `type` | Type of place or monument | Վայրի կամ հուշարձանի տեսակը |
| `name_class` | transfer; transfer? (to check); descriptive; uncertain; named after a settlement with Նոր | փոխանցված; հնարավոր փոխանցում; նկարագրական; անորոշ; Նոր-ով բնակավայրի անունով |
| `older_name_hy` | The older name that Նոր repeats | Նոր-ով կրկնված հին անունը |
| `older_name` | The same in Latin letters, with today’s name | Նույնը՝ լատինատառ, այժմյան անվամբ |
| `older_lat` | Older place, latitude; empty when it is not certain which place is meant | Հին վայրի լայնությունը. դատարկ է, եթե վայրը հստակ չէ |
| `older_lon` | Older place, longitude | Հին վայրի երկայնությունը |
| `distance_km` | Straight-line distance between the two places | Երկու վայրերի ուղիղ հեռավորությունը |
| `evidence` | Transfers only. A: a source states the older place; B: a source gives the date or earlier name, the older place is read from the name; C: only the form of the name | Միայն փոխանցումներ. A՝ հին վայրը նշված է աղբյուրում, B՝ աղբյուրը տալիս է թվականը կամ նախկին անունը, C՝ միայն անվան ձևը |
| `how_named` | founded under this name; existing place renamed; empty when not known | հիմնադրվել է այս անունով, վերանվանվել է, դատարկ՝ անհայտ |
| `year_or_period` | Year of the name or, failing that, of the monument | Անվան կամ, եթե չկա, հուշարձանի թվականը |
| `year_source` | Source of the year | Թվականի աղբյուրը |
| `earlier_name_hy` | What the place was called before | Վայրի նախկին անունը |
| `history` | What the source says, summarised | Աղբյուրի ամփոփ տեղեկությունը |
| `history_source` | Source of the history | Պատմության աղբյուրը |
| `name_status` | Whether the name is in use | Անվան գործածությունը |
| `other_name` | Another name of the place | Վայրի մեկ այլ անունը |
| `country_in_source` | Country label of GeoNames or Wikidata | Երկիրը՝ ըստ GeoNames-ի կամ Wikidata-ի |
| `place_note` | Region or district | Շրջանը կամ թաղամասը |
| `lat` | Latitude | Լայնություն |
| `lon` | Longitude | Երկայնություն |
| `register_id` | Number in the state register of monuments of Armenia, from Wikidata | ՀՀ հուշարձանների պետական ցուցակի համարը՝ Wikidata-ից |
| `operations` | AOE coding: SEGMENT:operation:function kept (1) | AOE կոդավորումը |
| `transfer_id` | Record in D46_name_transfer.csv | Գրառումը D46_name_transfer.csv-ում |
| `record_sources` | Where the name was found | Որտեղ է գտնվել անունը |
| `name_variants` | Other spellings in the sources | Այլ գրություններ |
| `check` | What remains to be checked | Ինչ է մնում ստուգել |

Columns ending in `_hy` give the Armenian text of the column before them. · `_hy` վերջավորությամբ սյունակները նախորդ սյունակի հայերեն տեքստն են։

## Description in CIDOC CRM 7.1.3 · Նկարագրությունը CIDOC CRM 7.1.3-ով

| Columns | Class and path |
|---|---|
| row, settlement | E53 Place |
| row, monument | E22 Human-Made Object |
| `census_id`, `register_id`, `transfer_id` | P1 is identified by > E42 Identifier |
| `name_hy`, `other_name`, `earlier_name_hy`, `name_variants` | P1 is identified by > E33_E41 Linguistic Appellation |
| `type`, `name_class`, `evidence`, `name_status` | P2 has type > E55 Type |
| `how_named`, `year_or_period` | E13 Attribute Assignment > P140 assigned attribute to > E53 Place; > P141 assigned > E33_E41 Linguistic Appellation; > P4 has time-span > E52 Time-Span |
| `older_name_hy`, `older_name` | E13 Attribute Assignment > P17 was motivated by > E53 Place (the older place) > P1 is identified by > E33_E41 Linguistic Appellation |
| `lat`, `lon`; `older_lat`, `older_lon` | P168 place is defined by > E94 Space Primitive; for a monument, P55 has current location > E53 Place |
| `country_in_source`, `place_note` | P89 falls within > E53 Place |
| `history` | E13 Attribute Assignment > P3 has note |
| `history_source`, `year_source`, `record_sources` | E31 Document > P70 documents > E53 Place, E13 Attribute Assignment |

## Licence · Արտոնագիր

Coding and compilation: CC BY-SA 4.0. Names and coordinates: GeoNames (CC BY 4.0), Wikidata (CC0), Armenian Wikipedia (CC BY-SA 4.0). Histories: facts summarised from the works cited; no text is reproduced.
