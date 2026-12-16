// Lecture 9: "Consumer and producer surplus". Inverse demand P = A − Bq, inverse supply P = C + kq².
// Equilibrium, then CS = ∫₀^q* (demand − P*) dq and PS = ∫₀^q* (P* − supply) dq.
// Round 0 is the lecture example (slide "Example: consumer and producer surplus").
window.BL = (function () {
  const W = window.WL, { num, poly, opts } = W;
  const LECT = { B: 2, C: 5, k: 1, q: 3 };
  // Each set: demand slope B, supply intercept C and curvature k, equilibrium quantity q (A follows). Whole-number CS and PS.
  const SETS = [
    { B: 6, C: 3, k: 1, q: 3 }, { B: 1, C: 4, k: 3, q: 2 }, { B: 2, C: 2, k: 3, q: 2 }, { B: 4, C: 1, k: 3, q: 2 },
    { B: 2, C: 10, k: 1, q: 3 }, { B: 1, C: 6, k: 3, q: 4 }, { B: 3, C: 2, k: 1, q: 6 }, { B: 6, C: 1, k: 1, q: 3 },
    { B: 2, C: 4, k: 3, q: 3 }, { B: 8, C: 3, k: 1, q: 3 }, { B: 2, C: 3, k: 6, q: 2 }, { B: 4, C: 6, k: 3, q: 2 },
    { B: 10, C: 2, k: 1, q: 3 }, { B: 2, C: 5, k: 1, q: 6 }
  ];
  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { B, C, k, q } = s;
    const P = C + k * q * q, A = P + B * q, CS = B * q * q / 2, PS = 2 * k * q * q * q / 3;
    const r2 = (A - C) / (k * q);                     // size of the negative root
    return { A, B, C, k, q, P, CS, PS, r2 };
  }

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { A, B, C, k, q, P } = m;
    const dem = poly([[A, 0], [-B, 1]], "q"), sup = poly([[C, 0], [k, 2]], "q");
    const intro = `In a market, inverse demand is <b>P = ${dem}</b> and inverse supply is <b>P = ${sup}</b>.`;
    const eq = (b2, c0) => poly([[k, 2], [b2, 1], [c0, 0]], "q") + " = 0";
    return [
      { title: "Where supply meets demand", intro, fact: `Equilibrium: ${eq(B, C - A)}`,
        q: "Set supply equal to demand and collect the terms on one side. Which equation do you get?",
        hint: `${sup} = ${dem}. Move everything to the left-hand side.`,
        options: opts([
          { label: eq(B, C - A), tag: "ok" },
          { label: eq(-B, C - A), tag: "sign of the demand slope" },
          { label: eq(B, A - C), tag: "sign of the constant" },
          { label: eq(-B, A + C), tag: "added the intercepts" }], sd + "1"),
        why: `${sup} = ${dem} ⇒ <b>${eq(B, C - A)}</b>.` },
      { title: "Equilibrium quantity and price", fact: `q* = ${q}, P* = ${num(P)}`,
        q: "Solve for the equilibrium quantity q* and price P*.",
        hint: `One root of ${eq(B, C - A)} is negative: a quantity cannot be negative. Then put q* into either curve.`,
        options: opts([
          { label: `q* = ${q}, P* = ${num(P)}`, tag: "ok" },
          { label: `q* = ${num(m.r2)}, P* = ${num(A + B * m.r2)}`, tag: "used the negative root" },
          { label: `q* = ${q}, P* = ${num(A + B * q)}`, tag: "used A + Bq for demand" },
          { label: `q* = ${q}, P* = ${num(C + k * q)}`, tag: "forgot to square q" }], sd + "2"),
        why: `The roots are q = ${q} and q = −${num(m.r2)}. Quantity must be positive, so <b>q* = ${q}</b>, and P* = ${C} + ${k === 1 ? "" : k}(${q})² = <b>${num(P)}</b>.` },
      { title: "Consumer surplus: the integrand", fact: `CS = ∫<sub>0</sub><sup>${q}</sup> (${dem} − ${num(P)}) dq`,
        q: "Consumer surplus is the area between the demand curve and the price. What do we integrate from 0 to q*?",
        hint: "Willingness to pay (the demand curve) minus what consumers actually pay (P*).",
        options: opts([
          { label: `${dem} − ${num(P)}`, tag: "ok" },
          { label: dem, tag: "forgot to subtract the price" },
          { label: `${num(P)} − (${dem})`, tag: "reversed" },
          { label: `${dem} − (${sup})`, tag: "subtracted the supply curve" }], sd + "3"),
        why: `CS = ∫<sub>0</sub><sup>${q}</sup> (<b>${dem} − ${num(P)}</b>) dq: the area below demand and above the price line.` },
      { title: "Consumer surplus", fact: `CS = ${num(m.CS)}`,
        q: "Work out the consumer surplus.",
        hint: `∫ (${poly([[A - P, 0], [-B, 1]], "q")}) dq = ${poly([[A - P, 1], [-B / 2, 2]], "q")}. Evaluate at q = ${q} and at 0.`,
        options: opts([
          { v: m.CS, label: `CS = ${num(m.CS)}`, tag: "ok" },
          { v: A * q - B * q * q / 2, label: `CS = ${num(A * q - B * q * q / 2)}`, tag: "forgot to subtract P*·q" },
          { v: m.PS, label: `CS = ${num(m.PS)}`, tag: "gave the producer surplus" },
          { v: 2 * m.CS, label: `CS = ${num(2 * m.CS)}`, tag: "forgot the ½" }], sd + "4", (v) => "CS = " + num(v)),
        why: `${num((A - P) * q)} − ${num(B * q * q / 2)} = <b>${num(m.CS)}</b>.` },
      { title: "Producer surplus", fact: `PS = ${num(m.PS)}`,
        q: "Producer surplus is ∫₀^q* (P* − supply) dq. Work it out.",
        hint: `∫ (${num(P)} − (${sup})) dq = ${poly([[P - C, 1], [-k / 3, 3]], "q")}. Evaluate at q = ${q}.`,
        options: opts([
          { v: m.PS, label: `PS = ${num(m.PS)}`, tag: "ok" },
          { v: m.CS, label: `PS = ${num(m.CS)}`, tag: "gave the consumer surplus" },
          { v: (P - C) * q, label: `PS = ${num((P - C) * q)}`, tag: "forgot the −kq³/3 term" },
          { v: (P - C) * q + k * q * q * q / 3, label: `PS = ${num((P - C) * q + k * q * q * q / 3)}`, tag: "added the q³ term" }], sd + "5", (v) => "PS = " + num(v)),
        why: `${num((P - C) * q)} − ${num(k * q * q * q / 3)} = <b>${num(m.PS)}</b>: the area above supply and below the price.` }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round);
    return [
      { title: "Bonus: total surplus", intro: `CS = ${num(m.CS)} and PS = ${num(m.PS)}.`,
        q: "What is total surplus, the gain from trade in this market?",
        hint: "Add the two areas.",
        options: opts([
          { v: m.CS + m.PS, label: num(m.CS + m.PS), tag: "ok" },
          { v: Math.abs(m.PS - m.CS), label: num(Math.abs(m.PS - m.CS)), tag: "subtracted" },
          { v: m.P * m.q, label: num(m.P * m.q), tag: "gave total spending" },
          { v: m.CS * m.PS, label: num(m.CS * m.PS), tag: "multiplied" }], sd + "6", (v) => num(v)),
        why: `Total surplus = ${num(m.CS)} + ${num(m.PS)} = <b>${num(m.CS + m.PS)}</b>: the area between demand and supply up to q*.` }
    ];
  }

  function graph(pid, round, level) {
    const m = model(pid, round), D = (x) => m.A - m.B * x, S = (x) => m.C + m.k * x * x, hi = m.q * 1.6;
    const spec = { x: [0, hi], y: [0, m.A * 1.08], xl: "q", yl: "P", curves: [{ f: D, label: "D", lx: hi * 0.9, ly: D(hi * 0.9) + m.A * 0.06 }, { f: S, color: W.TAN, label: "S", lx: Math.min(hi * 0.9, Math.sqrt((m.A - m.C) / m.k)) , ly: Math.min(m.A, S(hi * 0.9)) }], shade: [], points: [], guides: [], xticks: [], yticks: [m.A] };
    if (level >= 2) { spec.points.push({ x: m.q, y: m.P, label: "E" }); spec.guides.push({ x: m.q, y: m.P }); spec.xticks.push(m.q); spec.yticks.push(m.P); }
    if (level >= 4) spec.shade.push({ top: D, bottom: () => m.P, a: 0, b: m.q, color: "#C9A9AE", label: "CS", lx: m.q / 3, ly: m.P + (m.A - m.P) / 3 });
    if (level >= 5) spec.shade.push({ top: () => m.P, bottom: S, a: 0, b: m.q, label: "PS", lx: m.q / 3, ly: (m.P + m.C) / 2 });
    return W.plot(spec);
  }

  return {
    TITLE: "Consumer and producer surplus",
    LOBBY: "Find the market equilibrium, then consumer and producer surplus as areas, with definite integrals. The example from the lecture.",
    TASK: "Find the equilibrium, then consumer surplus and producer surplus as definite integrals.",
    END: "Supply = demand gives q* (the positive root) and P* → CS = ∫₀^q* (demand − P*) dq → PS = ∫₀^q* (P* − supply) dq.",
    PRACTICE: "Good practice for Problem Set 9.",
    SETS, LECT, model, graph,
    EX: [{ key: "w", title: "Market surplus", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["Equilibrium equation", "q* and P*", "CS integrand", "CS", "PS"], b: ["Total surplus"] }
  };
})();
