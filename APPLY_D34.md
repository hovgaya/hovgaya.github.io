# D34 Historical maps on the Chronotope: how to apply

Order on your computer: D32 (if not yet in your copy) → D33 (Romania) → D34 (this package) → catalogue → commit and push.

1. Copy `data/D34_historical_maps.csv` and `data/chronotope_maps.js` into `hovgaya.github.io\data\`.
2. Copy the folder `tools\maps\` into `hovgaya.github.io\tools\` (private: tools/ is never published).
3. In Git Bash, in the hovgaya.github.io folder:

       python tools/maps/add_D34_maps.py
       bash tools/open_data/run_all.sh

   (Use `py` if `python` is not found.) Running the script twice does nothing the second time.
4. Open chronotope.html, go to 1910 and zoom to Nakhichevan: dashed frames appear, and the side panel "Historical maps" lists the maps of the decade.
5. Commit and push:

       git add -A
       git commit -m "D34: Historical maps layer on the Chronotope"
       git push

What changes: chronotope.html (panel, layer script, source entry), index.html (D34 rows), LICENSES.md (D34, CC BY 4.0 catalogue data, maps linked only), aoe_bibliography.csv (Eremyan 1963).

To rebuild D34 from the catalogue records: `python tools/maps/build_D34.py tools/maps/source_records_berkeley_2026-12-18.json data`
