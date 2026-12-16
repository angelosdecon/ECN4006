// Lecture 5: "Utility maximisation with the Lagrange method". U = αx₁x₂ + βx₁, prices p₁, p₂, income M.
// FOCs: αx₂ + β − λp₁ = 0, αx₁ − λp₂ = 0, M − p₁x₁ − p₂x₂ = 0.
// Round 0 is the lecture example (slide "Economic application II: utility maximisation").
window.BL = (function () {
  const W = window.WL, { num, opts } = W;
  const LECT = { al: 2, be: 3, p1: 1, p2: 2, M: 83 };
  const SETS = [
    { al: 2, be: 4, p1: 1, p2: 1, M: 52 }, { al: 2, be: 6, p1: 1, p2: 4, M: 92 }, { al: 2, be: 4, p1: 1, p2: 3, M: 66 },
    { al: 2, be: 4, p1: 1, p2: 1, M: 42 }, { al: 2, be: 4, p1: 3, p2: 2, M: 164 }, { al: 2, be: 6, p1: 2, p2: 4, M: 252 },
    { al: 1, be: 4, p1: 1, p2: 3, M: 102 }, { al: 1, be: 4, p1: 1, p2: 2, M: 128 }, { al: 2, be: 4, p1: 3, p2: 4, M: 88 },
    { al: 1, be: 4, p1: 1, p2: 2, M: 148 }, { al: 1, be: 2, p1: 2, p2: 2, M: 44 }, { al: 2, be: 3, p1: 3, p2: 4, M: 126 },
    { al: 1, be: 6, p1: 1, p2: 3, M: 48 }, { al: 1, be: 3, p1: 1, p2: 4, M: 92 }
  ];
  const X = (k) => `x<sub>${k}</sub>`;
  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { al, be, p1, p2, M } = s;
    const x2 = (M - p2 * be / al) / (2 * p2), x1 = (M - p2 * x2) / p1, lam = al * x1 / p2;
    return { al, be, p1, p2, M, x1, x2, lam, U: al * x1 * x2 + be * x1 };
  }
  const c = (k, v) => (Math.abs(k - 1) < 1e-9 ? v : num(k) + v);           // 1x → x
  const lin = (a, b, v1, v2) => `${c(a, v1)} + ${c(b, v2)}`;

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { al, be, p1, p2, M, x1, x2, lam } = m;
    const Us = `U = ${c(al, X(1) + X(2))} + ${c(be, X(1))}`;
    const intro = `A consumer has utility <b>${Us}</b>. Good 1 costs £${p1}, good 2 costs £${p2}, and income is £${M}.`;
    const lamS = al === p2 ? `λ = ${X(1)}` : `λ = ${c(al / p2, X(1))}`;
    return [
      { title: "The budget constraint", intro, fact: `Budget: ${lin(p1, p2, X(1), X(2))} = ${M}`,
        q: "Write down the budget constraint.",
        hint: "Spending on each good is price × quantity; total spending equals income.",
        options: opts([
          { label: `${lin(p1, p2, X(1), X(2))} = ${M}`, tag: "ok" },
          { label: `${lin(p2, p1, X(1), X(2))} = ${M}`, tag: "prices swapped" },
          { label: `${X(1)} + ${X(2)} = ${M}`, tag: "ignored the prices" },
          { label: `${lin(p1, p2, X(1), X(2))} = 0`, tag: "left out income" },
          { label: `${c(p1, X(1))} = ${M}`, tag: "forgot good 2" },
          { label: `${lin(p1, p2, X(1), X(2))} = ${M + 1}`, tag: "other" }], sd + "1"),
        why: `Spending ${p1 === 1 ? "" : p1}${X(1)} on good 1 plus ${p2}${X(2)} on good 2 must equal income: <b>${lin(p1, p2, X(1), X(2))} = ${M}</b>.` },
      { title: "∂𝓛/∂x₁", fact: `∂𝓛/∂${X(1)} = ${c(al, X(2))} + ${be} − ${c(p1, "λ")} = 0`,
        q: `The Lagrangian is 𝓛 = ${c(al, X(1) + X(2))} + ${c(be, X(1))} + λ(${M} − ${lin(p1, p2, X(1), X(2))}). Find ∂𝓛/∂${X(1)}.`,
        hint: `Differentiate with respect to ${X(1)} only; λ multiplies the whole bracket.`,
        options: opts([
          { label: `${c(al, X(2))} + ${be} − ${c(p1, "λ")}`, tag: "ok" },
          { label: `${c(al, X(2))} − ${c(p1, "λ")}`, tag: "dropped the β term" },
          { label: `${c(al, X(2))} + ${be} − ${c(p2, "λ")}`, tag: "wrong price" },
          { label: `${c(al, X(1))} + ${be} − ${c(p1, "λ")}`, tag: "wrong variable" },
          { label: `${c(al, X(2))} + ${be} + ${c(p1, "λ")}`, tag: "sign of λ" }], sd + "2"),
        why: `${c(al, X(1) + X(2))} → ${c(al, X(2))}; ${c(be, X(1))} → ${be}; λ(${M} − ${c(p1, X(1))} − …) → −${c(p1, "λ")}. So ∂𝓛/∂${X(1)} = <b>${c(al, X(2))} + ${be} − ${c(p1, "λ")}</b>.` },
      { title: "λ from ∂𝓛/∂x₂ = 0", fact: lamS,
        q: `∂𝓛/∂${X(2)} = ${c(al, X(1))} − ${c(p2, "λ")} = 0. What does this give for λ?`,
        hint: `Move ${c(p2, "λ")} to the other side and divide by ${p2}.`,
        options: opts([
          { label: lamS, tag: "ok" },
          { label: `λ = ${c(al, X(1))}`, tag: "forgot to divide by the price" },
          { label: `λ = ${c(al / p2, X(2))}`, tag: "wrong variable" },
          { label: `λ = ${c(al * p2, X(1))}`, tag: "multiplied by the price" },
          { label: `λ = ${c(p2 / al, X(1))}`, tag: "divided the wrong way" },
          { label: `λ = ${c(al / p2 + 1, X(1))}`, tag: "arithmetic slip" }], sd + "3"),
        why: `${c(al, X(1))} = ${c(p2, "λ")}, so <b>${lamS}</b>. λ is the marginal utility of an extra £1.` },
      { title: "Quantity of good 2", fact: `${X(2)}* = ${num(x2)}`,
        q: `Put λ into ∂𝓛/∂${X(1)} = 0 to link ${X(1)} and ${X(2)}, then use the budget constraint. What is ${X(2)}*?`,
        hint: `${c(al, X(2))} + ${be} = ${c(p1, "")}λ gives ${X(1)} in terms of ${X(2)}. Substitute into ${lin(p1, p2, X(1), X(2))} = ${M}.`,
        options: opts([
          { v: x2, label: `${X(2)}* = ${num(x2)}`, tag: "ok" },
          { v: M / (2 * p2), label: `${X(2)}* = ${num(M / (2 * p2))}`, tag: "ignored the β term" },
          { v: 2 * x2, label: `${X(2)}* = ${num(2 * x2)}`, tag: "forgot to halve" },
          { v: x1, label: `${X(2)}* = ${num(x1)}`, tag: "gave x₁" }], sd + "4", (v) => `${X(2)}* = ${num(v)}`),
        why: `${X(1)} = ${p2 === p1 ? "" : num(p2 / p1)}(${X(2)} + ${num(be / al)}). In the budget: ${p2}${X(2)} + ${num(p2 * be / al)} + ${p2}${X(2)} = ${M}, so ${X(2)}* = <b>${num(x2)}</b>.` },
      { title: "Quantity of good 1", fact: `${X(1)}* = ${num(x1)}`,
        q: `With ${X(2)}* = ${num(x2)}, what is ${X(1)}*?`,
        hint: `Use the budget: ${c(p1, X(1))} = ${M} − ${p2} × ${num(x2)}.`,
        options: opts([
          { v: x1, label: `${X(1)}* = ${num(x1)}`, tag: "ok" },
          { v: M - x2, label: `${X(1)}* = ${num(M - x2)}`, tag: "ignored the price of good 2" },
          { v: x2 + be / al, label: `${X(1)}* = ${num(x2 + be / al)}`, tag: "forgot the price ratio" },
          { v: (M - p2 * x2) * p1, label: `${X(1)}* = ${num((M - p2 * x2) * p1)}`, tag: "multiplied by p₁" }], sd + "5", (v) => `${X(1)}* = ${num(v)}`),
        why: `${c(p1, X(1))} = ${M} − ${num(p2 * x2)} = ${num(M - p2 * x2)}, so ${X(1)}* = <b>${num(x1)}</b>. Check: ${p1} × ${num(x1)} + ${p2} × ${num(x2)} = ${M} ✓.` },
      { title: "What λ means", fact: `λ* = ${num(lam)}`,
        q: `Here λ* = ${num(lam)}. What does it tell us?`,
        hint: "λ measures how much the maximised objective changes when the constraint is relaxed by one unit.",
        options: opts([
          { label: `£1 more income raises maximum utility by about ${num(lam)}`, tag: "ok" },
          { label: `Good 1 costs £${num(lam)}`, tag: "λ is a price" },
          { label: `Maximum utility is ${num(lam)}`, tag: "λ is utility" },
          { label: `The consumer buys ${num(lam)} more of good 1 with £1 more`, tag: "λ is a quantity" }], sd + "6"),
        why: `λ* = ${lamS.replace("λ = ", "")} = ${num(lam)}: the marginal utility of income. If income rose from £${M} to £${M + 1}, maximum utility would rise by about <b>${num(lam)}</b>.` }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round);
    return [
      { title: "Bonus: maximum utility", intro: `The consumer buys ${num(m.x1)} of good 1 and ${num(m.x2)} of good 2.`,
        q: "What is the maximum level of utility?",
        hint: `U = ${m.al === 1 ? "" : m.al}x₁x₂ + ${m.be}x₁ at the optimum.`,
        options: opts([
          { v: m.U, label: num(m.U), tag: "ok" },
          { v: m.al * m.x1 * m.x2, label: num(m.al * m.x1 * m.x2), tag: "forgot the βx₁ term" },
          { v: m.lam, label: num(m.lam), tag: "gave λ" },
          { v: m.U + m.be * m.x2, label: num(m.U + m.be * m.x2), tag: "used x₂ in the β term" }], sd + "7", (v) => num(v)),
        why: `U* = ${m.al} × ${num(m.x1)} × ${num(m.x2)} + ${m.be} × ${num(m.x1)} = <b>${num(m.U)}</b>.` }
    ];
  }

  function graph(pid, round, level) {
    if (level < 1) return "";
    const m = model(pid, round), xm = m.M / m.p1, ym = m.M / m.p2;
    const spec = { x: [0, xm * 1.08], y: [0, ym * 1.12], xl: "x₁", yl: "x₂", curves: [{ f: (u) => (m.M - m.p1 * u) / m.p2, from: 0, to: xm }], points: [], guides: [], xticks: [xm], yticks: [ym] };
    if (level >= 5) { spec.points.push({ x: m.x1, y: m.x2, label: "optimum" }); spec.guides.push({ x: m.x1, y: m.x2 }); spec.xticks.push(m.x1); spec.yticks.push(m.x2); }
    if (level >= 5) spec.curves.push({ f: (u) => (m.U - m.be * u) / (m.al * u), from: m.x1 * 0.35, to: xm * 1.08, color: W.TAN });
    return W.plot(spec);
  }

  return {
    TITLE: "Utility maximisation with the Lagrange method",
    LOBBY: "A consumer spends a budget on two goods: the Lagrange method, step by step. The example from the lecture.",
    TASK: "Write the budget constraint, take the first-order conditions, solve for the two quantities and interpret λ.",
    END: "Budget p₁x₁ + p₂x₂ = M → 𝓛 = U + λ(M − p₁x₁ − p₂x₂) → set the three partial derivatives to 0 → eliminate λ → use the budget → λ* = extra utility from £1 more income.",
    PRACTICE: "Good practice for Problem Set 5.",
    SETS, LECT, model, graph,
    EX: [{ key: "w", title: "Utility maximisation", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["Budget", "∂𝓛/∂x₁", "λ", "x₂*", "x₁*", "Meaning of λ"], b: ["Max utility"] }
  };
})();
