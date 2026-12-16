// Lecture 8: "Total revenue by substitution". Marginal revenue MR(q) = a/(bq + 1); total revenue is its integral,
// found by substituting u = bq + 1, with the constant fixed by TR(0) = 0.
// Round 0 is the lecture example (slide "Example: total revenue by substitution").
window.BL = (function () {
  const W = window.WL, { num, opts } = W;
  const LECT = { a: 40, b: 2 };
  // a is a multiple of b, so a/b is a whole number.
  const SETS = [
    { a: 30, b: 3 }, { a: 60, b: 2 }, { a: 24, b: 4 }, { a: 50, b: 5 }, { a: 36, b: 3 }, { a: 80, b: 4 }, { a: 20, b: 2 },
    { a: 45, b: 3 }, { a: 100, b: 5 }, { a: 48, b: 4 }, { a: 18, b: 3 }, { a: 70, b: 2 }, { a: 75, b: 5 }, { a: 90, b: 3 }
  ];
  function model(pid, round) { const s = W.pickSet(LECT, SETS, pid, round); return { a: s.a, b: s.b, k: s.a / s.b }; }

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { a, b, k } = m;
    const den = `${b}q + 1`;
    const intro = `A firm's marginal revenue is <b>MR(q) = ${a}/(${den})</b>. When it sells nothing, its revenue is zero.`;
    return [
      { title: "From marginal to total", intro, fact: `TR(q) = ∫ ${a}/(${den}) dq`,
        q: "How do we get total revenue from marginal revenue?",
        hint: "MR is the derivative of TR. What undoes a derivative?",
        options: opts([
          { label: `TR(q) = ∫ MR(q) dq`, tag: "ok" },
          { label: `TR(q) = MR(q) × q`, tag: "multiplied by q" },
          { label: `TR(q) = d(MR)/dq`, tag: "differentiated" },
          { label: `TR(q) = MR(q) ÷ q`, tag: "divided by q" }], sd + "1"),
        why: `MR = dTR/dq, so <b>TR = ∫ MR dq</b> = ∫ ${a}/(${den}) dq.`,
        tips: { "multiplied by q": "P × q works for price, not for marginal revenue, which changes with every unit." } },
      { title: "Choose the substitution", fact: `u = ${den}, du = ${b} dq`,
        q: `Let u = ${den}. What is du?`,
        hint: "Differentiate u with respect to q, then multiply by dq.",
        options: opts([
          { label: `du = ${b} dq`, tag: "ok" },
          { label: `du = dq`, tag: "forgot the coefficient" },
          { label: `du = ${b}q dq`, tag: "did not differentiate" },
          { label: `du = (${den}) dq`, tag: "copied u" }], sd + "2"),
        why: `du/dq = ${b}, so <b>du = ${b} dq</b>, i.e. dq = du/${b}.` },
      { title: "Rewrite the integral", fact: `TR = ${num(k)}∫ (1/u) du`,
        q: "Replace q by u. What does the integral become?",
        hint: `${a}/(${den}) dq = ${a}/u × du/${b}.`,
        options: opts([
          { label: `${num(k)}∫ (1/u) du`, tag: "ok" },
          { label: `${a}∫ (1/u) du`, tag: "forgot to divide by b" },
          { label: `${a * b}∫ (1/u) du`, tag: "multiplied by b" },
          { label: `${num(k)}∫ u du`, tag: "lost the fraction" }], sd + "3"),
        why: `${a}/u × du/${b} = <b>${num(k)} × (1/u) du</b>.`,
        tips: { "multiplied by b": `dq = du/${b}: you divide by ${b}, not multiply.` } },
      { title: "Integrate", fact: `TR(q) = ${num(k)} ln(${den}) + c`,
        q: "Integrate and put q back in.",
        hint: "∫ (1/u) du = ln|u| + c. Here u > 0.",
        options: opts([
          { label: `TR(q) = ${num(k)} ln(${den}) + c`, tag: "ok" },
          { label: `TR(q) = ${a} ln(${den}) + c`, tag: "lost the 1/b" },
          { label: `TR(q) = −${num(a * b)}/(${den})² + c`, tag: "differentiated" },
          { label: `TR(q) = ${num(k)}/(${den}) + c`, tag: "did not integrate 1/u" }], sd + "4"),
        why: `${num(k)}∫ (1/u) du = ${num(k)} ln u + c = <b>${num(k)} ln(${den}) + c</b>. Check: the derivative is ${num(k)} × ${b}/(${den}) = ${a}/(${den}) ✓.` },
      { title: "The constant", fact: `c = 0, so TR(q) = ${num(k)} ln(${den})`,
        q: "Use TR(0) = 0 to find c.",
        hint: `TR(0) = ${num(k)} ln(1) + c. What is ln 1?`,
        options: opts([
          { label: `c = 0, because ln 1 = 0`, tag: "ok" },
          { label: `c = −${num(k)}`, tag: "took ln 1 as 1" },
          { label: `c = ${num(k)}`, tag: "sign slip" },
          { label: `c = ${a}`, tag: "used MR(0)" }], sd + "5"),
        why: `TR(0) = ${num(k)} ln 1 + c = 0 + c = 0, so <b>c = 0</b> and TR(q) = ${num(k)} ln(${den}). No sales, no revenue.`,
        tips: { "took ln 1 as 1": "ln 1 = 0, because e⁰ = 1." } }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round;
    return [
      { title: "Bonus: integration by parts", intro: "From the lecture: integration by parts, ∫ f g′ dx = f g − ∫ f′ g dx.",
        q: "Find ∫ ln x dx. (Take f = ln x and g′ = 1.)",
        hint: "f′ = 1/x and g = x. Then ∫ f′g dx = ∫ 1 dx.",
        options: opts([
          { label: "x ln x − x + c", tag: "ok" },
          { label: "1/x + c", tag: "differentiated" },
          { label: "x ln x + c", tag: "forgot the second term" },
          { label: "(ln x)²/2 + c", tag: "treated ln x like x" }], sd + "6"),
        why: "∫ ln x dx = x ln x − ∫ x × (1/x) dx = <b>x ln x − x + c</b>. Check: the derivative is ln x + 1 − 1 = ln x ✓." }
    ];
  }

  function graph(pid, round, level) {
    if (level < 5) return "";
    const m = model(pid, round), TR = (q) => m.k * Math.log(m.b * q + 1), MR = (q) => m.a / (m.b * q + 1), hi = 10;
    return W.plot({ x: [0, hi], y: [0, Math.max(TR(hi), m.a) * 1.1], xl: "q", yl: "£",
      curves: [{ f: TR, label: "TR", lx: hi * 0.82, ly: TR(hi) * 1.06 }, { f: MR, color: W.TAN, label: "MR", lx: 0.5, ly: m.a * 0.95 }], yticks: [m.a] });
  }

  return {
    TITLE: "Total revenue by substitution",
    LOBBY: "Find total revenue from marginal revenue, using integration by substitution. The example from the lecture.",
    TASK: "Integrate marginal revenue to get total revenue: choose u, rewrite the integral, integrate, and fix the constant.",
    END: "TR = ∫ MR dq → u = bq + 1, du = b dq → (a/b)∫ (1/u) du = (a/b) ln u + c → TR(0) = 0 gives c = 0.",
    PRACTICE: "Good practice for Problem Set 8.",
    SETS, LECT, model, graph,
    EX: [{ key: "w", title: "Total revenue", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["TR = ∫MR", "du", "Rewrite", "Integrate", "Constant"], b: ["By parts"] }
  };
})();
