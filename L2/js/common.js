// Lecture 2: "A firm's inputs". Marginal products and returns to scale of a Cobb–Douglas production function Q = A·K^e·L^e.
// (The dK, dL values in the sets are unused here; the total-differential version is Lecture 4.) Round 0 is the lecture's production function, Q = 3K^0.4 L^0.4, at K = L = 32
// (slide "Example: a firm's inputs"); later rounds use the sets below (powers chosen so every number is clean).
window.BL = (function () {
  const W = window.WL, { num, opts } = W;
  const LECT = { A: 3, e: 0.4, K: 32, L: 32, dK: 2, dL: -1 };
  const SETS = [
    { A: 2, e: 0.4, K: 32, L: 32, dK: 3, dL: -1 }, { A: 4, e: 0.4, K: 32, L: 32, dK: 1, dL: -2 },
    { A: 5, e: 0.4, K: 32, L: 32, dK: 2, dL: 1 }, { A: 3, e: 0.4, K: 243, L: 243, dK: 5, dL: -2 },
    { A: 2, e: 0.5, K: 16, L: 25, dK: 2, dL: -1 }, { A: 3, e: 0.5, K: 9, L: 25, dK: 1, dL: -2 },
    { A: 4, e: 0.5, K: 16, L: 25, dK: -1, dL: 2 }, { A: 2, e: 0.5, K: 4, L: 25, dK: 1, dL: -4 },
    { A: 3, e: 0.5, K: 4, L: 16, dK: 2, dL: -2 }, { A: 4, e: 0.5, K: 9, L: 36, dK: 3, dL: -2 },
    { A: 5, e: 0.5, K: 4, L: 16, dK: -2, dL: 4 }, { A: 4, e: 0.5, K: 25, L: 64, dK: 2, dL: -1 },
    { A: 2, e: 0.6, K: 32, L: 32, dK: 2, dL: -1 }, { A: 5, e: 0.6, K: 32, L: 32, dK: -1, dL: 3 }
  ];

  const pw = (x, p) => Math.round(Math.pow(x, p) * 1e6) / 1e6;
  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { A, e, K, L, dK, dL } = s;
    const Ke = pw(K, e), Le = pw(L, e), K1 = pw(K, 1 - e), L1 = pw(L, 1 - e);
    const Q = A * Ke * Le, MPK = e * Q / K, MPL = e * Q / L, dQ = MPK * dK + MPL * dL;
    const exact = A * Math.pow(K + dK, e) * Math.pow(L + dL, e) - Q, r = 2 * e;
    return { A, e, K, L, dK, dL, Ke, Le, K1, L1, Q, MPK, MPL, dQ, exact, r };
  }
  const sup = (p) => `<sup>${num(p)}</sup>`;
  const ch = (d, what) => (d > 0 ? `adds ${d} unit${d === 1 ? "" : "s"} of ${what}` : `cuts ${what} by ${-d} unit${d === -1 ? "" : "s"}`);

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { A, e, K, L, dK, dL } = m, c = e * A, e1 = e - 1;
    const Qs = `Q = ${A}K${sup(e)}L${sup(e)}`;
    const intro = `A firm's output is <b>${Qs}</b> (capital K, labour L). It uses K = ${K} and L = ${L}.`;
    const powHint = `${K}${sup(e)} = ${num(m.Ke)} and ${K}${sup(1 - e)} = ${num(m.K1)}` + (L !== K ? `; ${L}${sup(e)} = ${num(m.Le)} and ${L}${sup(1 - e)} = ${num(m.L1)}` : "");
    const ret = m.r < 1 ? "decreasing" : m.r > 1 ? "increasing" : "constant";
    const retOther = m.r < 1 ? "increasing" : m.r > 1 ? "decreasing" : "increasing";
    return [
      { title: "Marginal product of capital", intro, fact: `MPK = ${num(c)}K${sup(e1)}L${sup(e)}`,
        q: "Find the marginal product of capital, MPK = ∂Q/∂K.",
        hint: "Treat L as a constant. Bring the power of K down and lower it by 1.",
        options: opts([
          { label: `MPK = ${num(c)}K${sup(e1)}L${sup(e)}`, tag: "ok" },
          { label: `MPK = ${num(c)}K${sup(e)}L${sup(e)}`, tag: "did not lower the power" },
          { label: `MPK = ${A}K${sup(e1)}L${sup(e)}`, tag: "forgot to multiply by the power" },
          { label: `MPK = ${num(c)}K${sup(e1)}L${sup(e1)}`, tag: "differentiated L as well" }], sd + "1"),
        why: `Hold L fixed and bring down the power of K: ${num(e)} × ${A} = ${num(c)}, and the power falls to ${num(e)} − 1 = ${num(e1)}. So MPK = <b>${num(c)}K${sup(e1)}L${sup(e)}</b>. In the same way, MPL = ${num(c)}K${sup(e)}L${sup(e1)}.`,
        tips: { "differentiated L as well": "A partial derivative changes only one variable: L is held constant, so its power stays the same." } },
      { title: "Output now", fact: `Q(${K}, ${L}) = ${num(m.Q)}`,
        q: `How much does the firm produce at K = ${K}, L = ${L}?`,
        hint: `Use ${powHint}.`,
        options: opts([
          { v: m.Q, label: num(m.Q), tag: "ok" },
          { v: A * m.Ke, label: num(A * m.Ke), tag: "used only one input" },
          { v: m.Ke * m.Le, label: num(m.Ke * m.Le), tag: "forgot the constant A" },
          { v: A * (m.Ke + m.Le), label: num(A * (m.Ke + m.Le)), tag: "added instead of multiplied" }], sd + "2", (v) => num(v)),
        why: `Q = ${A} × ${num(m.Ke)} × ${num(m.Le)} = <b>${num(m.Q)}</b>.` },
      { title: "MPK at this point", fact: `MPK = ${num(m.MPK)}`,
        q: `What is the marginal product of capital at K = ${K}, L = ${L}?`,
        hint: `MPK = ${num(c)} × L${sup(e)} ÷ K${sup(1 - e)}. Use ${powHint}.`,
        options: opts([
          { v: m.MPK, label: num(m.MPK), tag: "ok" },
          { v: c, label: num(c), tag: "forgot the powers of K and L" },
          { v: c * m.Le, label: num(c * m.Le), tag: "forgot to divide by K to the power" },
          { v: m.Q / K, label: num(m.Q / K), tag: "forgot the exponent in front" }], sd + "3", (v) => num(v)),
        why: `MPK = ${num(c)} × ${num(m.Le)} ÷ ${num(m.K1)} = <b>${num(m.MPK)}</b>. One more unit of capital adds about ${num(m.MPK)} units of output.`,
        tips: { "forgot to divide by K to the power": `K${sup(e1)} means 1 ÷ K${sup(1 - e)}: divide by ${num(m.K1)}.` } },
      { title: "MPL at this point", fact: `MPL = ${num(m.MPL)}`,
        q: `And the marginal product of labour at K = ${K}, L = ${L}?`,
        hint: `MPL = ${num(c)}K${sup(e)}L${sup(e1)} = ${num(c)} × K${sup(e)} ÷ L${sup(1 - e)}.`,
        options: opts([
          { v: m.MPL, label: num(m.MPL), tag: "ok" },
          { v: c, label: num(c), tag: "forgot the powers of K and L" },
          { v: c * m.Ke, label: num(c * m.Ke), tag: "forgot to divide by L to the power" },
          { v: m.Q / L, label: num(m.Q / L), tag: "forgot the exponent in front" }], sd + "4", (v) => num(v)),
        why: `MPL = ${num(c)} × ${num(m.Ke)} ÷ ${num(m.L1)} = <b>${num(m.MPL)}</b>.` },
      { title: "Returns to scale", fact: `Homogeneous of degree ${num(m.r)}: ${ret} returns to scale`,
        q: `Multiply both inputs by λ. Q is homogeneous of degree r. What is r, and what returns to scale does that mean?`,
        hint: `${A}(λK)${sup(e)}(λL)${sup(e)} = λ<sup>?</sup> × ${A}K${sup(e)}L${sup(e)}. Add the powers of λ; r < 1 means decreasing returns.`,
        options: opts([
          { label: `r = ${num(m.r)}: ${ret} returns`, tag: "ok" },
          { label: `r = ${num(e * e)}: ${e * e < 1 ? "decreasing" : "increasing"} returns`, tag: "multiplied the powers" },
          { label: `r = ${num(m.r)}: ${retOther} returns`, tag: "rule reversed" },
          { label: m.r === 1 ? `r = 2: increasing returns` : `r = 1: constant returns`, tag: "assumed constant returns" }], sd + "6"),
        why: `λ${sup(e)} × λ${sup(e)} = λ${sup(m.r)}, so r = <b>${num(m.r)}</b>: doubling both inputs ${m.r < 1 ? "less than doubles" : m.r > 1 ? "more than doubles" : "exactly doubles"} output, i.e. <b>${ret} returns to scale</b>.`,
        tips: { "multiplied the powers": "λ<sup>a</sup> × λ<sup>b</sup> = λ<sup>a+b</sup>: powers add." } }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { A, e } = m, c2 = e * (e - 1) * A;
    return [
      { title: "Bonus: diminishing returns to capital", intro: `MPK = ${num(e * A)}K${sup(e - 1)}L${sup(e)}.`,
        q: "Differentiate MPK again with respect to K. Is the marginal product of capital diminishing?",
        hint: `Bring down the power ${num(e - 1)} and lower it by 1. A negative second derivative means MPK falls as K rises.`,
        options: opts([
          { label: `∂²Q/∂K² = ${num(c2)}K${sup(e - 2)}L${sup(e)} < 0: yes, diminishing`, tag: "ok" },
          { label: `∂²Q/∂K² = ${num(-c2)}K${sup(e - 2)}L${sup(e)} > 0: no, increasing`, tag: "sign of the power" },
          { label: `∂²Q/∂K² = ${num(c2)}K${sup(e - 2)}L${sup(e - 1)} < 0: yes, diminishing`, tag: "differentiated L as well" },
          { label: "It depends on the returns to scale", tag: "confused with returns to scale" }], sd + "7"),
        why: `${num(e - 1)} × ${num(e * A)} = ${num(c2)}, and K, L are positive, so ∂²Q/∂K² < 0: each extra unit of capital adds <b>less</b> output than the one before (diminishing marginal product), even though returns to scale are about changing <i>both</i> inputs.` }
    ];
  }

  return {
    TITLE: "A firm's inputs",
    LOBBY: "Marginal products and returns to scale of a production function: the example from the lecture.",
    TASK: "Find MPK and MPL at the firm's inputs, and identify the returns to scale.",
    END: "MPK = ∂Q/∂K and MPL = ∂Q/∂L (hold the other input fixed) → evaluate at the point → powers of λ add: degree r, returns to scale.",
    PRACTICE: "Good practice for Problem Set 2.",
    SETS, LECT, model,
    EX: [{ key: "w", title: "Marginal products", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["MPK formula", "Output", "MPK value", "MPL value", "Returns to scale"], b: ["Diminishing MPK"] }
  };
})();
