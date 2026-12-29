/* Final practice questions, Weeks 8 to 14. Practice only; numbers differ from the exam. */
window.W7Practice = {
 "cases": {
  "ship": "<b>A shipping network.</b> North has 60 units and South has 50. Store 1 needs 40, and Store 2 needs 55.<br>Cost per unit: North to Store 1, $3. North to Store 2, $5. South to Store 1, $4. South to Store 2, $9.",
  "proj": "<b>An office move.</b> Activities, in days: A (3). B (6), after A. C (4), after A. D (5), after B. E (2), after C. F (1), after D and E.",
  "risk": "<b>A system upgrade.</b> The critical activities have variances of 2, 4, 1, and 2. Another activity has a variance of 7 and 5 days of slack. The expected length is 40 days.",
  "reg": "<b>A moving company.</b> Hours = 1.5 + 0.8 &times; rooms. Hours are for one move. The data covers 2 to 10 rooms. R&sup2; is 0.70, and the standard error is 1.1 hours.",
  "multi": "<b>A tutoring center.</b> Score = 52 + 2.5 &times; Sessions + 0.6 &times; Homework + 4 &times; Senior. Homework is hours a week. Senior is 1 for seniors and 0 for others.",
  "pay": "<b>A gift shop.</b> Payoffs in $K. Large order: 80 if the season is busy, &minus;25 if it is slow. Small order: 45 if busy, 15 if slow. The chance of a busy season is 0.55.",
  "fund": "<b>One budget of $700K.</b> Each project is all or nothing.<br>Clinic: cost $400K, NPV $210K<br>Garage: cost $350K, NPV $170K<br>Lobby: cost $300K, NPV $155K"
 },
 "items": [
  {
   "s": "Week 8: Transportation",
   "t": "num",
   "q": "How many units stay behind when every order is filled?",
   "x": "Supply is 60 + 50 = 110. Demand is 40 + 55 = 95. That leaves 15.",
   "c": "ship",
   "a": 15,
   "tol": 0.01
  },
  {
   "s": "Week 8: Transportation",
   "t": "num",
   "q": "A dispatcher fills the cheapest lane first: 40 units from North to Store 1. What does the whole plan cost, in dollars?",
   "x": "40(3) + 20(5) + 35(9) = 120 + 100 + 315 = $535.",
   "c": "ship",
   "a": 535,
   "tol": 0.01
  },
  {
   "s": "Week 8: Transportation",
   "t": "num",
   "q": "What is the lowest possible cost, in dollars?",
   "x": "Send North to Store 2 first, because the other choice costs $9: 55(5) = 275. North sends its last 5 to Store 1: 15. South sends 35 to Store 1: 140. The total is $430.",
   "c": "ship",
   "a": 430,
   "tol": 0.01
  },
  {
   "s": "Week 8: Transportation",
   "t": "mcq",
   "q": "Which limit is right for South?",
   "x": "Some supply will not be used, so a warehouse ships at most what it has.",
   "c": "ship",
   "a": 0,
   "opts": [
    "Units shipped from South &le; 50",
    "Units shipped from South = 50",
    "Units shipped from South &ge; 50"
   ]
  },
  {
   "s": "Week 8: Transportation",
   "t": "mcq",
   "q": "Goods pass through a cross-dock on the way to stores. Which rule does the cross-dock need?",
   "x": "A cross-dock does not keep goods. What comes in must go out.",
   "a": 0,
   "opts": [
    "Units in &minus; units out = 0",
    "Units in &ge; units out",
    "Units in &le; the total demand"
   ]
  },
  {
   "s": "Week 8: Transportation",
   "t": "num",
   "q": "A network has 5 warehouses and 6 stores, and every lane is open. How many decision variables does it have?",
   "x": "There is one for each lane: 5 &times; 6 = 30.",
   "a": 30,
   "tol": 0.01
  },
  {
   "s": "Week 8: Transportation",
   "t": "tf",
   "q": "Filling the cheapest lane first always gives the lowest total cost.",
   "x": "It can leave a very costly lane for the units that remain.",
   "a": false
  },
  {
   "s": "Week 9: CPM and PERT",
   "t": "num",
   "q": "How long is the project, in days?",
   "x": "A, B, D, F: 3 + 6 + 5 + 1 = 15. The other path, A, C, E, F, takes 10.",
   "c": "proj",
   "a": 15,
   "tol": 0.01
  },
  {
   "s": "Week 9: CPM and PERT",
   "t": "num",
   "q": "How many days of slack does E have?",
   "x": "Its path takes 10 days, and the project takes 15. The difference is 5.",
   "c": "proj",
   "a": 5,
   "tol": 0.01
  },
  {
   "s": "Week 9: CPM and PERT",
   "t": "mcq",
   "q": "D takes two days longer than planned. What happens to the project?",
   "x": "D is on the critical path, so every day counts.",
   "c": "proj",
   "a": 0,
   "opts": [
    "It finishes two days late",
    "Nothing, because D has slack",
    "It finishes one day late"
   ]
  },
  {
   "s": "Week 9: CPM and PERT",
   "t": "mcq",
   "q": "You can pay to shorten one activity. Which one should you not pay for?",
   "x": "C is not critical. A shorter C only adds slack.",
   "c": "proj",
   "a": 0,
   "opts": [
    "C",
    "B",
    "D"
   ]
  },
  {
   "s": "Week 9: CPM and PERT",
   "t": "num",
   "q": "An activity takes 3 days at best, 5 most likely, and 13 at worst. What is its expected time, in days?",
   "x": "(3 + 4(5) + 13) &divide; 6 = 36 &divide; 6 = 6.",
   "a": 6,
   "tol": 0.01
  },
  {
   "s": "Week 9: CPM and PERT",
   "t": "num",
   "q": "An activity must wait for two others. They finish on day 9 and day 14. What is the earliest day it can start?",
   "x": "It needs both, so it waits for the later one.",
   "a": 14,
   "tol": 0.01
  },
  {
   "s": "Week 9: CPM and PERT",
   "t": "tf",
   "q": "A project can have more than one critical path.",
   "x": "Two paths can tie for the longest. A delay on either one delays the project.",
   "a": true
  },
  {
   "s": "Week 10: Schedule risk",
   "t": "num",
   "q": "What is the standard deviation of the project, in days?",
   "x": "Add the critical variances only: 2 + 4 + 1 + 2 = 9. The square root is 3.",
   "c": "risk",
   "a": 3,
   "tol": 0.01
  },
  {
   "s": "Week 10: Schedule risk",
   "t": "num",
   "q": "The deadline is day 46. What is Z?",
   "x": "(46 &minus; 40) &divide; 3 = 2.",
   "c": "risk",
   "a": 2,
   "tol": 0.01
  },
  {
   "s": "Week 10: Schedule risk",
   "t": "mcq",
   "q": "About how likely is the project to finish by day 43?",
   "x": "Z = (43 &minus; 40) &divide; 3 = 1, which is about 84%.",
   "c": "risk",
   "a": 0,
   "opts": [
    "84%",
    "50%",
    "98%"
   ]
  },
  {
   "s": "Week 10: Schedule risk",
   "t": "num",
   "q": "You want to be 90% sure (Z = 1.28). Which day should you promise? Give one decimal place.",
   "x": "40 + 1.28(3) = 43.84.",
   "c": "risk",
   "a": 43.8,
   "tol": 0.05
  },
  {
   "s": "Week 10: Schedule risk",
   "t": "num",
   "q": "Two critical activities have standard deviations of 7 and 24 hours. What is the standard deviation of the two together, in hours?",
   "x": "49 + 576 = 625, and the square root is 25.",
   "a": 25,
   "tol": 0.01
  },
  {
   "s": "Week 10: Schedule risk",
   "t": "mcq",
   "q": "You promise the expected finish date. How often will you keep the promise?",
   "x": "The expected date is the middle, where Z is 0.",
   "a": 0,
   "opts": [
    "About half the time",
    "About 84% of the time",
    "Almost always"
   ]
  },
  {
   "s": "Week 10: Schedule risk",
   "t": "mcq",
   "q": "Which message helps a client the most?",
   "x": "It gives a date, a probability, and the reason it could slip.",
   "a": 0,
   "opts": [
    "\"We have about a 90% chance of finishing by May 7. The main risk is the permit.\"",
    "\"We will finish on May 7.\"",
    "\"The standard deviation is 3 days.\""
   ]
  },
  {
   "s": "Week 11: Simple regression",
   "t": "num",
   "q": "How many hours does the model predict for 5 rooms?",
   "x": "1.5 + 0.8(5) = 5.5.",
   "c": "reg",
   "a": 5.5,
   "tol": 0.01
  },
  {
   "s": "Week 11: Simple regression",
   "t": "num",
   "q": "A 5-room move took 6.7 hours. What is the residual?",
   "x": "Actual minus predicted: 6.7 &minus; 5.5 = 1.2.",
   "c": "reg",
   "a": 1.2,
   "tol": 0.01
  },
  {
   "s": "Week 11: Simple regression",
   "t": "mcq",
   "q": "What does 0.8 mean?",
   "x": "The slope is an average pattern, in hours for each room.",
   "c": "reg",
   "a": 0,
   "opts": [
    "Each extra room goes with about 0.8 more hours",
    "Each room takes exactly 0.8 hours",
    "The model is right 80% of the time"
   ]
  },
  {
   "s": "Week 11: Simple regression",
   "t": "num",
   "q": "What is the high end of a rough 95% range for a 5-room move, in hours?",
   "x": "5.5 + 2(1.1) = 7.7.",
   "c": "reg",
   "a": 7.7,
   "tol": 0.01
  },
  {
   "s": "Week 11: Simple regression",
   "t": "mcq",
   "q": "A client has a 30-room mansion. What should you say?",
   "x": "Thirty rooms is far past the data.",
   "c": "reg",
   "a": 0,
   "opts": [
    "Our data stops at 10 rooms, so we need to look at the job first",
    "It will take 25.5 hours",
    "It will take 0.8 hours for each room, with no doubt"
   ]
  },
  {
   "s": "Week 11: Simple regression",
   "t": "mcq",
   "q": "What does R&sup2; = 0.70 mean?",
   "x": "The rest comes from things the model does not include, such as stairs or distance.",
   "c": "reg",
   "a": 0,
   "opts": [
    "The number of rooms accounts for about 70% of the variation in hours",
    "70% of the predictions are right",
    "Each room adds 70% more time"
   ]
  },
  {
   "s": "Week 11: Simple regression",
   "t": "tf",
   "q": "If X and Y rise together in a regression, X must cause Y.",
   "x": "A third factor may move both of them.",
   "a": false
  },
  {
   "s": "Week 12: Multiple regression",
   "t": "num",
   "q": "What score does the model predict for a senior with 6 sessions and 5 hours of homework?",
   "x": "52 + 2.5(6) + 0.6(5) + 4 = 74.",
   "c": "multi",
   "a": 74,
   "tol": 0.01
  },
  {
   "s": "Week 12: Multiple regression",
   "t": "mcq",
   "q": "What does 2.5 mean?",
   "x": "Hold the other variables constant.",
   "c": "multi",
   "a": 0,
   "opts": [
    "For the same homework and class year, each extra session goes with about 2.5 more points",
    "Each session adds 2.5% to the score",
    "Students attend 2.5 sessions on average"
   ]
  },
  {
   "s": "Week 12: Multiple regression",
   "t": "num",
   "q": "Two students have the same sessions and homework. One is a senior. How many points apart are their predictions?",
   "x": "The Senior switch adds 4 points.",
   "c": "multi",
   "a": 4,
   "tol": 0.01
  },
  {
   "s": "Week 12: Multiple regression",
   "t": "mcq",
   "q": "A new variable raises R&sup2; from 0.76 to 0.77 and lowers adjusted R&sup2; from 0.73 to 0.72. What should you do?",
   "x": "R&sup2; never falls. The drop in adjusted R&sup2; says the variable did not earn its place.",
   "a": 0,
   "opts": [
    "Leave it out",
    "Keep it, because R&sup2; rose",
    "Drop every other variable"
   ]
  },
  {
   "s": "Week 12: Multiple regression",
   "t": "mcq",
   "q": "A model uses both the number of employees and the number of desks. The coefficients look strange. Why?",
   "x": "This is multicollinearity. Keep the one that makes more sense.",
   "a": 0,
   "opts": [
    "The two variables carry nearly the same information",
    "Desks cannot be counted",
    "The model needs more variables"
   ]
  },
  {
   "s": "Week 12: Multiple regression",
   "t": "mcq",
   "q": "With only size in a model, its coefficient is 30. With age added, it falls to 22. What is the best explanation?",
   "x": "This is omitted-variable bias in the first model.",
   "a": 0,
   "opts": [
    "Size and age are related, so size alone was taking credit for both",
    "The second model has an error",
    "Age has no effect"
   ]
  },
  {
   "s": "Week 12: Multiple regression",
   "t": "tf",
   "q": "Adding a variable can lower adjusted R&sup2;.",
   "x": "Adjusted R&sup2; charges a small price for each variable.",
   "a": true
  },
  {
   "s": "Week 13: Decision analysis",
   "t": "num",
   "q": "What is the EMV of the large order, in $K?",
   "x": "0.55(80) + 0.45(&minus;25) = 44 &minus; 11.25 = 32.75.",
   "c": "pay",
   "a": 32.75,
   "tol": 0.01
  },
  {
   "s": "Week 13: Decision analysis",
   "t": "num",
   "q": "What is the EMV of the small order, in $K?",
   "x": "0.55(45) + 0.45(15) = 24.75 + 6.75 = 31.5.",
   "c": "pay",
   "a": 31.5,
   "tol": 0.01
  },
  {
   "s": "Week 13: Decision analysis",
   "t": "num",
   "q": "What is the expected value of perfect information, in $K?",
   "x": "With perfect information: 0.55(80) + 0.45(15) = 50.75. Subtract the best EMV: 50.75 &minus; 32.75 = 18.",
   "c": "pay",
   "a": 18,
   "tol": 0.01
  },
  {
   "s": "Week 13: Decision analysis",
   "t": "mcq",
   "q": "Which order does maximin choose?",
   "x": "The worst cases are &minus;25 and 15. The better one is 15.",
   "c": "pay",
   "a": 0,
   "opts": [
    "The small order",
    "The large order",
    "They tie"
   ]
  },
  {
   "s": "Week 13: Decision analysis",
   "t": "mcq",
   "q": "The shop has $10K in the bank. What should it think about?",
   "x": "EMV does not measure how much a loss would hurt.",
   "c": "pay",
   "a": 0,
   "opts": [
    "A $25K loss could close it, so the small order may be the wiser choice",
    "The large order has the higher EMV, so nothing else matters",
    "The season will be busy, because 0.55 is more than 0.45"
   ]
  },
  {
   "s": "Week 13: Decision analysis",
   "t": "mcq",
   "q": "A study costs $60K. EVPI is $45K. Should you buy it?",
   "x": "EVPI is the most that any study can be worth.",
   "a": 0,
   "opts": [
    "No. Even perfect information is worth less than the study costs",
    "Yes. More information is always better",
    "Yes, if the study is very accurate"
   ]
  },
  {
   "s": "Week 13: Decision analysis",
   "t": "tf",
   "q": "A good decision can have a bad outcome.",
   "x": "Judge a decision by what was known when it was made.",
   "a": true
  },
  {
   "s": "Week 14: The board decision",
   "t": "num",
   "q": "What is the highest total NPV within the budget, in $K?",
   "x": "Clinic and Lobby cost exactly $700K and add 210 + 155 = 365. Garage and Lobby add 325. Clinic and Garage cost $750K, which is over budget.",
   "c": "fund",
   "a": 365,
   "tol": 0.01
  },
  {
   "s": "Week 14: The board decision",
   "t": "num",
   "q": "The clinic has a 25% chance of losing a $120K grant. What is its risk-adjusted NPV, in $K?",
   "x": "210 &minus; 0.25(120) = 180.",
   "c": "fund",
   "a": 180,
   "tol": 0.01
  },
  {
   "s": "Week 14: The board decision",
   "t": "mcq",
   "q": "After that adjustment, which set is best?",
   "x": "Clinic and Lobby are now worth 180 + 155 = 335, which is still more than 325. The lead fell from 40 to 10.",
   "c": "fund",
   "a": 0,
   "opts": [
    "Clinic and Lobby",
    "Garage and Lobby",
    "Clinic and Garage"
   ]
  },
  {
   "s": "Week 14: The board decision",
   "t": "num",
   "q": "The budget rises to $750K. Before any risk, what is the highest total NPV, in $K?",
   "x": "Clinic and Garage now fit, at exactly $750K: 210 + 170 = 380.",
   "c": "fund",
   "a": 380,
   "tol": 0.01
  },
  {
   "s": "Week 14: The board decision",
   "t": "mcq",
   "q": "Which model chooses among all-or-nothing projects under one budget?",
   "x": "Each project is a yes-or-no choice.",
   "a": 0,
   "opts": [
    "Integer programming with 0 or 1 for each project",
    "Simple regression",
    "PERT"
   ]
  },
  {
   "s": "Week 14: The board decision",
   "t": "mcq",
   "q": "A plan leads by $15K. A typical miss in one of its inputs is $60K. What should you report?",
   "x": "Compare the lead with the size of the error.",
   "a": 0,
   "opts": [
    "The lead is smaller than the error behind it, so the choice is close",
    "The plan wins, and no more needs to be said",
    "The analysis has no value"
   ]
  },
  {
   "s": "Week 14: The board decision",
   "t": "tf",
   "q": "If the best set leaves money unspent, the model was solved incorrectly.",
   "x": "Whole projects often cannot use the whole budget.",
   "a": false
  }
 ]
};
