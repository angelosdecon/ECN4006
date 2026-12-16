// Lecture 7: "From investment to capital". Net investment I(t) = a√t (£m per year); the capital added between
// t₀ and t₁ is the definite integral ∫ I(t) dt (a stock is the integral of a flow).
// Round 0 is the lecture example (slide "Example: from investment to capital").
window.BL = (function () {
  const W = window.WL, { num, opts } = W;
  // a is a multiple of 3 and the years are perfect squares, so every answer is a whole number.
  const LECT = { a: 3, t0: 0, t1: 4, t2: 9 };
  const SETS = [
    { a: 6, t0: 0, t1: 4, t2: 9 }, { a: 3, t0: 0, t1: 9, t2: 16 }, { a: 9, t0: 0, t1: 4, t2: 16 }, { a: 6, t0: 1, t1: 4, t2: 9 },
    { a: 3, t0: 1, t1: 9, t2: 16 }, { a: 12, t0: 0, t1: 1, t2: 4 }, { a: 6, t0: 0, t1: 9, t2: 16 }, { a: 9, t0: 1, t1: 4, t2: 9 },
    { a: 3, t0: 4, t1: 16, t2: 25 }, { a: 6, t0: 4, t1: 9, t2: 16 }, { a: 12, t0: 0, t1: 4, t2: 9 }, { a: 15, t0: 0, t1: 4, t2: 9 },
    { a: 3, t0: 0, t1: 16, t2: 25 }, { a: 9, t0: 0, t1: 9, t2: 16 }
  ];
  const r32 = (t) => Math.pow(Math.sqrt(t), 3);
  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { a, t0, t1, t2 } = s, k = 2 * a / 3;
    const F = (t) => k * r32(t);
    return { a, t0, t1, t2, k, F, K: F(t1) - F(t0), K2: F(t2) - F(t1) };
  }
  const I = (lo, hi) => `∫<sub>${lo}</sub><sup>${hi}</sup>`;
  const tp = (c, p) => `${c === 1 ? "" : num(c)}t<sup>${p}</sup>`;

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { a, t0, t1, k } = m;
    const span = t0 === 0 ? `in the first ${t1} years` : `between year ${t0} and year ${t1}`;
    const intro = `A country's net investment is <b>I(t) = ${a}√t</b> (£m per year), where t is time in years. Investment adds to the capital stock.`;
    return [
      { title: "Set up the integral", intro, fact: `Capital added = ${I(t0, t1)} ${a}√t dt`,
        q: `How much capital is added ${span}? Which expression gives it?`,
        hint: "Capital is a stock; investment is a flow per year. Adding up a flow over time means integrating it.",
        options: opts([
          { label: `${I(t0, t1)} ${a}√t dt`, tag: "ok" },
          { label: `${a}√${t1}`, tag: "used the flow at the end" },
          { label: `${I(t0, t1)} ${num(a / 2)}/√t dt`, tag: "differentiated first" },
          { label: `${a} × (${t1} − ${t0})`, tag: "treated the flow as constant" }], sd + "1"),
        why: `The capital added is the area under the investment curve: <b>${I(t0, t1)} ${a}√t dt</b>.`,
        tips: { "used the flow at the end": `${a}√${t1} is the investment rate in year ${t1}, a flow per year. We need the total over all the years.` } },
      { title: "Write it as a power", fact: `${a}√t = ${tp(a, "1/2")}`,
        q: `Write ${a}√t as a power of t.`,
        hint: "A square root is the power ½.",
        options: opts([
          { label: tp(a, "1/2"), tag: "ok" },
          { label: tp(a, "−1/2"), tag: "sign of the power" },
          { label: tp(a, "2"), tag: "squared instead of rooted" },
          { label: tp(1, "3/2"), tag: "jumped ahead" }], sd + "2"),
        why: `√t = t<sup>1/2</sup>, so ${a}√t = <b>${tp(a, "1/2")}</b>.` },
      { title: "The antiderivative", fact: `F(t) = ${tp(k, "3/2")}`,
        q: `Find an antiderivative F(t) of ${tp(a, "1/2")}.`,
        hint: "Power rule for integration: raise the power by 1 (½ → 3/2), then divide by the new power.",
        options: opts([
          { label: `F(t) = ${tp(k, "3/2")}`, tag: "ok" },
          { label: `F(t) = ${tp(a / 2, "−1/2")}`, tag: "differentiated instead" },
          { label: `F(t) = ${tp(a, "3/2")}`, tag: "did not divide by the new power" },
          { label: `F(t) = ${tp(1.5 * a, "3/2")}`, tag: "multiplied by the new power" }], sd + "3"),
        why: `t<sup>1/2</sup> → t<sup>3/2</sup> ÷ (3/2) = (2/3)t<sup>3/2</sup>, so F(t) = ${a} × (2/3)t<sup>3/2</sup> = <b>${tp(k, "3/2")}</b>. Check: F′(t) = ${a}t<sup>1/2</sup> ✓.`,
        tips: { "multiplied by the new power": "Divide by the new power 3/2, which is the same as multiplying by 2/3." } },
      { title: "Evaluate", fact: `Capital added = ${num(m.K)}`,
        q: `Work out F(${t1}) − F(${t0}).`,
        hint: `t<sup>3/2</sup> = (√t)³: ${t1}<sup>3/2</sup> = ${num(r32(t1))}${t0 ? ` and ${t0}<sup>3/2</sup> = ${num(r32(t0))}` : ""}.`,
        options: opts([
          { v: m.K, label: num(m.K), tag: "ok" },
          { v: a * (r32(t1) - r32(t0)), label: num(a * (r32(t1) - r32(t0))), tag: "used the wrong antiderivative" },
          { v: a * Math.sqrt(t1), label: num(a * Math.sqrt(t1)), tag: "gave the flow" },
          { v: k * (t1 - t0), label: num(k * (t1 - t0)), tag: "took t^(3/2) as t" }], sd + "4", (v) => num(v)),
        why: `F(${t1}) − F(${t0}) = ${num(k)} × ${num(r32(t1))} − ${num(k)} × ${num(r32(t0))} = <b>${num(m.K)}</b>.` },
      { title: "What it means", fact: `Capital rises by £${num(m.K)}m`,
        q: `So what happened ${span}?`,
        hint: "The integral of a flow over time is a change in a stock.",
        options: opts([
          { label: `The capital stock rose by £${num(m.K)}m`, tag: "ok" },
          { label: `Investment was £${num(m.K)}m per year`, tag: "confused stock and flow" },
          { label: `The capital stock is now £${num(m.K)}m`, tag: "forgot the starting stock" },
          { label: `The capital stock rose by £${num(a * Math.sqrt(t1))}m`, tag: "gave the flow" }], sd + "5"),
        why: `The definite integral is the <b>change</b> in the capital stock: £${num(m.K)}m added ${span}. The total stock also depends on what the country started with.`,
        tips: { "forgot the starting stock": "The integral gives the change in capital. The level also depends on the capital at the start." } }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round);
    return [
      { title: "Bonus: the next years", intro: `Investment is still I(t) = ${m.a}√t, with F(t) = ${num(m.k)}t<sup>3/2</sup>.`,
        q: `How much capital is added between year ${m.t1} and year ${m.t2}?`,
        hint: `F(${m.t2}) − F(${m.t1}); ${m.t2}<sup>3/2</sup> = ${num(r32(m.t2))}.`,
        options: opts([
          { v: m.K2, label: num(m.K2), tag: "ok" },
          { v: m.F(m.t2), label: num(m.F(m.t2)), tag: "forgot to subtract F(t₁)" },
          { v: m.K2 + m.K, label: num(m.K2 + m.K), tag: "added the earlier years" },
          { v: m.k * (m.t2 - m.t1), label: num(m.k * (m.t2 - m.t1)), tag: "took t^(3/2) as t" }], sd + "6", (v) => num(v)),
        why: `${num(m.F(m.t2))} − ${num(m.F(m.t1))} = <b>${num(m.K2)}</b>. More than before, because investment keeps growing.` }
    ];
  }

  function graph(pid, round, level) {
    const m = model(pid, round), f = (t) => m.a * Math.sqrt(Math.max(t, 0)), hi = (level >= 99 ? m.t2 : m.t1) * 1.15;
    const spec = { x: [0, hi], y: [0, f(hi) * 1.12], xl: "t (years)", yl: "I(t)", curves: [{ f }], shade: [], points: [], guides: [], xticks: [m.t0, m.t1].filter((v, i) => v || i), yticks: [] };
    if (level >= 1) spec.shade.push({ top: f, bottom: () => 0, a: m.t0, b: m.t1, label: level >= 4 ? "£" + num(m.K) + "m" : "?", lx: (m.t0 + 2 * m.t1) / 3, ly: f((m.t0 + 2 * m.t1) / 3) / 3 });
    if (level >= 99) { spec.shade.push({ top: f, bottom: () => 0, a: m.t1, b: m.t2, color: "#C9A9AE" }); spec.xticks.push(m.t2); }
    return W.plot(spec);
  }

  return {
    TITLE: "From investment to capital",
    LOBBY: "Capital is the integral of investment: a definite integral, step by step. The example from the lecture.",
    TASK: "Find how much capital investment adds: set up the integral, find the antiderivative, and evaluate.",
    END: "Stock = integral of the flow → write √t as t^½ → antiderivative: raise the power, divide by it → F(t₁) − F(t₀) = the change in the stock.",
    PRACTICE: "Good practice for Problem Set 7.",
    SETS, LECT, model, graph,
    EX: [{ key: "w", title: "Capital from investment", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["Set up", "Power form", "Antiderivative", "Evaluate", "Meaning"], b: ["Next years"] }
  };
})();
