# MAN4550 Labs

Interactive lab pages for MAN4550: Introduction to Management Science.

## Cowford Lab Sequence

Student-facing, buildless HTML tools hosted from `main` on GitHub Pages. The
Notion planner holds the corresponding lab specifications and instructor talk
tracks. The AI Projection Project (Weeks 11 to 14) lives in Canvas, not on this site.

| Week | Stable Route | Experience |
| --- | --- | --- |
| 1 | `week1/` | Break-Even Lab |
| 2 | `week2/` | Route Mix Lab |
| 3 | `week3/` | Feasible Region Lab |
| 4 | `week4/` | Solver Setup Lab: Professional Services staffing |
| 5 | `week5/` | Sensitivity Lab: what extra staff hours are worth |
| 6 | `week6/` | Portfolio Lab: Logistics equipment packages; the older `week6/w6d-cowford-properties-solver.html` stays at its address |
| 7 | `week7/` | Midterm Practice, 52 questions; `midterm-prep/` redirects here |
| 8 | `week8/` | Network Lab: how much Baymeadows cross-dock space to lease |
| 9 | `week9/` | Project Schedule Lab: an office renovation, critical path, and the cheapest way to finish sooner |
| 10 | `week10/` | Promise Date Lab: chance of finishing on time by formula and by 5,000 simulated runs; `week10/lesson/` redirects to the Week 10 page |
| 11 | `week11/` | Rent Forecast Lab: fit a line to 20 leases by hand, compare it with the best line, and predict |
| 12 | `week12/` | Rent Model Lab: choose variables, compare adjusted R², and price a space |
| 13 | `week13/` | Decision Lab: payoff table, expected value, EVPI, and schedule risk; `week13/lesson/` redirects to the Week 13 page |
| 14 | `week14/` | Board Decision Lab: every set of projects under a budget, with schedule risk |
| 15 | `week15/` | Final Practice, 49 questions for Weeks 8 to 14, on the Week 7 engine; `final-review/` redirects to the Week 15 page |

Every hosted lab includes shared Cowford navigation. Earlier URLs, including
version query strings and `week6/w6d-cowford-properties-solver.html`, remain valid.
Weeks 1-15 use the Spring 2027 design (`styles/course.css`, `styles/lab.css`). The
Fall 2026 versions of Weeks 5-14 and the final review are kept in `archive/fall-2026/`.

Week pages, class decks, and recaps are generated. Edit `content/wNN.md`, then run
`node tools/build-weeks.mjs`. The build stops if a page holds instructor-only text.

### Numerical Contracts

- PERT baseline: expected duration `56/3` weeks, critical path A-B-C-G-H-I,
  variance `1.5`, SD `sqrt(1.5)`, P(T <= 20) `0.8618485413` (rounded `.862`).
- Week 9 lab: 16 weeks, critical path A-B-C-F-G-H; 14 weeks costs $7K at least, 13 weeks $11K.
- Week 10 simulation uses independent bounded beta-PERT distributions with
  shape weight 4 and recomputes paths each trial. These activity variances can
  differ from textbook PERT approximations. Fixed seeds reproduce samples.
- Week 11 supplied equation: `8.40 + 22.50X`, X in thousands of square feet,
  Y in thousands of annual dollars.
- Weeks 11 and 12 use 20 synthetic Cowford leases (`week11/model.js`, `week12/model.js`) in the same
  units. Area alone reproduces Week 11 exactly (R² .780). Model B, area + age +
  prime flag: `21.4746 + 18.3577 Area - 0.5386 Age + 8.4628 Prime`, R² .9056,
  adjusted R² .8879 (published rounded as 21.47, 18.36, -0.54, 8.46). Model C
  adds parking spaces: area coefficient 2.81, p .87, VIF 75.7, adjusted R² .8868.
- Editable regression data are explicitly synthetic, separate from the
  supplied case equations and the unavailable original 35-lease dataset.
- Week 13 EMVs: `354.5`, `361.5`, `178.5` ($K); EVPI `192` ($K).
- Week 14 canonical p is the rounded `.862`; LOG NPV `289.24`, LOG+PRP
  `644.24`, PRP+PS `595`, crossover p `1 - 190/1020`. LOG+PRP remains preferred.
- The late-project loss is treated as incremental and excluded from base
  payoffs. Week 14 treats it as NPV-equivalent for instructional consistency;
  real cash flows require discounting and checks against double counting.

### Maintenance and Verification

Shared identity is in `assets/css/cowford.css` and `assets/js/cowford-nav.js`.
The archived Fall labs for Weeks 9-14 share `assets/js/models.js` and `assets/js/labs.js`; week pages only
declare their topic and week. Vendored jStat 1.9.6 supplies QR least squares,
distribution functions, and inferential statistics; its MIT license is included
in `assets/vendor/jstat-LICENSE`. All runtime assets are local to the repository.

Run numerical contracts with `node tests/models.test.js` and `node --test tests/*.test.cjs`. Run browser checks
with `node tests/browser.cjs` in an environment with Playwright and Chromium;
optional `PLAYWRIGHT_MODULE` and `CHROMIUM_PATH` select installed runtimes.
Browser checks use an ephemeral local server and verify interactions, routes,
chart pixels, and desktop/mobile overflow. They save QA screenshots to the
system temporary directory, not the published site.

The Canvas iframe pattern below also applies to Weeks 11-14: replace the week
route and provide a descriptive `title`. Allow vertical scrolling for the
longer editable regression labs. Do not copy faculty-only answer keys or talk
tracks into a student-facing module.

## Current Labs

- Week 8.E: Cowford Logistics Network Lab (`week8/`)
  - Transportation and transshipment network optimization
  - Cheapest-lane heuristic comparison
  - Capacity value and Baymeadows cross-dock analysis

## GitHub Pages

After GitHub Pages is enabled for this repository, the public site should be available at:

```text
https://lapauzaiii.github.io/man4550-labs/
```

The Week 8.E lab should be available at:

```text
https://lapauzaiii.github.io/man4550-labs/week8/
```

## Canvas Embed Code

Use the corresponding iframe on the Canvas page after GitHub Pages finishes deploying.

Week 8.E:

```html
<div style="width:100%;overflow:hidden;">
  <iframe
    src="https://lapauzaiii.github.io/man4550-labs/week8/?v=w8e1"
    style="width:100%;min-height:1400px;border:none;"
    loading="lazy"
    allowfullscreen>
  </iframe>
</div>
```

## Repository Structure

```text
man4550-labs/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── man4550.css
│   ├── js/
│   │   └── man4550.js
│   └── img/
├── week1/ … week7/            ← Spring 2027 labs (index.html, app.js, model.js)
├── archive/fall-2026/          ← Fall 2026 versions of Weeks 5 to 7
├── week8/
│   └── index.html              ← W8.E Cowford Logistics Network Lab
└── shared/
    ├── components.js
    ├── charts.js
    └── styles.css
```
