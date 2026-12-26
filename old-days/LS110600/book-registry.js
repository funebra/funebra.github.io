/* LS110600 — book addresses
   Construction: BN-BOOK-ROOT + four children
   Projection:   BN-NEURON-HUNTERS (gateway view of the root)
   Chapters:     versioned v components mounted by LS110600 on its own pScreen
*/
(function (root) {
  function rec(obj) { return Object.freeze(obj); }

  const CONSTRUCTION = rec({
    "BN-BOOK-ROOT": rec({
      id: "BN-BOOK-ROOT",
      title: "NEURON HUNTERS",
      kind: "root",
      evidence: "construction-root",
      evidenceStatus: "OPEN",
      verifiedUfoClaim: false,
      projection: "Constructed-book root. Not a chapter. Not an essay container.",
      relations: rec([
        "BN-UFO",
        "BN-BIO-TECH",
        "BN-LIFE-DEATH",
        "BN-QUEST-EXISTENCE"
      ])
    }),
    "BN-UFO": rec({
      id: "BN-UFO",
      title: "UFO · Unidentified Observation",
      kind: "inquiry",
      evidence: "open-inquiry",
      evidenceStatus: "OPEN",
      verifiedUfoClaim: false,
      projection: "Observed, not identified. Observation ≠ Interpretation ≠ Proof.",
      relations: rec(["BN-BOOK-ROOT", "BN-QUEST-EXISTENCE"])
    }),
    "BN-BIO-TECH": rec({
      id: "BN-BIO-TECH",
      title: "Biology – Technology boundary",
      kind: "relation",
      evidence: "conceptual-relation",
      evidenceStatus: "OPEN",
      verifiedUfoClaim: false,
      projection: "Biological event → BN-point → Relation → Technological form.",
      relations: rec(["BN-BOOK-ROOT", "BN-LIFE-DEATH"])
    }),
    "BN-LIFE-DEATH": rec({
      id: "BN-LIFE-DEATH",
      title: "Life / Death interval",
      kind: "axis",
      evidence: "existential-axis",
      evidenceStatus: "OPEN",
      verifiedUfoClaim: false,
      projection: "Life → Experience → Trace → Memory → Transformation.",
      relations: rec(["BN-BOOK-ROOT", "BN-BIO-TECH", "BN-QUEST-EXISTENCE"])
    }),
    "BN-QUEST-EXISTENCE": rec({
      id: "BN-QUEST-EXISTENCE",
      title: "Quest for Existence",
      kind: "purpose",
      evidence: "traversal-purpose",
      evidenceStatus: "OPEN",
      verifiedUfoClaim: false,
      projection: "Hunt relations through which existence becomes visible.",
      relations: rec(["BN-BOOK-ROOT", "BN-UFO", "BN-LIFE-DEATH"])
    })
  });

  const PROJECTION = rec({
    "BN-NEURON-HUNTERS": rec({
      id: "BN-NEURON-HUNTERS",
      title: "Neuron Hunters — gateway",
      kind: "projection",
      projects: "BN-BOOK-ROOT",
      evidence: "gateway-view",
      evidenceStatus: "OPEN",
      verifiedUfoClaim: false,
      projection: "Named gateway view of BN-BOOK-ROOT. Not a fifth construction child.",
      relations: rec(["BN-BOOK-ROOT"])
    })
  });

  // Keep the original root and all four of its relations unchanged.
  const CHAPTERS = rec({
    "BN-ORGANISATION": rec({
      id: "BN-ORGANISATION",
      kind: "chapter",
      title: "ORGANISATION — Beyond Peace",
      author: "Peter M. Lugha",
      date: "2026-12-26",
      sourcePoint: "BN103",
      version: "va0001",
      engine: "LS110600",
      pointEnd: 600,
      nativeFile: "./chapters/ORGANISATION.va0001",
      evidence: "interactive-dialogue",
      evidenceStatus: "OPEN",
      verifiedUfoClaim: false,
      projection: "Two hundred smiles. How many have to move for both sides to be equal?",
      relations: rec(["BN-BIO-TECH", "BN-QUEST-EXISTENCE", "BN-BOOK-ROOT"])
    })
  });

  const SOURCE = rec(Object.assign({}, CONSTRUCTION, PROJECTION, CHAPTERS));

  root.FunebraBookSource = {
    CONSTRUCTION: CONSTRUCTION,
    PROJECTION: PROJECTION,
    CHAPTERS: CHAPTERS,
    SOURCE: SOURCE,
    get: function (id) { return SOURCE[id] || null; },
    ids: Object.freeze(Object.keys(SOURCE)),
    constructionIds: Object.freeze(Object.keys(CONSTRUCTION)),
    projectionIds: Object.freeze(Object.keys(PROJECTION)),
    chapterIds: Object.freeze(Object.keys(CHAPTERS)),
    rootId: "BN-BOOK-ROOT",
    gatewayId: "BN-NEURON-HUNTERS"
  };
})(typeof window !== "undefined" ? window : globalThis);
