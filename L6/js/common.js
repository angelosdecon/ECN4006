// Lecture 6: "Marshallian demand". U = ln x + ln y, prices pₓ and p_y, income m; then pₓ falls.
// Steps: the FOC, the ratio of the FOCs, the demand function, the numbers, and the effect of the price fall.
// Round 0 uses the lecture's numbers (slide "Hicksian vs Marshallian demand": m = 24, p_y = 1, pₓ falls from 2 to 1).
window.BL = (function () {
  const W = window.WL, { num, opts } = W;
  const LECT = { m: 24, px: 2, py: 1, px2: 1 };
  const SETS = [
    { m: 36, px: 3, py: 2, px2: 2 }, { m: 48, px: 4, py: 3, px2: 2 }, { m: 60, px: 5, py: 2, px2: 3 }, { m: 72, px: 4, py: 6, px2: 3 },
    { m: 120, px: 5, py: 4, px2: 4 }, { m: 24, px: 3, py: 2, px2: 2 }, { m: 48, px: 6, py: 2, px2: 4 }, { m: 60, px: 6, py: 5, px2: 3 },
    { m: 72, px: 6, py: 4, px2: 4 }, { m: 36, px: 6, py: 3, px2: 2 }, { m: 120, px: 6, py: 5, px2: 3 }, { m: 48, px: 8, py: 3, px2: 6 },
    { m: 40, px: 4, py: 5, px2: 2 }, { m: 90, px: 9, py: 5, px2: 5 }
  ];
  const sub = (k) => `p<sub>${k}</sub>`;
  function model(pid, round) {
    const s = W.pickSet(LECT, SETS, pid, round), { m, px, py, px2 } = s;
    const x0 = m / (2 * px), y0 = m / (2 * py), x1 = m / (2 * px2), U0 = Math.sqrt(x0 * y0), xh = U0 * Math.sqrt(py / px2);
    return { m, px, py, px2, x0, y0, x1, xh };
  }

  function steps(pid, round) {
    round = round || 0; const sd = pid + "r" + round, M = model(pid, round), { m, px, py, px2 } = M;
    const intro = `A consumer has utility <b>U = ln x + ln y</b> and spends income m on goods x and y at prices ${sub("x")} and ${sub("y")}.<br>𝓛 = ln x + ln y + λ(m − ${sub("x")}x − ${sub("y")}y).`;
    return [
      { title: "First-order condition for x", intro, fact: `∂𝓛/∂x = 1/x − λ${sub("x")} = 0`,
        q: "Find ∂𝓛/∂x.",
        hint: "The derivative of ln x is 1/x. In the bracket, only −pₓx depends on x.",
        options: opts([
          { label: `1/x − λ${sub("x")}`, tag: "ok" },
          { label: `ln x − λ${sub("x")}`, tag: "did not differentiate ln x" },
          { label: `1/x + λ${sub("x")}`, tag: "sign of λ" },
          { label: `1/x − λ`, tag: "dropped the price" }], sd + "1"),
        why: `d(ln x)/dx = 1/x, and λ(m − ${sub("x")}x − …) differentiates to −λ${sub("x")}. So ∂𝓛/∂x = <b>1/x − λ${sub("x")}</b>. In the same way, ∂𝓛/∂y = 1/y − λ${sub("y")}.` },
      { title: "Link x and y", fact: `y = (${sub("x")}/${sub("y")})x`,
        q: `From 1/x = λ${sub("x")} and 1/y = λ${sub("y")}, divide one condition by the other. What do you get?`,
        hint: `(1/x) ÷ (1/y) = y/x, and λ cancels on the right.`,
        options: opts([
          { label: `y = (${sub("x")}/${sub("y")})x`, tag: "ok" },
          { label: `y = (${sub("y")}/${sub("x")})x`, tag: "inverted the price ratio" },
          { label: `y = x`, tag: "dropped the prices" },
          { label: `y = ${sub("x")}x`, tag: "forgot p_y" }], sd + "2"),
        why: `y/x = ${sub("x")}/${sub("y")}, so <b>y = (${sub("x")}/${sub("y")})x</b>: the consumer spends the same on each good (${sub("y")}y = ${sub("x")}x).` },
      { title: "The demand for x", fact: `x* = m/(2${sub("x")}), y* = m/(2${sub("y")})`,
        q: "Substitute into the budget constraint m = pₓx + p_y·y. What is the Marshallian demand for x?",
        hint: `p_y·y = pₓx, so the budget becomes m = pₓx + pₓx.`,
        options: opts([
          { label: `x* = m/(2${sub("x")})`, tag: "ok" },
          { label: `x* = m/${sub("x")}`, tag: "forgot to halve" },
          { label: `x* = m/(2${sub("y")})`, tag: "used the wrong price" },
          { label: `x* = 2m/${sub("x")}`, tag: "multiplied by 2" }], sd + "3"),
        why: `m = 2${sub("x")}x, so <b>x* = m/(2${sub("x")})</b>: half of income goes on x. Likewise y* = m/(2${sub("y")}).` },
      { title: "The numbers", fact: `With m = ${m}, ${sub("x")} = ${px}, ${sub("y")} = ${py}: (x*, y*) = (${num(M.x0)}, ${num(M.y0)})`,
        q: `Now m = ${m}, ${sub("x")} = ${px} and ${sub("y")} = ${py}. What does the consumer buy?`,
        hint: `x* = ${m}/(2 × ${px}) and y* = ${m}/(2 × ${py}).`,
        options: opts([
          { label: `(x*, y*) = (${num(M.x0)}, ${num(M.y0)})`, tag: "ok" },
          { label: `(x*, y*) = (${num(M.y0)}, ${num(M.x0)})`, tag: "swapped x and y" },
          { label: `(x*, y*) = (${num(m / px)}, ${num(m / py)})`, tag: "forgot to halve" },
          { label: `(x*, y*) = (${num(M.x0)}, ${num(M.x0)})`, tag: "used pₓ for both" },
          { label: `(x*, y*) = (${num(M.y0)}, ${num(M.y0)})`, tag: "used p_y for both" },
          { label: `(x*, y*) = (${num(m / (px + py))}, ${num(m / (px + py))})`, tag: "added the prices" }], sd + "4"),
        why: `x* = ${m}/${2 * px} = <b>${num(M.x0)}</b> and y* = ${m}/${2 * py} = <b>${num(M.y0)}</b>. Check: ${px} × ${num(M.x0)} + ${py} × ${num(M.y0)} = ${m} ✓.` },
      { title: "The price of x falls", fact: `At ${sub("x")} = ${px2}: x* = ${num(M.x1)}`,
        q: `The price of x falls from ${px} to ${px2}. Income and ${sub("y")} stay the same. What is the new demand for x?`,
        hint: `Use the demand function again: x* = m/(2${sub("x")}) with the new price.`,
        options: opts([
          { v: M.x1, label: `x* = ${num(M.x1)}`, tag: "ok" },
          { v: M.x0, label: `x* = ${num(M.x0)}`, tag: "used the old price" },
          { v: m / px2, label: `x* = ${num(m / px2)}`, tag: "forgot to halve" },
          { v: M.xh, label: `x* = ${num(M.xh)}`, tag: "gave the Hicksian demand" }], sd + "5", (v) => "x* = " + num(v)),
        why: `x* = ${m}/(2 × ${px2}) = <b>${num(M.x1)}</b>, up from ${num(M.x0)}: the demand curve slopes down. Spending on x stays at m/2 = ${num(m / 2)}.` }
    ];
  }

  function bonus(pid, round) {
    round = round || 0; const sd = pid + "r" + round, M = model(pid, round);
    return [
      { title: "Bonus: substitution vs income", intro: `Marshallian demand for x rose from ${num(M.x0)} to ${num(M.x1)}. Holding utility at its starting level, Hicksian demand at the new price is ${num(M.xh)}.`,
        q: "How much of the rise in x is the substitution effect?",
        hint: "Substitution effect = Hicksian demand at the new price − the original quantity.",
        options: opts([
          { v: M.xh - M.x0, label: num(M.xh - M.x0), tag: "ok" },
          { v: M.x1 - M.xh, label: num(M.x1 - M.xh), tag: "gave the income effect" },
          { v: M.x1 - M.x0, label: num(M.x1 - M.x0), tag: "gave the total effect" },
          { v: M.xh, label: num(M.xh), tag: "gave the Hicksian quantity" }], sd + "6", (v) => num(v)),
        why: `Substitution effect: ${num(M.xh)} − ${num(M.x0)} = <b>${num(M.xh - M.x0)}</b>. The rest, ${num(M.x1)} − ${num(M.xh)} = ${num(M.x1 - M.xh)}, is the income effect. Marshallian demand includes both.` }
    ];
  }

  function graph(pid, round, level) {
    if (level < 4) return "";
    const M = model(pid, round), xmax = Math.max(M.m / M.px, level >= 5 ? M.m / M.px2 : 0) * 1.08, ymax = (M.m / M.py) * 1.12;
    const spec = { x: [0, xmax], y: [0, ymax], xl: "x", yl: "y", curves: [{ f: (u) => (M.m - M.px * u) / M.py, from: 0, to: M.m / M.px }], points: [{ x: M.x0, y: M.y0, label: "E₀", color: W.TAN }], guides: [{ x: M.x0, y: M.y0 }], xticks: [M.x0], yticks: [M.y0] };
    if (level >= 5) { spec.curves.push({ f: (u) => (M.m - M.px2 * u) / M.py, from: 0, to: M.m / M.px2, dash: true }); spec.points.push({ x: M.x1, y: M.y0, label: "E₁" }); spec.xticks.push(M.x1); }
    return W.plot(spec);
  }

  return {
    TITLE: "Marshallian demand",
    LOBBY: "Derive a consumer's demand for a good with the Lagrange method, then see what a price fall does. The example from the lecture.",
    TASK: "Derive the Marshallian demand for x, find the quantities, and the effect of a fall in the price of x.",
    END: "∂𝓛/∂x = 1/x − λpₓ = 0 and ∂𝓛/∂y = 1/y − λp_y = 0 → divide: y = (pₓ/p_y)x → budget: x* = m/(2pₓ) → a lower pₓ raises x*.",
    PRACTICE: "Good practice for Problem Set 6.",
    SETS, LECT, model, graph,
    EX: [{ key: "w", title: "Marshallian demand", steps }, { key: "b", title: "Bonus", steps: bonus }],
    STEP_LABELS: { w: ["∂𝓛/∂x", "y in terms of x", "x* = ?", "Quantities", "Price fall"], b: ["Substitution effect"] }
  };
})();
