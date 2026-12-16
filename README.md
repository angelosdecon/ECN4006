# ECN4006 – in-class exercises

Step-by-step exercises for Introductory Mathematics for Economists II. Halfway through a lecture, students work through
the lecture's worked example on their phones (multiple choice, one try per step, hints, instant feedback); the lecturer
shows a live dashboard on the projector and then solves the example on the board.

Site: `https://angelosdecon.github.io/ECN4006/`

## Folders

- `shared/` – used by every lecture:
  - `config.js` – Firebase settings (the same Firebase project as ECN6019), the dashboard passcode and the module name;
  - `store.js` – the data layer (Firestore, or demo mode in one browser);
  - `workout-lib.js`, `workout-student.js`, `workout-dashboard.js` – the exercise engine: the student page and the dashboard;
  - `style.css`, `lib/` – styles and libraries (Firebase, Chart.js, QR codes), stored here so nothing loads from elsewhere.
- `L1/` … `L10/` – one folder per lecture:
  - `index.html` – the student page (the QR code points here): `…/ECN4006/L3/`
  - `dashboard.html` – the lecturer's dashboard: `…/ECN4006/L3/dashboard.html`
  - `js/common.js` – this lecture's exercise: the lecture example, the extra number sets, the steps, the wrong answers
    (each tagged with the mistake it represents), hints, explanations and the diagram.
- `index.html` – the landing page listing the lectures.
- `firestore.rules` – a copy of the rules already published in the ECN6019 Firebase project (nothing to do).

## Data

All lectures share the ECN6019 Firebase project. Each lecture saves under its own key, `sessions/ECN4006-L1`,
`sessions/ECN4006-L2`, …, so ECN4006 never mixes with ECN6019 (which uses `sessions/L4`, …). The prefix is set by
`rootPrefix` in `shared/config.js`. The rules in that project allow reading and writing under `sessions/` until 1 July 2027;
change the date there next year.

Per student: `sessions/ECN4006-Lx/ans/<id>` = `{lobby, r: {w0: {ok, tag, key, t, nx}, …}, h: {w0: true, …}}`
(`w` = the main exercise, `b` = the bonus; the answer is saved when picked, `nx` when the student taps Next; `h` = hint used).

## One-time setup

1. Create the repository `ECN4006` (public, with a README) – done.
2. Upload everything in this folder: on GitHub, **Add file → Upload files**, drag in the contents of the zip (the `shared`
   and `L1`…`L10` folders, `index.html`, `README.md`, `firestore.rules`), then **Commit changes**.
3. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.** After a minute the
   site is at `https://angelosdecon.github.io/ECN4006/`.
4. Test in demo mode first: open `…/ECN4006/L1/dashboard.html?demo=1` and `…/ECN4006/L1/?demo=1` in two tabs of the
   same browser (passcode below). Then test live with two phones.

## In class

1. Show the "Your turn" slide, then switch to the lecture's dashboard (`…/Lx/dashboard.html`, passcode `ECN4006`).
2. Click **New session** at the start of the lecture (clears the previous session; every phone re-joins).
3. Step 1 shows the QR code. When the phones have joined, press **Next** (or the right arrow): the exercise opens.
4. Step 2 shows live progress. After about 5 minutes, **Next** shows the results: % right first time for each step
   (orange below 60%), how many used the hint, and the most common mistake at each step.
5. Solve the example on the board. Students who finished early can do the bonus and "Try another one" (new numbers).

Rehearsing alone: add `?demo=1` to the dashboard address; the **+ 16 simulated students** button fills in the results.

## Checking

Every lecture's exercise was checked by script: round 0 and all 14 number sets, over 2,000 random phone ids – four distinct
options with exactly one correct at every step, every set reached, clean numbers – and tested in demo mode with a phone,
16 simulated students and the dashboard through to the results.
