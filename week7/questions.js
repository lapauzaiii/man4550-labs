/* Midterm practice questions, Weeks 1 to 6. Practice only; numbers differ from the exam. */
window.W7Practice = {
 "cases": {
  "coffee": "<b>A coffee shop run by Cowford Properties.</b> Price $4.50 per cup, variable cost $1.30 per cup, fixed costs $9,600 per month. Expected sales: 4,200 cups per month.",
  "lease": "<b>Coffee equipment at Cowford Properties.</b> Option X: fixed $3,000/month, variable $0.50/cup. Option Y: fixed $5,400/month, variable $0.20/cup. Price is the same under both.",
  "lp": "<b>Practice LP.</b> Maximize Z = 300x + 500y subject to 2x + 4y &le; 80 (labor hours), 3x + 2y &le; 60 (machine hours), x, y &ge; 0.",
  "lps": "<b>Practice LP.</b> Maximize Z = 300x + 500y subject to 2x + 4y &le; 80 (labor hours), 3x + 2y &le; 60 (machine hours), x, y &ge; 0. Optimum: x = 10, y = 15, Z = $10,500.<br>Sensitivity Report: labor shadow price $112.50/hour (allowable increase 40, decrease 40); machine shadow price $25/hour (allowable increase 60, decrease 20).",
  "route": "<b>Cowford Logistics route mix.</b> Maximize Z = 420R + 560C subject to 3R + 5C &le; 90 (driver-hours), 180R + 120C &le; 3,600 (cargo cu ft), R, C &ge; 0. Optimum: R = 13.33, C = 10, Z = $11,200.<br>Sensitivity Report: driver-hours shadow price $93.33/hour (allowable increase 60, decrease 30); cargo shadow price $0.78/cu ft (allowable increase 1,800, decrease 1,440).",
  "ps": "<b>Professional Services staffing.</b> Maximize 95C + 72A + 58K + 44S subject to C + A + K + S &le; 3,200 hours; 52C + 38A + 30K + 22S &le; $93,300 budget; C &ge; 400, A &ge; 600, K &ge; 300, S &ge; 200. At 3,200 hours: Z = $180,000; budget binds (shadow price $2.00, allowable increase $1,100); hours have 50 hours of slack.",
  "green": "<b>Cowford Properties green upgrades.</b> Budget $1,000K; each project is all-or-nothing.<br>G1: cost $400K, NPV $130K<br>G2: cost $300K, NPV $90K<br>G3: cost $500K, NPV $170K<br>G4: cost $200K, NPV $58K"
 },
 "items": [
  {
   "s": "Week 1: Break-even",
   "t": "num",
   "q": "What is the break-even volume, in cups per month?",
   "a": 3000,
   "x": "Contribution margin = $4.50 &minus; $1.30 = $3.20. Break-even = $9,600 &divide; $3.20 = 3,000 cups.",
   "tol": 1,
   "c": "coffee"
  },
  {
   "s": "Week 1: Break-even",
   "t": "num",
   "q": "What is the break-even revenue, in dollars per month?",
   "a": 13500,
   "x": "CM ratio = $3.20 &divide; $4.50 = 0.711. Break-even revenue = $9,600 &divide; 0.711 = $13,500 (or 3,000 cups &times; $4.50).",
   "tol": 5,
   "c": "coffee"
  },
  {
   "s": "Week 1: Break-even",
   "t": "num",
   "q": "At what monthly volume do Options X and Y yield the same profit?",
   "a": 8000,
   "x": "Set total costs equal: 3,000 + 0.50Q = 5,400 + 0.20Q, so 0.30Q = 2,400 and Q = 8,000 cups. Price cancels because it is the same under both options.",
   "tol": 1,
   "c": "lease"
  },
  {
   "s": "Week 1: Break-even",
   "t": "mcq",
   "q": "Option Y has higher fixed costs and lower variable costs than Option X. Which statement is true?",
   "a": 1,
   "x": "More fixed cost and less variable cost raises break-even but steepens profit above it. Which option wins depends on expected volume relative to the 8,000-cup indifference point.",
   "opts": [
    "Option Y is always the better choice",
    "Option Y has a higher break-even but earns more per cup beyond it: the operating-leverage trade-off",
    "Option Y has a lower break-even",
    "The two options cannot be compared"
   ],
   "c": "lease"
  },
  {
   "s": "Week 1: Break-even",
   "t": "mcq",
   "q": "With expected sales of 4,200 cups, what is the margin of safety?",
   "a": 0,
   "x": "Margin of safety = expected &minus; break-even = 4,200 &minus; 3,000 = 1,200 cups, or 1,200 &divide; 4,200 &asymp; 29%. Sales could fall that far before the shop starts losing money.",
   "opts": [
    "1,200 cups (about 29% of expected sales)",
    "3,000 cups",
    "4,200 cups",
    "Zero, because the firm is profitable"
   ],
   "c": "coffee"
  },
  {
   "s": "Week 1: Break-even",
   "t": "multi",
   "q": "Which are assumptions of basic break-even analysis? (Select all that apply)",
   "a": [
    0,
    1,
    2
   ],
   "x": "Break-even assumes linear revenue and cost: a constant price, constant variable cost per unit, and fixed costs that stay fixed. It does not model uncertainty or competitor behavior. Those are its limitations.",
   "opts": [
    "Price per unit is constant",
    "Variable cost per unit is constant",
    "Fixed costs do not change within the relevant range",
    "Demand uncertainty is modeled explicitly",
    "Competitor price responses are included"
   ]
  },
  {
   "s": "Week 1: Break-even",
   "t": "match",
   "q": "Match each term to its meaning:",
   "a": [
    0,
    1,
    2,
    3
   ],
   "x": "Rent is fixed, materials are variable, the contribution margin is what each unit adds toward fixed costs, and break-even is where total revenue equals total cost.",
   "terms": [
    "Fixed cost",
    "Variable cost",
    "Contribution margin",
    "Break-even point"
   ],
   "defs": [
    "Does not change with volume in the relevant range",
    "Changes in proportion to volume",
    "Price minus variable cost per unit",
    "Volume where profit equals zero"
   ]
  },
  {
   "s": "Week 1: Break-even",
   "t": "tf",
   "q": "If fixed costs rise while price and variable cost stay the same, the break-even volume rises.",
   "a": true,
   "x": "Break-even = fixed cost &divide; contribution margin. A larger numerator with the same denominator raises break-even."
  },
  {
   "s": "Week 2: LP formulation",
   "t": "mcq",
   "q": "Which is a complete decision variable definition?",
   "a": 2,
   "x": "A complete definition names what is counted, the unit, and the time period.",
   "opts": [
    "R = residential",
    "R = residential routes",
    "R = number of residential routes operated per week",
    "R = residential profit"
   ]
  },
  {
   "s": "Week 2: LP formulation",
   "t": "match",
   "q": "Match each phrase to its constraint form:",
   "a": [
    0,
    1,
    2
   ],
   "x": "&ldquo;At least&rdquo; and &ldquo;minimum&rdquo; signal &ge;. &ldquo;Available&rdquo;, &ldquo;no more than&rdquo;, and &ldquo;cannot exceed&rdquo; signal &le;. &ldquo;Exactly&rdquo; signals =.",
   "terms": [
    "&ldquo;At least 40 accounts&rdquo;",
    "&ldquo;No more than 90 hours available&rdquo;",
    "&ldquo;Exactly 12 shipments&rdquo;"
   ],
   "defs": [
    "&ge; 40",
    "&le; 90",
    "= 12"
   ]
  },
  {
   "s": "Week 2: LP formulation",
   "t": "mcq",
   "q": "&ldquo;Commercial routes must be at least twice the number of residential routes.&rdquo; The correct constraint is:",
   "a": 0,
   "x": "&ldquo;C at least twice R&rdquo; means C &ge; 2R. Moving terms to one side gives C &minus; 2R &ge; 0, the form Solver needs.",
   "opts": [
    "C &ge; 2R, or C &minus; 2R &ge; 0",
    "2C &ge; R",
    "C + R &ge; 2",
    "C &le; 2R"
   ]
  },
  {
   "s": "Week 2: LP formulation",
   "t": "mcq",
   "q": "&ldquo;Residential routes may be no more than 40% of all routes.&rdquo; The correct constraint is:",
   "a": 1,
   "x": "The percentage applies to the total, R + C. Expanding R &le; 0.4R + 0.4C gives 0.6R &minus; 0.4C &le; 0.",
   "opts": [
    "R &le; 0.4",
    "R &le; 0.4(R + C), or 0.6R &minus; 0.4C &le; 0",
    "R &le; 0.4C",
    "0.4R &le; C"
   ]
  },
  {
   "s": "Week 2: LP formulation",
   "t": "multi",
   "q": "Which are standard assumptions of a linear program? (Select all that apply)",
   "a": [
    0,
    1,
    2,
    3
   ],
   "x": "LP assumes proportionality, additivity, divisibility, and certainty. Integrality is not an LP assumption. Requiring whole numbers makes it an integer program (Week 6).",
   "opts": [
    "Proportionality",
    "Additivity",
    "Divisibility",
    "Certainty",
    "Integrality"
   ]
  },
  {
   "s": "Week 2: LP formulation",
   "t": "mcq",
   "q": "Drivers are paid a premium rate after 80 hours per week. Which LP assumption does this threaten?",
   "a": 0,
   "x": "The cost per hour is no longer constant across the whole range, so the relationship is no longer proportional.",
   "opts": [
    "Proportionality",
    "Additivity",
    "Divisibility",
    "Certainty"
   ]
  },
  {
   "s": "Week 2: LP formulation",
   "t": "tf",
   "q": "Writing R, C &ge; 0 also forces R and C to be whole numbers.",
   "a": false,
   "x": "Non-negativity and integrality are separate restrictions. Whole numbers require an integer program."
  },
  {
   "s": "Week 2: LP formulation",
   "t": "multi",
   "q": "In the route model, which are parameters rather than decision variables? (Select all that apply)",
   "a": [
    0,
    1,
    3
   ],
   "x": "Parameters are given numbers: capacities, coefficients, and usage rates. Decision variables (R and C) are what management chooses.",
   "opts": [
    "The 90 driver-hours available",
    "The $420 contribution per residential route",
    "R, the number of residential routes",
    "The 180 cu ft each residential route uses"
   ],
   "c": "route"
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "num",
   "q": "Solve the two constraint boundaries simultaneously. What is x at their intersection?",
   "a": 10,
   "x": "Multiply 3x + 2y = 60 by 2: 6x + 4y = 120. Subtract 2x + 4y = 80: 4x = 40, so x = 10 and y = 15.",
   "tol": 0.01,
   "c": "lp"
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "num",
   "q": "What is the optimal objective value Z?",
   "a": 10500,
   "x": "Feasible corners: (0,0) $0, (20,0) $6,000, (0,20) $10,000, (10,15) $10,500. The optimum is (10, 15).",
   "tol": 1,
   "c": "lp"
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "mcq",
   "q": "Is (40, 0), the labor constraint&rsquo;s x-intercept, a corner of the feasible region?",
   "a": 1,
   "x": "An intercept is only a candidate. It becomes a corner only if it satisfies every other constraint too. The feasible x-axis corner is (20, 0).",
   "opts": [
    "Yes, every intercept is a corner",
    "No: it needs 3(40) = 120 machine hours against 60 available, so it is infeasible",
    "Yes, because it satisfies the labor constraint at equality",
    "No, because it violates non-negativity"
   ],
   "c": "lp"
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "num",
   "q": "At the corner (0, 20), how many machine hours are left unused?",
   "a": 20,
   "x": "Machine hours used = 3(0) + 2(20) = 40, so slack = 60 &minus; 40 = 20. The machine constraint is slack there; labor binds.",
   "tol": 0.01,
   "c": "lp"
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "tf",
   "q": "An optimal solution to a linear program can lie strictly inside the feasible region, away from every boundary.",
   "a": false,
   "x": "With slack on every constraint you can always move toward a boundary and improve a linear objective, so an optimum is always available at a corner."
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "mcq",
   "q": "If the objective changes to Z = 300x + 600y, what happens?",
   "a": 1,
   "x": "The new objective is parallel to the labor boundary 2x + 4y = 80, so the whole edge ties at $12,000.",
   "opts": [
    "The optimum moves to (20, 0)",
    "Every point on the edge from (0, 20) to (10, 15) is optimal at $12,000: multiple optima",
    "The problem becomes unbounded",
    "The problem becomes infeasible"
   ],
   "c": "lp"
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "match",
   "q": "Match each result to its most likely cause:",
   "a": [
    0,
    1,
    2
   ],
   "x": "Infeasibility and unboundedness usually point back to a formulation error. Multiple optima is a legitimate result that gives management a choice.",
   "terms": [
    "Infeasible",
    "Unbounded",
    "Multiple optima"
   ],
   "defs": [
    "Constraints conflict, leaving no common region",
    "A necessary limit is missing, so the objective improves forever",
    "The objective is parallel to a binding edge"
   ]
  },
  {
   "s": "Week 3: Graphical LP",
   "t": "tf",
   "q": "The same constraint can be binding at one corner and slack at another.",
   "a": true,
   "x": "Binding describes a constraint at a particular solution. In the practice LP, machine hours bind at (20, 0) and (10, 15) but are slack at (0, 20).",
   "c": "lp"
  },
  {
   "s": "Week 4: Solver",
   "t": "mcq",
   "q": "The Set Objective cell in Solver should contain:",
   "a": 1,
   "x": "Pointing Set Objective at a variable cell is a common, silent error: Solver still returns a plausible-looking answer.",
   "opts": [
    "A decision variable",
    "A formula computing the value to maximize or minimize",
    "A constraint right-hand side",
    "A chart label"
   ]
  },
  {
   "s": "Week 4: Solver",
   "t": "match",
   "q": "Match each Solver method to its use:",
   "a": [
    0,
    1,
    2
   ],
   "x": "Use Simplex LP for every linear model in this course. It confirms linearity and produces the allowable ranges you need in Week 5.",
   "terms": [
    "Simplex LP",
    "GRG Nonlinear",
    "Evolutionary"
   ],
   "defs": [
    "Linear models; gives full sensitivity ranging",
    "Smooth nonlinear models",
    "Non-smooth or discontinuous models"
   ]
  },
  {
   "s": "Week 4: Solver",
   "t": "mcq",
   "q": "Which Excel function is the standard way to compute a constraint&rsquo;s left-hand side?",
   "a": 1,
   "x": "SUMPRODUCT multiplies each coefficient by its decision variable and adds the products, exactly as in 3R + 5C.",
   "opts": [
    "SUM",
    "SUMPRODUCT",
    "AVERAGE",
    "VLOOKUP"
   ]
  },
  {
   "s": "Week 4: Solver",
   "t": "mcq",
   "q": "The Answer Report tells you:",
   "a": 1,
   "x": "The Answer Report gives final values and binding status. Shadow prices and ranges are in the Sensitivity Report.",
   "opts": [
    "Shadow prices and allowable ranges",
    "The optimal values and whether each constraint is binding or not binding, with its slack",
    "How the model was formulated",
    "Whether the right-hand sides are realistic"
   ]
  },
  {
   "s": "Week 4: Solver",
   "t": "num",
   "q": "At 3,200 hours, how many Support hours does the optimal solution assign?",
   "a": 1850,
   "x": "C, A, and K sit at their minimums (1,300 hours). The remaining budget, $93,300 &minus; $52,600 = $40,700, buys $40,700 &divide; $22 = 1,850 Support hours.",
   "tol": 0.5,
   "c": "ps"
  },
  {
   "s": "Week 4: Solver",
   "t": "tf",
   "q": "If Solver says a solution is optimal, the model&rsquo;s right-hand-side values must be accurate.",
   "a": false,
   "x": "Solver optimizes the model as entered. It cannot tell that a stated capacity of 3,200 hours is really 3,050. That check is the manager&rsquo;s job.",
   "c": "ps"
  },
  {
   "s": "Week 4: Solver",
   "t": "tf",
   "q": "Checking &ldquo;Make Unconstrained Variables Non-Negative&rdquo; is how non-negativity is usually enforced in Solver.",
   "a": true,
   "x": "It applies x &ge; 0 to every variable cell without listing each constraint separately."
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "num",
   "q": "Driver-hours increase from 90 to 96. What is the new optimal Z, in dollars?",
   "a": 11760,
   "x": "6 extra hours is within the allowable increase of 60, so the shadow price holds: $11,200 + 6 &times; $93.33 = $11,760.",
   "tol": 1,
   "c": "route"
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "num",
   "q": "Cargo capacity increases from 3,600 to 3,690 cu ft. What is the new optimal Z, in dollars? Round to the nearest dollar.",
   "a": 11270,
   "x": "90 cu ft is within the allowable increase, so Z rises by 90 &times; $0.778 = $70, to $11,270.",
   "tol": 2,
   "c": "route"
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "mcq",
   "q": "Management considers adding 60 labor hours. Can you estimate the gain as 60 &times; $112.50 = $6,750?",
   "a": 1,
   "x": "Beyond the allowable increase the shadow price no longer holds. Solving again with 140 labor hours gives $15,000 at (0, 30), a gain of $4,500, not $6,750. Labor becomes slack and machine hours alone bind.",
   "opts": [
    "Yes, shadow prices apply to any change",
    "No: 60 hours exceeds the allowable increase of 40, so the binding constraints change and the model must be solved again",
    "Yes, but only for decreases",
    "No, because shadow prices apply only to machine hours"
   ],
   "c": "lps"
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "num",
   "q": "At 3,200 hours, the budget rises by $500 (within the allowable increase). What is the new optimal revenue, in dollars?",
   "a": 181000,
   "x": "Each budget dollar is worth $2.00 within the range: $180,000 + 500 &times; $2 = $181,000.",
   "tol": 1,
   "c": "ps"
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "tf",
   "q": "If a proposed change falls outside the allowable range, the same shadow price still applies but becomes less precise.",
   "a": false,
   "x": "Outside the range, the set of binding constraints can change entirely. The shadow price is not &ldquo;approximately right&rdquo; there. Solve again."
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "mcq",
   "q": "A constraint has a shadow price of $0. This means:",
   "a": 1,
   "x": "A zero shadow price signals a non-binding constraint at the current solution.",
   "opts": [
    "It is binding",
    "It has slack, so more of that resource would not improve the objective",
    "The model is infeasible",
    "The resource is free"
   ]
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "match",
   "q": "Match each Sensitivity Report term to its meaning:",
   "a": [
    0,
    1,
    2,
    3
   ],
   "x": "These four terms are the vocabulary of every Week 5 recommendation.",
   "terms": [
    "Shadow price",
    "Allowable increase",
    "Reduced cost",
    "Slack"
   ],
   "defs": [
    "Change in the objective per extra unit of a resource",
    "How far a right-hand side can rise before the shadow price changes",
    "How much a variable at zero would need to improve to enter the solution",
    "Unused amount of a resource at the solution"
   ]
  },
  {
   "s": "Week 5: Sensitivity analysis",
   "t": "mcq",
   "q": "Extra machine hours can be rented at $30 per hour above current cost. Should the firm rent 10 hours?",
   "a": 1,
   "x": "The shadow price is the most the firm should pay per extra unit. Being within the allowable range makes the $25 reliable, and $25 is less than $30.",
   "opts": [
    "Yes: machine hours bind, so any extra hour helps",
    "No: each hour adds only $25 (its shadow price) but costs $30, a net loss of $50",
    "Yes, because 10 hours is within the allowable increase",
    "Only if labor hours are also rented"
   ],
   "c": "lps"
  },
  {
   "s": "Week 6: Integer programming",
   "t": "num",
   "q": "What is the maximum total NPV, in $K?",
   "a": 318,
   "x": "Checking combinations within $1,000K, G2 + G3 + G4 costs exactly $1,000K and yields $318K, the best available.",
   "tol": 1,
   "c": "green"
  },
  {
   "s": "Week 6: Integer programming",
   "t": "mcq",
   "q": "Ranking by NPV per dollar and funding down the list selects which projects?",
   "a": 0,
   "x": "Ratios: G3 0.340, G1 0.325, G2 0.300, G4 0.290. G3 + G1 uses $900K; the $100K left cannot fund G2 or G4. Result: $300K.",
   "opts": [
    "G3 and G1",
    "G2, G3, and G4",
    "G1, G2, and G4",
    "G3 only"
   ],
   "c": "green"
  },
  {
   "s": "Week 6: Integer programming",
   "t": "num",
   "q": "How much NPV does the greedy approach leave on the table, in $K?",
   "a": 18,
   "x": "Greedy earns $300K; the optimum earns $318K. The best-ratio project G1 is not in the optimal portfolio.",
   "tol": 0.5,
   "c": "green"
  },
  {
   "s": "Week 6: Integer programming",
   "t": "num",
   "q": "What is the LP relaxation&rsquo;s objective value, in $K?",
   "a": 330,
   "x": "The relaxation funds G3 and G1 fully and one-third of G2: 170 + 130 + 30 = $330K, which is an upper bound, not a plan.",
   "tol": 0.5,
   "c": "green"
  },
  {
   "s": "Week 6: Integer programming",
   "t": "mcq",
   "q": "&ldquo;Project G2 can be funded only if G1 is funded.&rdquo; The correct constraint is:",
   "a": 0,
   "x": "If x<sub>1</sub> = 0, then x<sub>2</sub> must be 0. If x<sub>1</sub> = 1, x<sub>2</sub> may be 0 or 1.",
   "opts": [
    "x<sub>2</sub> &le; x<sub>1</sub>",
    "x<sub>1</sub> &le; x<sub>2</sub>",
    "x<sub>1</sub> + x<sub>2</sub> &le; 1",
    "x<sub>1</sub> + x<sub>2</sub> = 2"
   ]
  },
  {
   "s": "Week 6: Integer programming",
   "t": "mcq",
   "q": "&ldquo;G1 and G3 are mutually exclusive.&rdquo; The correct constraint is:",
   "a": 0,
   "x": "At most one of the two can equal 1.",
   "opts": [
    "x<sub>1</sub> + x<sub>3</sub> &le; 1",
    "x<sub>1</sub> + x<sub>3</sub> &ge; 1",
    "x<sub>1</sub> = x<sub>3</sub>",
    "x<sub>1</sub> &le; x<sub>3</sub>"
   ]
  },
  {
   "s": "Week 6: Integer programming",
   "t": "tf",
   "q": "Declaring variables as &ldquo;int&rdquo; with no upper bound is equivalent to declaring them binary.",
   "a": false,
   "x": "Without an upper bound of 1, the model could fund the same project twice. Use &ldquo;bin&rdquo;, or &ldquo;int&rdquo; with bounds 0 and 1."
  },
  {
   "s": "Week 6: Integer programming",
   "t": "tf",
   "q": "In an integer program, the value of extra budget can be read from one change and extrapolated to larger changes.",
   "a": false,
   "x": "The optimal set jumps between discrete combinations, so the value of budget changes in steps and cannot be extrapolated."
  },
  {
   "s": "Mixed: check a colleague's work",
   "t": "mcq",
   "q": "A colleague's memo formulates the route-mix problem as &ldquo;Minimize Z = 420R + 560C.&rdquo; What should you flag?",
   "a": 1,
   "x": "Minimizing contribution margin makes running no routes the best plan. Check the direction of the objective first.",
   "opts": [
    "Nothing: minimize and maximize are interchangeable",
    "Contribution margin should be maximized; minimizing it drives the answer to zero routes",
    "The coefficients are unrealistic",
    "The variables are misnamed"
   ],
   "c": "route"
  },
  {
   "s": "Mixed: check a colleague's work",
   "t": "tf",
   "q": "A colleague's memo writes &ldquo;3R + 5C &ge; 90 (driver-hours available).&rdquo; This contains an error.",
   "a": true,
   "x": "&ldquo;Available&rdquo; is an upper limit, so the constraint should be &le; 90. As written, the model demands using at least 90 hours.",
   "c": "route"
  },
  {
   "s": "Mixed: check a colleague's work",
   "t": "multi",
   "q": "A colleague's memo on the green upgrades says: &ldquo;Let x = projects. Maximize 130x<sub>1</sub> + 90x<sub>2</sub> + 170x<sub>3</sub> + 58x<sub>4</sub> subject to cost &le; 1,000 with x &ge; 0. Fund G3, G1, and one-third of G2 for $330K.&rdquo; Which are errors? (Select all that apply)",
   "a": [
    0,
    1,
    2
   ],
   "x": "Each variable should be x<sub>i</sub> = 1 if project i is funded, 0 otherwise, declared binary. The $330K plan is the LP relaxation, so it cannot be carried out. Using NPV as the objective is correct.",
   "opts": [
    "The variables are not declared binary",
    "The recommendation includes a fractional project",
    "The decision variables are not fully defined",
    "The objective uses NPV"
   ],
   "c": "green"
  },
  {
   "s": "Mixed: check a colleague's work",
   "t": "mcq",
   "q": "A colleague reads the $112.50 labor shadow price and concludes that 60 more labor hours are worth $6,750. Your best response is:",
   "a": 1,
   "x": "Correct arithmetic applied outside the valid range is still wrong. Solving again shows the real gain is $4,500.",
   "opts": [
    "Accept it: the arithmetic is correct",
    "Reject the conclusion: 60 hours exceeds the allowable increase of 40, so the shadow price does not hold across that change",
    "Reject it because shadow prices are always wrong",
    "Accept it but round to $7,000"
   ],
   "c": "lps"
  },
  {
   "s": "Mixed: check a colleague's work",
   "t": "tf",
   "q": "If the arithmetic in a memo checks out, its recommendation is verified.",
   "a": false,
   "x": "Most modeling errors are not arithmetic errors. Check the units, the inequality signs, missing limits, and the allowable ranges. Then put the plan back into every constraint."
  }
 ]
};
if (typeof module !== 'undefined') module.exports = window.W7Practice;
