# LS110600 · The Book of the Seed of Knowledge

[Open LS110600](https://funebra.github.io/old-days/LS110600/) and select a chapter under the engine controls. The [book map](https://funebra.github.io/old-days/LS110600/book.html) links to the same engine addresses.

## A v chapter belongs to its engine version

LS110600 supplies pScreen, the BN addresses, pControl, navigation and the animation clock. Each chapter provides a construction for that host. The engine selects a registered address, loads the corresponding v file and lends it the original BN nodes. Returning to the story restores their attributes, children and positions, the control values and the previous story step. The definition editor stays available.

The book map keeps the four relations of BN-BOOK-ROOT. BN-NEURON-HUNTERS is its gateway projection. The UFO inquiry remains open with no verified claim. The map uses slots 1–6 for these addresses. The engine keeps its original story slots 1–4, starting at stepo[2]. Both use the same chapter slots from 7 onwards.

## [ORGANISATION — Beyond Peace](https://funebra.github.io/old-days/LS110600/#BN-ORGANISATION)

Peter M. Lugha, in dialogue with ChatGPT · 26 December 2026

Choose **ORGANISATION** or use `swich(7)` in the engine. The 15 scenes follow 102 smiles on the left and 98 on the right. Try moving one, two or four. Follow BN101 and BN102 across the gap, then inspect Peter’s original Danish statement in BN103. BN0 marks the origin and BN600 carries the dialogue.

[ORGANISATION.va0001](chapters/ORGANISATION.va0001) is the source. It uses LS110600’s BN0–BN600. **Save v** includes locally added lines. A saved copy from this edition can be pasted into the LS110600 definition editor and run with **Change**. Existing book and chapter bookmarks lead to the engine.

## Adding a chapter

1. Append a record to CHAPTERS in book-registry.js. Keep its stable ID, engine, version, nativeFile, pointEnd and relations together. Append in reading order so published slots stay stable.
2. Place the construction in chapters/ and call window.LS110600.register with the ID, version and a builder. The builder receives the shared pScreen, BN array, abort signal and play/stop methods. Return paint, pause, resume and destroy methods. The optional source record populates the corresponding controls.
3. Check direct entry by hash, stepo selection, pause, return, re-entry and refresh. Read the chapter on both wide and narrow screens. Confirm that the original tape and control values survive the round trip.

The registry supplies chapter links and protocol slots automatically. Only registered, same-origin v paths load. A retired HTML address may forward to an engine address.
