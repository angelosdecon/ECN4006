// Lecture 3: "Two-product profit maximisation". A firm chooses outputs Q1 and Q2 to maximise
// π = aQ1 − bQ1² + cQ1Q2 − dQ2² + eQ2 − F. First-order conditions, then the second-order conditions.
// Round 0 is the lecture example (slide "Economic applications: profit maximisation").
window.BL = (function () {
  const W = window.WL, { num, opts } = W;
  // Each set: own-price curvature b, d, interaction c (with 4bd > c², so a maximum), optimum (Q1, Q2), fixed cost F.
  const LECT = { b: 2, c: 4, d: 4, Q1: 40, Q2: 24, F: 14 };
  const SETS = [
    { b: 2, c: 1, d: 3, Q1: 20, Q2: 24, F: 10 }, { b: 1, c: 2, d: 2, Q1: 25, Q2: 22, F: 8 }, { b: 2, c: 2, d: 2, Q1: 20, Q2: 24, F: 12 },
    { b: 3, c: 1, d: 3, Q1: 20, Q2: 22, F: 20 }, { b: 1, c: 1, d: 2, Q1: 25, Q2: 28, F: 5 }, { b: 1, c: 1, d: 3, Q1: 15, Q2: 18, F: 7 },
    { b: 3, c: 3, d: 3, Q1: 25, Q2: 26, F: 15 }, { b: 2, c: 4, d: 3, Q1: 15, Q2: 12, F: 6 }, { b: 2, c: 1, d: 4, Q1: 25, Q2: 22, F: 10 },
    { b: 3, c: 1, d: 1, Q1: 20, Q2: 24, F: 9 }, { b: 1, c: 1, d: 2, Q1: 35, Q2: 24, F: 11 }, { b: 2, c: 3, d: 4, Q1: 5, Q2: 6, F: 4 },
    { b: 1, c: 3, d: 3, Q1: 30, Q2: 16, F: 8 }, { b: 1, c: 1, d: 2, Q1: 20, Q2: 6, F: 3 }
  ];
  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { b, c, d, Q1, Q2, F } = s;
    const a = 2 * b * Q1 - c * Q2, e = 2 * d * Q2 - c * Q1;
    const pi = a * Q1 - b * Q1 * Q1 + c * Q1 * Q2 - d * Q2 * Q2 + e * Q2 - F;
    return { a, b, c, d, e, F, Q1, Q2, pi };
  }
  const Q = (k) => `Q<sub>${k}</sub>`;
  const term = (coef, v, first) => { if (!coef) return ""; const a = Math.abs(coef), body = (a === 1 && v ? "" : num(a)) + v; return first ? (coef < 0 ? "−" : "") + body : ` ${coef < 0 ? "−" : "+"} ${body}`; };
  const expr = (list) => { let s = "", first = true; for (const [c, v] of list) { if (!c) continue; s += term(c, v, first); first = false; } return s || "0"; };

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { a, b, c, d, e, F, Q1, Q2 } = m;
    const piS = expr([[a, Q(1)], [-b, Q(1) + "²"], [c, Q(1) + Q(2)], [-d, Q(2) + "²"], [e, Q(2)], [-F, ""]]);
    const intro = `A price-taking firm sells two goods. Its profit is<br><b>π = ${piS}</b>.`;
    const p1 = expr([[a, ""], [-2 * b, Q(1)], [c, Q(2)]]), p2 = expr([[c, Q(1)], [-2 * d, Q(2)], [e, ""]]);
    const h11 = -2 * b, h22 = -2 * d, h12 = c, det = h11 * h22, cc = c * c;
    return [
      { title: "∂π/∂Q₁", intro, fact: `∂π/∂${Q(1)} = ${p1}`,
        q: `Find the partial derivative of profit with respect to ${Q(1)}.`,
        hint: `Treat ${Q(2)} as a constant. ${num(c)}${Q(1)}${Q(2)} differentiates to ${num(c)}${Q(2)}; terms with only ${Q(2)} disappear.`,
        options: opts([
          { label: `${p1}`, tag: "ok" },
          { label: expr([[a, ""], [-b, Q(1)], [c, Q(2)]]), tag: "forgot the ×2 on the squared term" },
          { label: expr([[a, ""], [-2 * b, Q(1)]]), tag: "dropped the cross term" },
          { label: expr([[a, ""], [-2 * b, Q(1)], [c, Q(1) + Q(2)]]), tag: "left Q₁ in the cross term" }], sd + "1"),
        why: `${num(a)}${Q(1)} → ${num(a)}; −${num(b)}${Q(1)}² → −${num(2 * b)}${Q(1)}; ${num(c)}${Q(1)}${Q(2)} → ${num(c)}${Q(2)}; the rest → 0. So ∂π/∂${Q(1)} = <b>${p1}</b>.` },
      { title: "∂π/∂Q₂", fact: `∂π/∂${Q(2)} = ${p2}`,
        q: `Now the partial derivative with respect to ${Q(2)}.`,
        hint: `Treat ${Q(1)} as a constant this time.`,
        options: opts([
          { label: p2, tag: "ok" },
          { label: expr([[c, Q(1)], [-d, Q(2)], [e, ""]]), tag: "forgot the ×2 on the squared term" },
          { label: expr([[-2 * d, Q(2)], [e, ""]]), tag: "dropped the cross term" },
          { label: expr([[c, Q(1)], [-2 * d, Q(2)]]), tag: "dropped the constant" }], sd + "2"),
        why: `${num(c)}${Q(1)}${Q(2)} → ${num(c)}${Q(1)}; −${num(d)}${Q(2)}² → −${num(2 * d)}${Q(2)}; ${num(e)}${Q(2)} → ${num(e)}. So ∂π/∂${Q(2)} = <b>${p2}</b>.` },
      { title: "Solve the first-order conditions", fact: `(${Q(1)}, ${Q(2)}) = (${Q1}, ${Q2})`,
        q: `Set both derivatives to zero and solve. Which outputs satisfy the first-order conditions?`,
        hint: `From the first condition, ${Q(1)} = (${num(a)} + ${num(c)}${Q(2)}) ÷ ${num(2 * b)}. Substitute into the second and solve for ${Q(2)}.`,
        options: opts([
          { label: `(${Q(1)}, ${Q(2)}) = (${Q1}, ${Q2})`, tag: "ok" },
          { label: `(${Q(1)}, ${Q(2)}) = (${Q2}, ${Q1})`, tag: "swapped Q₁ and Q₂" },
          { label: `(${Q(1)}, ${Q(2)}) = (${num(a / (2 * b))}, 0)`, tag: "stopped half way (set Q₂ = 0)" },
          { label: `(${Q(1)}, ${Q(2)}) = (−${Q1}, −${Q2})`, tag: "sign slip" },
          { label: `(${Q(1)}, ${Q(2)}) = (${Q1}, ${Q2 + 2})`, tag: "arithmetic slip" }], sd + "3"),
        why: `Solving ${p1} = 0 and ${p2} = 0 together gives <b>${Q(1)} = ${Q1}, ${Q(2)} = ${Q2}</b>. Check: ${num(a)} − ${num(2 * b * Q1)} + ${num(c * Q2)} = 0 ✓.` },
      { title: "Second derivatives", fact: `π₁₁ = ${num(h11)}, π₂₂ = ${num(h22)}, π₁₂ = ${num(h12)}`,
        q: "Find the second partial derivatives π₁₁, π₂₂ and the cross partial π₁₂.",
        hint: `Differentiate ∂π/∂${Q(1)} again with respect to ${Q(1)} (and then ${Q(2)}), and ∂π/∂${Q(2)} with respect to ${Q(2)}.`,
        options: opts([
          { label: `π₁₁ = ${num(h11)}, π₂₂ = ${num(h22)}, π₁₂ = ${num(h12)}`, tag: "ok" },
          { label: `π₁₁ = ${num(-b)}, π₂₂ = ${num(-d)}, π₁₂ = ${num(h12)}`, tag: "forgot the ×2" },
          { label: `π₁₁ = ${num(h11)}, π₂₂ = ${num(h22)}, π₁₂ = 0`, tag: "missed the cross partial" },
          { label: `π₁₁ = ${num(-h11)}, π₂₂ = ${num(-h22)}, π₁₂ = ${num(h12)}`, tag: "sign slip" }], sd + "4"),
        why: `π₁₁ = <b>${num(h11)}</b>, π₂₂ = <b>${num(h22)}</b>, π₁₂ = <b>${num(h12)}</b> (the coefficient of ${Q(2)} in ∂π/∂${Q(1)}).` },
      { title: "Second-order conditions", fact: `π₁₁π₂₂ = ${det} > π₁₂² = ${cc}: a maximum`,
        q: `Is (${Q1}, ${Q2}) a maximum? Check π₁₁, π₂₂ and π₁₁π₂₂ against (π₁₂)².`,
        hint: "For a maximum: π₁₁ < 0, π₂₂ < 0 and π₁₁π₂₂ > (π₁₂)².",
        options: opts([
          { label: `Yes: both negative and ${det} > ${cc}, so a maximum`, tag: "ok" },
          { label: `Yes: π₁₁ < 0 is enough`, tag: "incomplete check" },
          { label: `No: ${det} > ${cc} means a minimum`, tag: "rule reversed" },
          { label: `No: it is a saddle point`, tag: "saddle point" }], sd + "5"),
        why: `π₁₁ = ${num(h11)} < 0, π₂₂ = ${num(h22)} < 0 and π₁₁π₂₂ = ${det} > (π₁₂)² = ${cc}. All three hold: <b>profit is maximised</b> at (${Q1}, ${Q2}).`,
        tips: { "incomplete check": "With two variables you need all three conditions: the surface must curve down in every direction, not just along Q₁." } }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round);
    return [
      { title: "Bonus: maximum profit", intro: `The firm produces ${m.Q1} units of good 1 and ${m.Q2} units of good 2.`,
        q: `What is the maximum profit?`,
        hint: `Substitute ${Q(1)} = ${m.Q1} and ${Q(2)} = ${m.Q2} into π, term by term.`,
        options: opts([
          { v: m.pi, label: num(m.pi), tag: "ok" },
          { v: m.pi + m.F, label: num(m.pi + m.F), tag: "forgot the fixed cost" },
          { v: m.pi - 2 * m.c * m.Q1 * m.Q2, label: num(m.pi - 2 * m.c * m.Q1 * m.Q2), tag: "sign of the cross term" },
          { v: m.pi + 2 * m.d * m.Q2 * m.Q2, label: num(m.pi + 2 * m.d * m.Q2 * m.Q2), tag: "sign of a squared term" }], sd + "6", (v) => num(v)),
        why: `π = ${num(m.a * m.Q1)} − ${num(m.b * m.Q1 * m.Q1)} + ${num(m.c * m.Q1 * m.Q2)} − ${num(m.d * m.Q2 * m.Q2)} + ${num(m.e * m.Q2)} − ${m.F} = <b>${num(m.pi)}</b>.` }
    ];
  }

  return {
    TITLE: "Two-product profit maximisation",
    LOBBY: "A firm chooses how much of two goods to produce: first-order and second-order conditions, step by step. The example from the lecture.",
    TASK: "Find the outputs that maximise profit, and check that they give a maximum.",
    END: "Set ∂π/∂Q₁ = ∂π/∂Q₂ = 0 and solve together → check π₁₁ < 0, π₂₂ < 0 and π₁₁π₂₂ > (π₁₂)² → substitute for maximum profit.",
    PRACTICE: "Good practice for Problem Set 3.",
    SETS, LECT, model,
    EX: [{ key: "w", title: "Profit maximisation", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["∂π/∂Q₁", "∂π/∂Q₂", "Solve FOCs", "Second derivatives", "SOCs"], b: ["Max profit"] }
  };
})();
