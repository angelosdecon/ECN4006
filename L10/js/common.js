// Lecture 10 (revision): "Maximum output on a budget". Q = a√K + √L, capital costs r per unit, labour w per unit,
// budget M. Lagrange: the ratio of the FOCs gives L = (r/(aw))²K; the budget then gives K* and L*.
// Round 0 is the revision lecture example (slide "Constrained optimisation: Lagrange method").
window.BL = (function () {
  const W = window.WL, { num, opts } = W;
  const LECT = { a: 10, r: 10, w: 5, K: 100 };
  // K* and L* are perfect squares in every set, so output is a whole number.
  const SETS = [
    { a: 4, r: 4, w: 4, K: 16 }, { a: 5, r: 6, w: 3, K: 100 }, { a: 6, r: 10, w: 10, K: 144 }, { a: 4, r: 4, w: 2, K: 64 },
    { a: 3, r: 4, w: 4, K: 324 }, { a: 5, r: 9, w: 9, K: 25 }, { a: 6, r: 12, w: 3, K: 81 }, { a: 4, r: 3, w: 3, K: 144 },
    { a: 6, r: 3, w: 1, K: 4 }, { a: 4, r: 8, w: 3, K: 225 }, { a: 3, r: 6, w: 12, K: 36 }, { a: 5, r: 10, w: 4, K: 324 },
    { a: 2, r: 3, w: 3, K: 324 }, { a: 2, r: 4, w: 12, K: 324 }
  ];
  const gcd = (x, y) => (y ? gcd(y, x % y) : x);
  function frac(n, d) { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; }
  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { a, r, w, K } = s;
    const sn = r, sd = a * w, g = gcd(sn, sd), n = sn / g, d = sd / g;          // s = n/d
    const L = (n * n * K) / (d * d), M = r * K + w * L, Q = a * Math.sqrt(K) + Math.sqrt(L);
    return { a, r, w, K, L, M, Q, n, d, lamN: a, lamD: 2 * r * Math.sqrt(K) };
  }
  // "L = K/25" or "L = (4/9)K" or "L = 4K"
  function rel(n, d) { if (d === 1) return n === 1 ? "L = K" : `L = ${n}K`; return n === 1 ? `L = K/${d}` : `L = (${n}/${d})K`; }

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), { a, r, w, K, L, M, n, d } = m;
    const intro = `A firm's output is <b>Q = ${a}√K + √L</b>. Capital costs ${r} per unit, labour ${w} per unit, and the firm can spend ${M}.`;
    const half = num(a / 2);
    return [
      { title: "The cost constraint", intro, fact: `${r}K + ${w}L = ${M}`,
        q: "Write down the cost constraint.",
        hint: "Spending on each input is its price × quantity; the total equals the budget.",
        options: opts([
          { label: `${r}K + ${w}L = ${M}`, tag: "ok" },
          { label: `${w}K + ${r}L = ${M}`, tag: "costs swapped" },
          { label: `K + L = ${M}`, tag: "ignored the costs" },
          { label: `${r}K + ${w}L = 0`, tag: "left out the budget" },
          { label: `${r}K = ${M}`, tag: "forgot labour" }], sd + "1"),
        why: `Spending on capital plus spending on labour equals the budget: <b>${r}K + ${w}L = ${M}</b>.` },
      { title: "∂𝓛/∂K", fact: `∂𝓛/∂K = ${half}K<sup>−1/2</sup> − ${r}λ = 0`,
        q: `𝓛 = ${a}√K + √L + λ(${M} − ${r}K − ${w}L). Find ∂𝓛/∂K.`,
        hint: "√K = K<sup>1/2</sup>; its derivative is ½K<sup>−1/2</sup>.",
        options: opts([
          { label: `${half}K<sup>−1/2</sup> − ${r}λ`, tag: "ok" },
          { label: `${a}K<sup>−1/2</sup> − ${r}λ`, tag: "forgot the ½" },
          { label: `${half}K<sup>1/2</sup> − ${r}λ`, tag: "did not lower the power" },
          { label: `${half}K<sup>−1/2</sup> − λ`, tag: "dropped the cost" },
          { label: `${half}K<sup>−1/2</sup> − ${w}λ`, tag: "used the cost of labour" }], sd + "2"),
        why: `${a}K<sup>1/2</sup> → ${half}K<sup>−1/2</sup>, and −${r}Kλ → −${r}λ. So ∂𝓛/∂K = <b>${half}K<sup>−1/2</sup> − ${r}λ</b>. Likewise ∂𝓛/∂L = ½L<sup>−1/2</sup> − ${w}λ.` },
      { title: "Link L and K", fact: rel(n * n, d * d),
        q: `Move the λ terms across and divide ∂𝓛/∂K = 0 by ∂𝓛/∂L = 0. What is L in terms of K?`,
        hint: `${half}K<sup>−1/2</sup> ÷ ½L<sup>−1/2</sup> = ${a}√L/√K, and ${r}λ ÷ ${w}λ = ${num(r / w)}. So √L = (${frac(n, d)})√K; now square both sides.`,
        options: opts([
          { label: rel(n * n, d * d), tag: "ok" },
          { label: rel(n, d), tag: "forgot to square" },
          { label: rel(d * d, n * n), tag: "inverted" },
          { label: rel(r, w), tag: "used the cost ratio only" },
          { label: rel(n * n, d * d * 2), tag: "arithmetic slip" }], sd + "3"),
        why: `${a}√L/√K = ${num(r / w)} ⇒ √L = (${frac(n, d)})√K ⇒ <b>${rel(n * n, d * d)}</b>.` },
      { title: "Capital and labour", fact: `K* = ${num(K)}, L* = ${num(L)}`,
        q: `Substitute into the constraint ${r}K + ${w}L = ${M}. What are K* and L*?`,
        hint: `${r}K + ${w} × ${rel(n * n, d * d).replace("L = ", "")} = ${M}. Solve for K, then L.`,
        options: opts([
          { label: `K* = ${num(K)}, L* = ${num(L)}`, tag: "ok" },
          { label: `K* = ${num(L)}, L* = ${num(K)}`, tag: "swapped K and L" },
          { label: `K* = ${num(M / (2 * r))}, L* = ${num(M / (2 * w))}`, tag: "split the budget equally" },
          { label: `K* = ${num(M / r)}, L* = 0`, tag: "spent everything on capital" }], sd + "4"),
        why: `${r}K + ${num(w * n * n / (d * d))}K = ${M} ⇒ K* = <b>${num(K)}</b>, and L* = <b>${num(L)}</b>. Check: ${r} × ${num(K)} + ${w} × ${num(L)} = ${M} ✓.` },
      { title: "Maximum output", fact: `Q* = ${num(m.Q)}`,
        q: "What is the maximum output?",
        hint: `Q = ${a}√${num(K)} + √${num(L)}.`,
        options: opts([
          { v: m.Q, label: `Q* = ${num(m.Q)}`, tag: "ok" },
          { v: a * Math.sqrt(K), label: `Q* = ${num(a * Math.sqrt(K))}`, tag: "forgot labour" },
          { v: Math.sqrt(K) + Math.sqrt(L), label: `Q* = ${num(Math.sqrt(K) + Math.sqrt(L))}`, tag: "forgot the coefficient" },
          { v: a * Math.sqrt(K) + L, label: `Q* = ${num(a * Math.sqrt(K) + L)}`, tag: "forgot the square root of L" }], sd + "5", (v) => "Q* = " + num(v)),
        why: `Q* = ${a} × ${num(Math.sqrt(K))} + ${num(Math.sqrt(L))} = <b>${num(m.Q)}</b>.` }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, m = model(pid, round), lam = frac(m.lamN, m.lamD);
    return [
      { title: "Bonus: the value of λ", intro: `At the optimum K* = ${num(m.K)}, L* = ${num(m.L)} and Q* = ${num(m.Q)}.`,
        q: "From ∂𝓛/∂K = 0, what is λ*, and what does it mean?",
        hint: `λ = ${num(m.a / 2)}K<sup>−1/2</sup> ÷ ${m.r}, with √K* = ${num(Math.sqrt(m.K))}.`,
        options: opts([
          { label: `λ* = ${lam}: one more unit of budget adds about ${lam} units of output`, tag: "ok" },
          { label: `λ* = ${frac(m.lamD, m.lamN)}: one more unit of budget adds about ${frac(m.lamD, m.lamN)} units of output`, tag: "inverted" },
          { label: `λ* = ${frac(m.lamN, m.lamD)}: the price of capital`, tag: "λ is a price" },
          { label: `λ* = ${frac(m.lamN * 2, m.lamD)}: one more unit of budget adds about ${frac(m.lamN * 2, m.lamD)} units of output`, tag: "forgot the ½" }], sd + "6"),
        why: `λ* = ${num(m.a / 2)} ÷ (${m.r} × ${num(Math.sqrt(m.K))}) = <b>${lam}</b>: the extra output from one more unit of budget.` }
    ];
  }

  return {
    TITLE: "Revision: maximum output on a budget",
    LOBBY: "A firm maximises output subject to a cost budget: the Lagrange method, step by step. The example from the revision lecture.",
    TASK: "Write the cost constraint, take the first-order conditions, find K*, L* and maximum output.",
    END: "Constraint rK + wL = M → 𝓛 → divide the first-order conditions to eliminate λ → substitute into the constraint → K*, L*, Q* → λ* = extra output per unit of budget.",
    PRACTICE: "Good practice for the exam.",
    SETS, LECT, model,
    EX: [{ key: "w", title: "Output maximisation", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["Constraint", "∂𝓛/∂K", "L in terms of K", "K* and L*", "Q*"], b: ["λ*"] }
  };
})();
