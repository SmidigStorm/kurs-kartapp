# Grimoire

`grimoire.mjs` is a built copy of Grimoire 0.2.0. It reads `features/`, `openspec/changes/` and `results/cucumber.json`, and
writes a read-only site to `site/`. The configuration is `grimoire.yaml` in the root. Do not edit the file here.

```
npm run requirements                       # shows the site on http://localhost:4173, and builds it again after a change
node tools/grimoire/grimoire.mjs build     # builds it one time
```
