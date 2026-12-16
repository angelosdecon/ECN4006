// Lecture 1: "Where does profit peak?" The second derivative test on a firm's profit function.
// π(Q) = −Q³ + aQ² + bQ − F with π′(Q) = −3(Q − p)(Q − r): a minimum of profit at Q = p and the maximum at Q = r.
// Round 0 is the lecture example (slide "Example: a firm's profit"), the same on every phone.
window.BL = (function () {
  const W = window.WL, { num, poly, opts } = W;
  const LECT = { p: 1, r: 5, F: 10 };
  // Every set has r > 3p (so maximum profit beats producing nothing) and whole-number profits.
  const SETS = [
    { p: 1, r: 4, F: 2 }, { p: 1, r: 4, F: 3 }, { p: 1, r: 5, F: 5 }, { p: 1, r: 5, F: 15 },
    { p: 1, r: 6, F: 14 }, { p: 1, r: 6, F: 24 }, { p: 1, r: 6, F: 30 }, { p: 1, r: 7, F: 47 },
    { p: 1, r: 7, F: 87 }, { p: 2, r: 8, F: 24 }, { p: 2, r: 8, F: 40 }, { p: 1, r: 8, F: 60 },
    { p: 1, r: 5, F: 20 }, { p: 1, r: 4, F: 6 }
  ];

  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { p, r, F } = s;
    const a = 1.5 * (p + r), b = -3 * p * r;
    const pi = (Q) => -Q * Q * Q + a * Q * Q + b * Q - F;
    return { p, r, F, a, b, pi, piMax: pi(r), piMin: pi(p), d2p: 3 * (r - p) };
  }

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { p, r, F, a, b } = m;
    const piS = poly([[-1, 3], [a, 2], [b, 1], [-F, 0]], "Q");
    const d1 = poly([[-3, 2], [2 * a, 1], [b, 0]], "Q"), d2 = poly([[-6, 1], [2 * a, 0]], "Q");
    const intro = `A firm's profit (in £000) from producing Q units is<br><b>π(Q) = ${piS}</b>.<br>The fixed cost is ${F}.`;
    return [
      { title: "The first derivative", intro, fact: `π′(Q) = ${d1}`,
        q: "Find π′(Q), the slope of the profit function (marginal profit).",
        hint: "Differentiate term by term: the derivative of kQ<sup>n</sup> is nkQ<sup>n−1</sup>, and a constant disappears.",
        options: opts([
          { label: `π′(Q) = ${d1}`, tag: "ok" },
          { label: `π′(Q) = ${poly([[-3, 2], [2 * a, 1], [b - F, 0]], "Q")}`, tag: "kept the fixed cost" },
          { label: `π′(Q) = ${poly([[-1, 2], [a, 1], [b, 0]], "Q")}`, tag: "forgot to multiply by the power" },
          { label: `π′(Q) = ${poly([[-3, 2], [a, 1], [b, 0]], "Q")}`, tag: "did not double the Q² term" }], sd + "1"),
        why: `Term by term: −Q³ → −3Q², ${num(a)}Q² → ${num(2 * a)}Q, ${num(b)}Q → ${num(b)}, and the constant −${F} → 0. So π′(Q) = <b>${d1}</b>.`,
        tips: { "kept the fixed cost": "A constant does not change with Q, so its derivative is 0: the fixed cost drops out." } },
      { title: "Stationary points", fact: `Stationary points at Q = ${p} and Q = ${r}`,
        q: `Solve π′(Q) = 0. At which outputs is the slope of profit zero?`,
        hint: `Factor out −3 first: π′(Q) = −3(Q² ${W.sgn(-(p + r))}Q ${W.sgn(p * r)}). Which two numbers add to ${p + r} and multiply to ${p * r}?`,
        options: opts([
          { label: `Q = ${p} and Q = ${r}`, tag: "ok" },
          { label: `Q = −${p} and Q = −${r}`, tag: "sign error in the factors" },
          { label: `Q = ${r} only`, tag: "lost a root" },
          { label: `Q = ${3 * p} and Q = ${3 * r}`, tag: "forgot to divide by −3" }], sd + "2"),
        why: `π′(Q) = −3(Q − ${p})(Q − ${r}) = 0, so <b>Q = ${p} or Q = ${r}</b>. Both are stationary points; the second derivative tells us which is which.`,
        tips: { "sign error in the factors": `(Q − ${p}) = 0 gives Q = +${p}. Check: put Q = ${p} into π′(Q) and you get 0.` } },
      { title: "The second derivative", fact: `π″(Q) = ${d2}`,
        q: "Find π″(Q).",
        hint: "Differentiate π′(Q) again, term by term.",
        options: opts([
          { label: `π″(Q) = ${d2}`, tag: "ok" },
          { label: `π″(Q) = ${poly([[-6, 1], [2 * a + b, 0]], "Q")}`, tag: "kept a constant" },
          { label: `π″(Q) = ${poly([[-3, 1], [2 * a, 0]], "Q")}`, tag: "power rule slip" },
          { label: `π″(Q) = ${poly([[-6, 2], [2 * a, 1]], "Q")}`, tag: "multiplied by Q instead of differentiating" }], sd + "3"),
        why: `−3Q² → −6Q, ${num(2 * a)}Q → ${num(2 * a)}, and ${num(b)} → 0. So π″(Q) = <b>${d2}</b>.` },
      { title: `What happens at Q = ${p}?`, fact: `Q = ${p}: π″ = ${m.d2p} > 0, a minimum of profit`,
        q: `Use the second derivative test at Q = ${p}.`,
        hint: `Work out π″(${p}) = −6(${p}) + ${num(2 * a)}. A negative second derivative means a maximum; a positive one means a minimum.`,
        options: opts([
          { label: `π″(${p}) = ${m.d2p} > 0: a minimum`, tag: "ok" },
          { label: `π″(${p}) = ${m.d2p} > 0: a maximum`, tag: "rule reversed" },
          { label: `π″(${p}) = −${m.d2p} < 0: a maximum`, tag: "sign slip" },
          { label: `π″(${p}) = 0: a point of inflection`, tag: "point of inflection" }], sd + "4"),
        why: `π″(${p}) = −${6 * p} + ${num(2 * a)} = <b>${m.d2p} > 0</b>: the slope is increasing, so profit has a <b>minimum</b> here. Not where the firm wants to be.`,
        tips: { "rule reversed": "A positive second derivative means the curve bends upwards (like a U): that is a minimum." } },
      { title: `What happens at Q = ${r}?`, fact: `Q = ${r}: π″ = −${m.d2p} < 0, maximum profit`,
        q: `Use the second derivative test at Q = ${r}.`,
        hint: `Work out π″(${r}) = −6(${r}) + ${num(2 * a)}.`,
        options: opts([
          { label: `π″(${r}) = −${m.d2p} < 0: a maximum`, tag: "ok" },
          { label: `π″(${r}) = −${m.d2p} < 0: a minimum`, tag: "rule reversed" },
          { label: `π″(${r}) = ${m.d2p} > 0: a minimum`, tag: "sign slip" },
          { label: `π″(${r}) = 0: a point of inflection`, tag: "point of inflection" }], sd + "5"),
        why: `π″(${r}) = −${6 * r} + ${num(2 * a)} = <b>−${m.d2p} < 0</b>: the curve bends downwards, so profit is at a <b>maximum</b> at Q = ${r}.`,
        tips: { "rule reversed": "A negative second derivative means the curve bends downwards (like an upside-down U): that is a maximum." } },
      { title: "Maximum profit", fact: `Maximum profit π(${r}) = ${num(m.piMax)}`,
        q: `What is the maximum profit, π(${r})?`,
        hint: `Substitute Q = ${r} into π(Q) itself (not into π′): −${r}³ + ${num(a)}(${r})² ${W.sgn(b)}(${r}) − ${F}.`,
        options: opts([
          { v: m.piMax, label: num(m.piMax), tag: "ok" },
          { v: m.piMin, label: num(m.piMin), tag: "used the minimum" },
          { v: m.piMax + F, label: num(m.piMax + F), tag: "forgot the fixed cost" },
          { v: 0, label: "0", tag: "used π′ instead of π" }], sd + "6", (v) => num(v)),
        why: `π(${r}) = −${r ** 3} + ${num(a * r * r)} ${W.sgn(b * r)} − ${F} = <b>${num(m.piMax)}</b> (£000).`,
        tips: { "used π′ instead of π": "π′ = 0 at the maximum by definition. Profit itself comes from π(Q)." } }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round);
    return [
      { title: "Bonus: should the firm produce?", intro: `Maximum profit is ${num(m.piMax)} at Q = ${m.r}. At Q = 0 the firm still pays the fixed cost.`,
        q: `Profit at Q = 0 is π(0) = −${m.F}. Is Q = ${m.r} the best choice overall?`,
        hint: "Compare the profit at the local maximum with the profit from producing nothing.",
        options: opts([
          { label: `Yes: ${num(m.piMax)} > −${m.F}, so producing ${m.r} beats producing nothing`, tag: "ok" },
          { label: `No: producing nothing avoids the fixed cost`, tag: "fixed cost is paid anyway" },
          { label: `No: the firm should produce Q = ${m.p}, the other stationary point`, tag: "chose the minimum" },
          { label: `We cannot tell without the price`, tag: "needs the price" }], sd + "7"),
        why: `The fixed cost of ${m.F} is paid whatever the output, so π(0) = −${m.F}. Producing ${m.r} gives ${num(m.piMax)}, which is better. A local maximum is not always the best point overall: always compare with the end points.`,
        tips: { "fixed cost is paid anyway": "The fixed cost is paid even at Q = 0, which is why π(0) = −F." } }
    ];
  }

  function graph(pid, round, level) {
    const m = model(pid, round), top = Math.max(m.piMax, 0), bot = Math.min(m.piMin, -m.F);
    const pad = (top - bot) * 0.15;
    const spec = { x: [0, m.r + 1.5], y: [bot - pad, top + pad], xl: "Q", yl: "π (£000)",
      curves: [{ f: m.pi }], points: [], guides: [], xticks: [], yticks: [] };
    if (level >= 2) spec.xticks.push(m.p, m.r);
    if (level >= 4) { spec.points.push({ x: m.p, y: m.piMin, label: "min", color: W.TAN, dy: 16 }); }
    if (level >= 5) { spec.points.push({ x: m.r, y: m.piMax, label: "max", color: W.GREEN }); }
    if (level >= 6) { spec.guides.push({ x: m.r, y: m.piMax }); spec.yticks.push(m.piMax); }
    return W.plot(spec);
  }

  return {
    TITLE: "Where does profit peak?",
    LOBBY: "Find and classify the stationary points of a firm's profit function, step by step: the example from the lecture.",
    TASK: "Find the stationary points of the profit function and use the second derivative test to find maximum profit.",
    END: "π′(Q) = 0 gives the stationary points → π″ < 0 means a maximum, π″ > 0 a minimum → substitute into π(Q) for maximum profit, and compare with π(0).",
    PRACTICE: "Good practice for Problem Set 1.",
    SETS, LECT, model, graph,
    EX: [{ key: "w", title: "Profit maximisation", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["π′(Q)", "π′ = 0", "π″(Q)", "Test at Q = " + LECT.p, "Test at Q = " + LECT.r, "Max profit"], b: ["Produce?"] }
  };
})();
