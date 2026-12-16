// Student page engine, shared by every lecture (the lecture's own steps are in its js/common.js, as window.BL).
// The phone waits until the lecturer opens the exercise on the dashboard; after that each student goes at their own pace.
// Round 0 is the lecture example (saved for the dashboard); "Try another one" gives new numbers, kept on the phone only.
(function () {
  const S = window.Store, B = window.BL, W = window.WL, cfg = window.BIASLAB_CONFIG || {};
  const view = document.getElementById("view");
  document.getElementById("modname").textContent = (cfg.moduleName || "") + (S.demo ? " · demo mode" : "");

  const idStore = S.demo ? sessionStorage : localStorage;
  const ID_KEY = "ecn-pid-" + S.root;
  let pid = idStore.getItem(ID_KEY);
  if (!pid) { pid = W.newId(); idStore.setItem(ID_KEY, pid); }

  let hiddenAt = null;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > 3000) location.reload();
    hiddenAt = null;
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });

  const st = { state: null, mine: undefined };
  const ui = { picked: null, hint: null };
  const prac = { round: 0, r: {} };
  S.onDoc("", (d) => { st.state = d; register(); render(); });
  S.onDoc("ans/" + pid, (d) => { st.mine = d; register(); render(); });

  const lobby = () => st.state && st.state.lobby;
  const open = () => st.state && ["work", "results", "end"].includes(st.state.phase);
  const mine = () => (st.mine && st.mine.lobby === lobby() ? st.mine : null);
  const answers = () => (prac.round ? prac.r : (mine() && mine().r) || {});
  const MAIN = B.EX[0].key;

  function register() {
    if (!lobby() || st.mine === undefined) return;
    if (mine() || register.pending === lobby()) return;
    register.pending = lobby();
    S.setDoc("ans/" + pid, { lobby: lobby(), joinedAt: Date.now(), r: {} });
  }

  function position() {
    const r = answers();
    for (const ex of B.EX) {
      const steps = ex.steps(pid, prac.round);
      for (let i = 0; i < steps.length; i++) if (!r[ex.key + i] || !r[ex.key + i].nx) return { ex, steps, i, r };
    }
    return { done: true, r };
  }
  function score(r, key, n) { let ok = 0; for (let i = 0; i < n; i++) if (r[key + i] && r[key + i].ok) ok++; return ok; }
  const graph = (level) => (B.graph ? B.graph(pid, prac.round, level) : "");

  let lastSig = "";
  function render() {
    let sig, html;
    if (!lobby()) { sig = "wait"; html = `<h2>Welcome</h2><div class="rule"></div><p>Waiting for the lecturer to open the session…</p>`; }
    else if (!open()) {
      sig = "lobby" + lobby();
      html = `<h2>You're in</h2><div class="rule"></div><p>Keep this page open. The exercise starts when the lecturer opens it.</p>
        <div class="card soft small">${B.LOBBY}<br><br>Stuck? Tap <b>Hint</b>. You get one try at each step, and then see straight away whether you were right, and why.</div>`;
    } else {
      const pos = position();
      if (pos.done) {
        const lines = B.EX.map((ex) => `<p><b>${ex.title}:</b> ${score(pos.r, ex.key, ex.steps(pid, prac.round).length)} / ${ex.steps(pid, prac.round).length} right first time</p>`).join("");
        sig = "done" + prac.round + "-" + lines;
        html = `<h2>${prac.round ? "Example " + (prac.round + 1) + " done!" : "Well done!"}</h2><div class="rule"></div>
          ${graph(99)}<div class="card soft">${lines}</div>
          ${prac.round ? `<p class="muted">Extra practice: these answers stay on your phone.</p>` : `<p class="muted">Look up at the screen: we now solve this example together on the board.</p>`}
          <button class="primary full" id="another">Try another one ▶</button>
          <p class="small muted center">New numbers, same steps. ${B.PRACTICE || ""}</p>`;
      } else {
        const { ex, steps, i, r } = pos, s = steps[i], saved = r[ex.key + i];
        const picked = saved ? { key: saved.key } : ui.picked && ui.picked.step === ex.key + i ? ui.picked : null;
        const hintOpen = ui.hint === ex.key + i;
        sig = prac.round + "-" + ex.key + i + (picked ? picked.key : "") + (hintOpen ? "h" : "") + "s" + score(r, ex.key, steps.length);
        const level = ex.key === MAIN ? i + (picked ? 1 : 0) : 99;
        const dots = steps.map((_, k) => { const a = r[ex.key + k] && r[ex.key + k].nx ? r[ex.key + k] : null; return `<span class="chip ${a ? (a.ok ? "okc" : "noc") : k === i ? "cur" : "empty"}">${a ? (a.ok ? "✓" : "✗") : k + 1}</span>`; }).join("");
        const known = steps.slice(0, i).filter((x) => x.fact);
        let body = `<div class="small muted">${prac.round ? "Example " + (prac.round + 1) + " · " : ""}${ex.title} · step ${i + 1} of ${steps.length}</div>
          <h2 style="margin-top:4px">${s.title}</h2><div class="rule"></div>
          <div class="card soft small">${steps[0].intro || ""}${known.length ? `<div class="known"><b>What we know so far</b><ul>${known.map((x) => `<li>${x.fact}</li>`).join("")}</ul></div>` : ""}</div>
          ${graph(level)}
          <p>${s.q}</p>`;
        if (!picked) {
          body += hintOpen ? `<div class="hint">💡 ${s.hint}</div>` : `<button class="hintbtn" id="hint">💡 Hint</button>`;
          body += `<div class="opts">${s.options.map((o) => `<button class="opt" data-k="${o.key}">${o.label}</button>`).join("")}</div>`;
        } else {
          const o = s.options.find((x) => x.key === picked.key), right = s.options.find((x) => x.correct);
          const last = i + 1 >= steps.length, more = B.EX.indexOf(ex) + 1 < B.EX.length;
          body += `<div class="opts">${s.options.map((x) => `<button class="opt ${x.correct ? "right" : x.key === o.key ? "wrong" : "dim"}" disabled>${x.label}</button>`).join("")}</div>
            <div class="card ${o.correct ? "okcard" : "nocard"}"><b>${o.correct ? "✓ Right." : "✗ Not quite. The answer is " + right.label + "."}</b>
            ${!o.correct && s.tips && s.tips[o.tag] ? `<p>${s.tips[o.tag]}</p>` : ""}<p>${s.why}</p></div>
            <button class="primary full" id="next">${!last ? "Next step ▶" : more ? "Bonus question ▶" : "Finish ▶"}</button>`;
        }
        html = `<div class="seq">${dots}</div>${body}<p class="small muted center">${score(r, ex.key, steps.length)} right so far</p>`;
      }
    }
    if (sig === lastSig) return;
    lastSig = sig; view.innerHTML = html;
    view.querySelectorAll(".opt[data-k]").forEach((b) => (b.onclick = () => pick(b.dataset.k)));
    const nx = document.getElementById("next"); if (nx) nx.onclick = next;
    const hb = document.getElementById("hint"); if (hb) hb.onclick = showHint;
    const an = document.getElementById("another"); if (an) an.onclick = another;
  }

  function showHint() {
    const pos = position(); if (pos.done) return;
    const step = pos.ex.key + pos.i;
    ui.hint = step; render();
    if (!prac.round) S.updateDoc("ans/" + pid, { lobby: lobby(), ["h." + step]: true });
  }
  // One try: the first answer is saved straight away (so the dashboard sees it); "Next" moves on.
  function pick(key) {
    const pos = position(); if (pos.done || pos.r[pos.ex.key + pos.i]) return;
    const s = pos.steps[pos.i], o = s.options.find((x) => x.key === key), step = pos.ex.key + pos.i;
    ui.picked = { step, key };
    if (prac.round) { prac.r[step] = { ok: o.correct, tag: o.tag, key, nx: false }; render(); return; }
    render();
    S.updateDoc("ans/" + pid, { lobby: lobby(), ["r." + step]: { ok: o.correct, tag: o.tag, key, t: Date.now(), nx: false } });
  }
  async function next() {
    const pos = position(); if (pos.done) return;
    const step = pos.ex.key + pos.i;
    if (!pos.r[step]) return;
    if (prac.round) prac.r[step].nx = true;
    else await S.updateDoc("ans/" + pid, { ["r." + step + ".nx"]: true });
    ui.picked = null; ui.hint = null; window.scrollTo(0, 0); render();
  }
  function another() {
    prac.round++; prac.r = {};
    ui.picked = null; ui.hint = null; window.scrollTo(0, 0); render();
  }
})();
