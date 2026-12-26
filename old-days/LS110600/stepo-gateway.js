/* LS110600 — one author tape, one pScreen, one frame clock. */
(function (root) {
  const STEPO_1 = '<section class="funebra-project" id="neuron-hunters">  <header>    <p class="project-index">FUNEBRA\u2122 PROJECT \u00b7 STEP 01</p>    <h1>NEURON HUNTERS</h1>    <p class="subtitle">Biology \u00b7 Technology \u00b7 Life \u00b7 Death \u00b7 The Quest for Existence</p>  </header>  <article>    <h2>The Living Signal</h2>    <p>Neuron Hunters explores the boundary between the biological organism and the technologies created to observe, preserve and extend it.</p>    <blockquote>If existence produces a signal, can the signal survive its source?</blockquote>  </article>  <article>    <h2>UFO \u00b7 The Unidentified Observation</h2>    <p>UFO represents what has been observed but not yet identified.</p>    <p>Funebra does not convert uncertainty into proof. It preserves the difference between observation, interpretation and verified evidence.</p>    <p class="formula">Observation \u2260 Interpretation \u2260 Proof</p>  </article>  <article>    <h2>Funebra Biology and Technology</h2>    <p>A biological event may be registered as a BN-point without claiming the record is the living being.</p>    <p class="formula">Biological event \u2192 BN-point \u2192 Relation \u2192 Technological form</p>  </article>  <article>    <h2>Life / Death</h2>    <p class="formula">Life \u2192 Experience \u2192 Trace \u2192 Memory \u2192 Transformation</p>  </article>  <article>    <h2>Quest for Existence</h2>    <blockquote>We hunt neither neurons nor unknown objects.<br>We hunt the relations through which existence becomes visible.</blockquote>  </article>  <footer>    <p>FUNEBRA\u2122 \u2014 From Formula to Form.</p>    <p class="stepo-nav"><a href="javascript:swich(2);mvx();" style="color:#ffb347;margin:0 .4rem">Continue \u2192</a></p>  </footer></section>';

  const STEPO_2 = '<iframe src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1104517789201702%2F&show_text=true&width=267&t=0" width="267" height="591" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe><br><a href="javascript:swich(1);mvx();">\u2190 Previous</a> \u00b7 <a href="javascript:swich(3);mvx();">Continue &ndash;&gt;</a>';

  const STEPO_3 = '<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/Zah8o4epr7k?si=REat67O1MItmii8W" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><br><a href="javascript:swich(2);mvx();">\u2190 Previous</a> \u00b7 <a href="javascript:swich(4);mvx();">Continue &ndash;&gt;</a>';

  const STEPO_4 = '<img id="myIlluva00" onclick="document.body.style.background=\'url(https://plabs.at.ua/bluetooth/bg/quake_0_0_1.jpg)\'" style="width:360px;height:440px;background:url(https://plabsfill.com/bpot/wow/female/f_0_0_0.gif) 100% 100% / 100% 100%;"><br><audio id="myAudio"><source src="https://plabsfill.com/bluetooth/theme/LS110600/enterUniverse.mp3" type="audio/mpeg"></audio><p>Click the buttons to play or pause the audio.</p><button onclick="playAudio()" type="button">Play Audio</button><button onclick="pauseAudio()" type="button">Pause Audio</button><br><a href="javascript:swich(3);mvx();">\u2190 Previous</a>';

  const by = id => document.getElementById(id);
  const screen = by("pScreen");
  if (!screen) {
    // The historical gateway article links back into the engine.
    const host = by("neuron-hunters-host");
    if (host) host.innerHTML = STEPO_1.replace("javascript:swich(2);mvx();", "./");
    return;
  }
  if (root.LS110600) return;

  const book = root.FunebraBook, src = root.FunebraBookSource;
  const story = by("astory1"), nav = by("stepo-nav-bar"), title = document.title;
  const chapterSteps = book.PROTOCOL.filter(p => src.chapterIds.includes(p.target));
  const chapters = new Map(chapterSteps.map(p => [p.target, p]));
  const constructors = new Map();
  const tape = [0, STEPO_1, STEPO_2, STEPO_3, STEPO_4, "", "end"];
  function appendChapters(target) {
    for (const step of chapterSteps) target[step.slot] = step;
    target[book.PROTOCOL.length - 1] = book.PROTOCOL.at(-1);
  }
  root.stepo = tape;
  appendChapters(tape);

  let current = null, storySlot = book.launchSlot, storyText = null;
  let background = null, frame = 0;

  // One clock belongs to LS110600. A paused chapter leaves no frame queued.
  function schedule() {
    const draw = current ? current.draw : background;
    if (!draw || document.hidden) {
      if (frame) root.cancelAnimationFrame(frame);
      frame = 0;
    } else if (!frame) {
      frame = root.requestAnimationFrame(stamp => {
        frame = 0;
        const paint = current ? current.draw : background;
        if (paint) paint(stamp);
        schedule();
      });
    }
  }
  document.addEventListener("visibilitychange", schedule);

  // Store only constructors for this engine and for versions listed in CHAPTERS.
  function register(id, version, build) {
    const rec = src.CHAPTERS[id];
    if (!chapters.has(id) || rec.engine !== "LS110600" || rec.version !== version ||
        typeof build !== "function") throw Error("Unknown LS110600 chapter or version");
    constructors.set(id, build);
  }

  async function load(rec, signal) {
    if (!constructors.has(rec.id)) {
      // Only a registry path can supply code. A hash can select an ID, never a URL.
      const path = new URL(rec.nativeFile, document.baseURI);
      if (rec.engine !== "LS110600" || path.origin !== location.origin ||
          !path.pathname.startsWith(new URL("./chapters/", document.baseURI).pathname) ||
          !path.pathname.endsWith("." + rec.version)) throw Error("Invalid v address");
      path.searchParams.set("engine", "LS110600-1");
      const response = await fetch(path, {signal, mode:"same-origin", redirect:"error"});
      if (!response.ok) throw Error("Chapter unavailable (" + response.status + ")");
      // Static hosts return nonstandard v extensions as octet-stream.
      const source = await response.text();
      signal.throwIfAborted();
      const url = URL.createObjectURL(new Blob([source], {type:"text/javascript"}));
      try { await import(url); } finally { URL.revokeObjectURL(url); }
    }
    const build = constructors.get(rec.id);
    if (!build) throw Error("No matching LS110600 construction");
    return build;
  }

  function lendPoints(end, session) {
    if (!Number.isInteger(end) || end < 0 || end > 1024) throw Error("Invalid BN range");
    const bn = Array.from({length:end+1}, (_, n) => root.bnPoint(n));
    if (bn.some(b => b.parentNode !== screen)) throw Error("A BN address is already in use");
    for (const el of bn) {
      const place = document.createComment(el.id);
      const attrs = Array.from(el.attributes, a => [a.name, a.value]);
      const children = [...el.childNodes];
      el.before(place);
      session.restore.push(() => {
        for (const a of [...el.attributes]) if (a.name !== "id") el.removeAttribute(a.name);
        for (const [k,v] of attrs) el.setAttribute(k,v);
        el.replaceChildren(...children);
        place.replaceWith(el);
      });
      for (const [name] of attrs) if (name !== "id") el.removeAttribute(name);
      el.replaceChildren();
      el.setAttribute("aria-hidden", "true");
    }
    return bn;
  }

  function release() {
    if (!current) return;
    const session = current;
    current = null;
    session.controller.abort();
    try { session.scene?.destroy?.(); }
    finally {
      for (const restore of session.restore) restore();
      session.status.remove();
      delete screen.dataset.chapter;
      screen.removeAttribute("aria-busy");
      document.title = title;
      schedule();
    }
  }

  function link(parent, text, href) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    parent.append(a);
    return a;
  }

  function navigation() {
    nav.replaceChildren();
    const header = document.createElement("header");
    const label = document.createElement("strong");
    label.textContent = "LS110600";
    header.append(label);
    link(header, "Book map ↗", "./book.html");
    nav.append(header);
    for (const p of chapterSteps) {
      const rec = src.get(p.target);
      const a = link(nav, rec.title, "#" + p.target);
      a.className = "v-link";
      const code = document.createElement("small");
      code.textContent = "stepo[" + p.slot + "] · " + rec.version;
      a.append(code);
      if (current?.id === p.target) a.setAttribute("aria-current", "page");
    }
    const row = document.createElement("footer");
    nav.append(row);
    if (current) {
      link(row, "← Return to stepo[" + storySlot + "]", "#stepo-" + storySlot);
      const file = src.get(current.id).nativeFile;
      link(row, "Download v", file).download = file.split("/").pop();
    } else {
      if (storySlot > 1) link(row, storySlot === 2 ? "← Neuron Hunters" : "← Previous", "#stepo-" + (storySlot - 1));
      if (storySlot < 4) link(row, "Continue →", "#stepo-" + (storySlot + 1));
    }
  }

  function address(hash) {
    if (location.hash !== hash) history.pushState(null, "", hash);
  }

  const fieldIds = ["shape", "steps", "stpStart", "stpEnd", "scodeX", "scodeY", "clor", "itext", "mPosition"];
  function showPoint(rec, source) {
    by("shape").value = "bn";
    by("stpStart").value = 0;
    by("stpEnd").value = rec.pointEnd;
    if (!source) return;
    by("steps").value = source.steps;
    by("mPosition").value = source.id.replace(/^bn/i, "");
    by("scodeX").value = source.x;
    by("scodeY").value = source.y;
    by("clor").value = source.clor;
    by("itext").value = source.iText;
  }

  async function open(id, additions) {
    const step = chapters.get(id);
    if (!step || (additions !== undefined && !Array.isArray(additions))) return;
    address("#" + id);
    if (current?.id === id && !additions && !current.failed) return;
    release();
    const rec = src.get(id);
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    status.textContent = "Loading " + rec.title + "…";
    const controller = new AbortController();
    const session = {id, controller, status, restore:[], scene:null, draw:null};
    current = session;
    schedule();
    root.__stepoIndex = step.slot;
    book.enter(id);
    story.replaceChildren(); // stop existing media, including on a direct link
    story.hidden = true;
    screen.dataset.chapter = id;
    screen.setAttribute("aria-busy", "true");
    screen.append(status);
    navigation();
    document.title = rec.title + " | LS110600";
    try {
      const build = await load(rec, controller.signal);
      if (session !== current) return;
      const fields = fieldIds.map(k => [by(k), by(k).value]);
      session.restore.push(() => fields.forEach(([el,value]) => { el.value = value; }));
      const bn = lendPoints(rec.pointEnd, session);
      const host = Object.freeze({
        pScreen: screen, bn, signal:controller.signal,
        play(draw) { if (current === session) { session.draw = draw; schedule(); } },
        stop() { if (current === session) { session.draw = null; schedule(); } }
      });
      status.remove();
      session.scene = build(host, additions);
      if (!session.scene || !["paint","resume","pause","destroy"].every(k => typeof session.scene[k] === "function")) {
        throw Error("Incomplete chapter controls");
      }
      showPoint(rec, session.scene.source);
      screen.removeAttribute("aria-busy");
      root.dispatchEvent(new CustomEvent("funebra:viewpoint", {detail:{id}}));
    } catch (error) {
      if (session !== current) return;
      console.error("LS110600", id, error);
      controller.abort();
      session.draw = null;
      session.scene?.destroy?.();
      session.scene = null;
      session.restore.splice(0).forEach(fn => fn());
      schedule();
      session.failed = true;
      screen.removeAttribute("aria-busy");
      status.textContent = "Could not load " + rec.title + ". ";
      const retry = document.createElement("button");
      retry.textContent = "Try again";
      retry.onclick = () => open(id);
      status.append(retry);
      screen.append(status);
    }
  }

  function showStory(n) {
    if (!Number.isInteger(n) || n < 1 || n > 4) return;
    const returning = current && storyText !== null && n === storySlot;
    release();
    storySlot = root.__stepoIndex = n;
    book.enter(n === 1 ? src.gatewayId : src.rootId);
    story.hidden = false;
    storyText = typeof root.stepo[n] === "string" ? root.stepo[n] : tape[n];
    if (!returning) {
      by("steps").value = 1;
      by("stpStart").value = by("stpEnd").value = 0;
      by("shape").value = "astory";
      by("itext").value = storyText;
    }
    story.innerHTML = storyText;
    navigation();
  }

  function swich(slot) {
    // Running the original oDef again replaces the author array.
    if (root.stepo !== tape && Array.isArray(root.stepo) && root.stepo[6] === "end") appendChapters(root.stepo);
    const n = Number(slot), p = book.protocolOf(n);
    if (chapters.has(p.target)) return open(p.target);
    if (n >= 1 && n <= 4 && Number.isInteger(n)) {
      address("#stepo-" + n);
      showStory(n);
    }
  }
  function route() {
    const key = location.hash.slice(1);
    if (chapters.has(key)) return open(key);
    showStory(/^stepo-[1-4]$/.test(key) ? Number(key.slice(6)) : book.launchSlot);
  }

  root.LS110600 = Object.freeze({
    register, open, leave:() => swich(storySlot),
    get active() { return current?.id || null; },
    get scene() { return current?.scene || null; },
    background(draw) { background = draw; schedule(); },
    isStory() {
      return !current && by("shape").value === "astory" &&
        by("itext").value === storyText && Number(by("stpEnd").value) === 0;
    }
  });
  root.swich = swich;
  root.installStepoGateway = route;
  root.addEventListener("hashchange", route);
  route();
})(window);
