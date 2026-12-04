const G = "1.0", Y = [
  { id: "all", label: "All" },
  { id: "plan", label: "Plan" },
  { id: "decide", label: "Decide" },
  { id: "meetings", label: "Meetings" },
  { id: "track", label: "Track" },
  { id: "map", label: "Map" },
  { id: "make", label: "Make & print" },
  { id: "learn", label: "Learn" }
], P = (a = "Slatebox") => ({ by: a, at: "2026-11-21T00:00:00.000Z", via: "preset" }), O = {
  "now-next-later": {
    title: "Now, next, later",
    lanes: [{ id: "now", label: "Now" }, { id: "next", label: "Next" }, { id: "later", label: "Later" }],
    rules: [{ kind: "capacity", where: "next", max: 3 }]
  },
  // Pros weigh against cons (each card 1 to 5); the criteria the choice is judged by and what it costs sit beside them.
  "pros-cons": {
    title: "Pros and cons",
    lanes: [{ id: "pros", label: "Pros" }, { id: "cons", label: "Cons" }, { id: "criteria", label: "Criteria" }, { id: "costs", label: "Costs" }],
    rules: [],
    weigh: { for: "pros", against: "cons" }
  },
  "must-should-could": { title: "Must, should, could", lanes: [
    { id: "must", label: "Must" },
    { id: "should", label: "Should" },
    { id: "could", label: "Could" },
    { id: "wont", label: "Won't" }
  ], rules: [{ kind: "capacity", where: "must", max: 3 }, { kind: "capacity", where: "could", max: 2 }, { kind: "bin", lane: "wont" }] },
  retro: {
    title: "Retro",
    lanes: [{ id: "well", label: "Went well" }, { id: "change", label: "Change" }, { id: "try", label: "Try" }],
    rules: [{ kind: "capacity", where: "well", max: 3 }, { kind: "capacity", where: "change", max: 3 }, { kind: "capacity", where: "try", max: 3 }]
  },
  triage: {
    title: "Triage",
    lanes: [{ id: "new", label: "New" }, { id: "today", label: "Today" }, { id: "waiting", label: "Waiting" }, { id: "done", label: "Done" }],
    rules: [{ kind: "capacity", where: "today", max: 3 }]
  },
  "team-board": {
    title: "Team board",
    lanes: [
      { id: "todo", label: "To do" },
      { id: "doing", label: "Doing" },
      { id: "review", label: "Review" },
      { id: "done", label: "Done" },
      { id: "wont", label: "Won't do" }
    ],
    rules: [{ kind: "path", from: "any", noSkip: !0 }, { kind: "capacity", where: "doing", max: 3 }, { kind: "bin", lane: "wont" }]
  }
}, z = () => ({ version: 1, title: "Decision path", lanes: [
  { id: "question", label: "The question", station: { column: 0, row: 0, next: ["option-a", "option-b"], outcome: "Say what you are deciding." } },
  { id: "option-a", label: "Option A", station: { column: 1, row: 0, next: ["decide"], outcome: "Weigh the first option." } },
  { id: "option-b", label: "Option B", station: { column: 1, row: 1, next: ["decide"], outcome: "Weigh the second option." } },
  { id: "decide", label: "Decide", station: { column: 2, row: 0, next: [], outcome: "Write down what you chose and why." } }
], cards: [{ id: "token", label: "Our choice", laneId: "question" }] }), e = (a, t, r, s) => ({ edit: a, words: t, say: r, ...s && { rule: s } }), f = (a = e("add_rule", "Cards move one column at a time", "Cards move one column at a time", "path"), t = []) => [
  e("add_rule", "Limit a column", "Let {busy} hold 1", "capacity"),
  a,
  ...t,
  e("move_card", "Move a card", "Move {card} to {other}"),
  e("add_card", "Add a card", "Add a card called Snacks to {lane}"),
  e("rename_card", "Rename a card", "Rename {card} to Review notes"),
  e("remove_card", "Remove a card", "Remove {card}"),
  e("rename_lane", "Rename a column", "Rename {lane} to Blocked"),
  e("rename_workshop", "Rename the board", "Rename the board to Team review"),
  e("set_rule", "Warn instead of refusing", "Just warn me when {ruled} is full"),
  e("remove_rule", "Remove a rule", "Remove the {ruled} rule")
], c = ["Up to 8 boards on one slate, side by side; past that, it opens on a new slate.", "Up to 5 columns and 24 cards."], T = (a) => [...new Set(a.map((t) => t.edit))], D = (a) => [...new Set(a.flatMap((t) => t.rule ? [t.rule] : []))], g = (a, t, r, s, i, l, o, n = {}) => ({
  id: a,
  group: t,
  name: r,
  line: s,
  synonyms: i,
  build: { kind: "lanes" },
  addSay: ["Add " + h(r) + r.toLowerCase(), "Add " + h(r) + r.toLowerCase() + " about {topic}"],
  edits: T(n.moves ?? f()),
  rules: D(n.moves ?? f()),
  moves: f(),
  limits: c,
  loop: { src: "/library/" + a + ".svg", alt: r + ": " + o.join(" "), caption: l, steps: o },
  multiPerSlate: !0,
  ...n
}), u = (a) => ({ moves: a, edits: T(a), rules: D(a) }), U = (a) => a ? [
  e("add_rule", "Let a task slip, in red", "Let things slip past " + a + " but show them in red", "deadline"),
  e("set_rule", "Stop a slip at what waits on it", "Stop me instead of pushing dependent tasks", "cascade"),
  e("add_rule", "Add a freeze", "Nothing ships in code freeze, {dates}", "blackout"),
  e("add_rule", "Keep a team’s tasks apart", "{lane}’s tasks can’t overlap", "overlap"),
  e("add_rule", "Lock a task", "Lock {card}", "locked"),
  e("add_rule", "Snap to weeks", "Snap to weeks", "snap"),
  e("set_task", "Stretch a task", "Make {card} 3 days"),
  e("set_launch_day", "Move " + a, "Move " + a + " to {later}"),
  e("link_tasks", "Make a task wait on another", "{card} waits on {other card}"),
  e("add_card", "Add a task", "Add a task called Docs to {lane}"),
  e("rename_card", "Rename a task", "Rename {card} to Review notes")
] : [
  e("add_rule", "Keep a runway floor", "Never let runway drop below 15 months", "deadline"),
  e("add_rule", "Lock a signed offer", "Lock {card}", "locked"),
  e("set_rule", "Stop a slip at what waits on it", "Stop me instead of pushing dependent hires", "cascade"),
  e("set_task", "Move a hire", "Push {card} to {month}"),
  e("set_band_cost", "Price a role band", "{band} costs $16k a month"),
  e("set_funding", "Move the round", "Move the round to {month}"),
  e("add_card", "Add a hire", "Add a Designer to {lane}"),
  e("rename_card", "Rename a hire", "Rename {card} to Staff eng")
], _ = (a, t, r, s, i, l, o = "launch-plan", n = "launch-plan") => ({
  id: a,
  group: "plan",
  name: t,
  line: r,
  synonyms: s,
  build: { kind: n, sample: o },
  addSay: ["Add " + h(t) + t.toLowerCase(), "Add " + h(t) + t.toLowerCase() + " about {topic}"],
  ...u(U(n === "hiring-plan" ? "" : o === "go-live" ? "go-live" : "launch")),
  limits: [n === "hiring-plan" ? "Cost is per role band, never per person. On a phone it is read-only." : "Up to 12 tasks on 2 to 4 teams.", c[0]],
  loop: { src: "/library/" + a + ".svg", alt: t + ": " + l.join(" "), caption: i, steps: l },
  multiPerSlate: !0
}), v = (a, t) => [...a ? [
  e("add_rule", "Weight piles by ARR", "Weight by ARR", "rank"),
  e("add_rule", "Cap a pile", "Piles hold at most 2", "children"),
  e("add_rule", "Send far drops to Unsorted", "Drops in empty space go to Unsorted", "emptyDrop"),
  e("add_rule", "Group piles into themes", "Group {pile} and {other pile} into Product", "depth"),
  e("nest_card", "Move a note to a pile", "Move {item} to {pile}"),
  e("merge_cards", "Merge two piles", "Merge {other pile} into {pile}"),
  e("set_layout", "Hand the top piles to a discovery tree", "Turn the top 3 piles into a discovery tree"),
  e("add_card", "Add a note", "Add a note called Slow exports to {pile}"),
  e("set_source", "Say who said it", "{item} came from Initech")
] : [
  ...t,
  e("nest_card", "Move a card under another", "Move {item} under {parent}")
], e("rename_card", "Rename a card", "Rename {item} to Self-serve import"), e("remove_card", "Remove a card", "Remove {item}")], x = [e("set_rule", "Make a warning a rule", "Stop me when an action is not under a cause", "nests"), e("add_card", "Ask why once more", "Add a cause called Unclear pricing page under {parent}")], b = (a, t, r, s, i, l, o, n, d) => (
  // A name that is a verb ("Sort the evidence") is added as a board to do it.
  {
    id: a,
    group: t,
    name: r,
    line: s,
    synonyms: i,
    build: { kind: "nest", sample: l },
    addSay: [0, 1].map((p) => "Add " + (/^(?:sort|break)\b/i.test(r) ? "a board to " : h(r)) + r.toLowerCase() + (p ? " about {topic}" : "")),
    ...u(d),
    limits: ["Up to 40 cards. On a phone it is an outline.", c[0]],
    loop: { src: "/library/" + a + ".svg", alt: r + ": " + n.join(" "), caption: o, steps: n },
    multiPerSlate: !0
  }
), E = [
  e("add_rule", "Limit a square", "Plan it holds 2", "quadrant"),
  e("set_rule", "Make room in Do now", "Do now holds 4", "quadrant"),
  e("score_card", "Move an idea to a square", "Move {scored} to Later"),
  e("score_card", "Score an idea", "Score {waiting} impact 7, effort 8"),
  e("rename_field", "Rename the axes", "Rename the axes Reach and Confidence"),
  e("add_card", "Add an idea", "Add a card called Webhooks"),
  e("rename_card", "Rename an idea", "Rename {scored} to Self-serve import"),
  e("remove_card", "Remove an idea", "Remove {scored}")
], N = [
  e("set_rule", "Change the span of control", "No manager over 3 reports", "children"),
  e("add_rule", "Keep a role from managing", "Engineers don’t manage", "parent"),
  e("set_rule", "Make a warning a rule", "Stop me when a manager has no designer", "contains"),
  e("nest_card", "Move someone, with their team", "Move {manager} under {other manager}"),
  e("set_role", "Fill an open role", "Make {open} a manager"),
  e("add_card", "Add a hire", "Add a designer called Mia Holt under {manager}"),
  e("add_field", "Track a yes/no field", "Track remote as yes or no"),
  e("set_field", "Mark a contractor", "{person} is a contractor"),
  e("rename_card", "Rename someone", "Rename {person} to Ravi Shah, Staff"),
  e("remove_card", "Remove someone", "Remove {person}")
], I = [
  e("set_rule", "Bring what is under a card along", "When I move a key result, bring its initiatives along", "sameOwnerAs"),
  e("set_rule", "Refuse a cross-team owner", "Stop me when a key result is owned outside its objective’s team", "sameOwnerAs"),
  e("set_rule", "Ask about what is under it", "Ask before moving what is under a card"),
  e("set_owner", "Give a card to a team", "Give {kr} to {owner}"),
  e("add_owner", "Add a team", "Add Data as a team"),
  e("nest_card", "Move a card under another", "Move {kr} under {parent}"),
  e("add_card", "Add an initiative", "Add an initiative called Status page under {kr}"),
  e("rename_card", "Rename a card", "Rename {kr} to Activation in a week"),
  e("remove_card", "Remove a card", "Remove {kr}")
], S = (a, t, r, s, i, l, o, n, d, p, y) => ({
  id: a,
  group: t,
  name: r,
  line: s,
  synonyms: i,
  build: { kind: "nest", sample: l },
  addSay: [p, p + " about {topic}"],
  ...u(d),
  limits: [y, c[0]],
  loop: { src: "/library/" + a + ".svg", alt: r + ": " + n.join(" "), caption: o, steps: n },
  multiPerSlate: !0
}), j = [
  e("add_rule", "Limit a kind of tile", "At most 4 questions per page", "tileMax"),
  e("add_rule", "Let pictures be big", "Pictures can be 2 by 2", "tileSpan"),
  e("add_rule", "Ask every page for a tile", "Every page needs a word bank", "tileNeeds"),
  e("add_rule", "Say which tiles it uses", "Only headings, questions, answer lines and word banks", "tileTypes"),
  e("place_tile", "Put a tile in a cell", "Put {card} on Page 1 at row 5 column 2"),
  e("set_grid", "Change the grid", "Make it 3 columns"),
  e("set_page", "Change the page", "Make it A4 landscape"),
  e("add_tile", "Add a word bank", "Add a word bank: sun, rain, cloud"),
  e("set_tile", "Change what a tile says", "Make {card} say Show each step"),
  e("add_page", "Add a page like this one", "Duplicate Page 1"),
  e("rename_card", "Rename a tile", "Rename {card} to Review notes"),
  e("remove_card", "Remove a tile", "Remove {card}")
], h = (a) => /^pros/i.test(a) ? "" : /^[aeiou]/i.test(a) ? "an " : "a ", C = [
  e("move_card", "Move a chip", "Move {card} to {other}"),
  e("rename_lane", "Rename a choice", "Rename {lane} to Blocked"),
  e("rename_card", "Rename a chip", "Rename {card} to Review notes"),
  e("rename_workshop", "Rename the board", "Rename the board to Team review")
], B = C.filter((a) => a.edit !== "move_card"), w = (a, t, r, s, i, l, o, n, d = C) => ({
  id: a,
  group: t,
  name: r,
  line: s,
  synonyms: i,
  build: { kind: "lanes" },
  addSay: ["Add " + h(r) + r.toLowerCase(), "Add " + h(r) + r.toLowerCase() + " about {topic}"],
  ...u(d),
  limits: [c[0], n],
  loop: { src: "/library/" + a + ".svg", alt: r + ": " + o.join(" "), caption: l, steps: o },
  multiPerSlate: !0
}), R = {
  "quick-poll": () => ({
    version: 1,
    title: "Quick poll",
    callout: { kicker: "Quick poll", text: "Which would you choose?" },
    lanes: [{ id: "vote-tray", label: "Your vote" }, { id: "option-a", label: "Option A" }, { id: "option-b", label: "Option B" }, { id: "option-c", label: "Option C" }, { id: "not-sure", label: "Not sure yet" }],
    cards: [{ id: "vote", label: "My vote", laneId: "vote-tray" }],
    quiz: { mode: "practice", tray: "vote-tray", questions: [{ qid: "poll", prompt: "Which would you choose?", lanes: ["option-a", "option-b", "option-c", "not-sure"], cards: ["vote"] }] },
    behaviour: { version: 1, rev: 0, rules: [m(1, { kind: "tally", show: "after-answer" })] }
  }),
  "confidence-scale": () => ({
    version: 1,
    title: "Confidence scale",
    callout: { kicker: "How sure are you?", text: "How sure are you about this?" },
    lanes: [
      { id: "answer-tray", label: "Your answer" },
      { id: "level-1", label: "Not sure" },
      { id: "level-2", label: "A little sure" },
      { id: "level-3", label: "Fairly sure" },
      { id: "level-4", label: "Very sure" },
      { id: "level-5", label: "Certain" }
    ],
    cards: [{ id: "confidence", label: "My answer", laneId: "answer-tray" }],
    quiz: { mode: "practice", tray: "answer-tray", questions: [{ qid: "confidence", prompt: "How sure are you about this?", lanes: ["level-1", "level-2", "level-3", "level-4", "level-5"], cards: ["confidence"] }] },
    behaviour: { version: 1, rev: 0, rules: [m(1, { kind: "tally", show: "after-answer" })] }
  }),
  // Its answer is kept apart from the board (the app's key store, under keyRef); a reveal rule names the note beside it
  // that shows what really happened once the guess is in (withRevealNote).
  predict: () => ({
    version: 1,
    title: "Prediction",
    callout: { kicker: "Predict", text: "What do you think happens next?" },
    lanes: [{ id: "guess-tray", label: "Your guess" }, { id: "choice-a", label: "Choice A" }, { id: "choice-b", label: "Choice B" }, { id: "choice-c", label: "Choice C" }],
    cards: [{ id: "guess", label: "My guess", laneId: "guess-tray" }],
    quiz: { mode: "practice", tray: "guess-tray", questions: [{ qid: "predict", prompt: "What do you think happens next?", lanes: ["choice-a", "choice-b", "choice-c"], cards: ["guess"] }] },
    behaviour: { version: 1, rev: 0, rules: [m(1, { kind: "answer", questions: [{ qid: "predict", type: "single", keyRef: "predict" }] })] }
  }),
  reflect: () => ({
    version: 1,
    title: "Reflection",
    callout: { kicker: "Reflect", text: "What will you do differently because of this?" },
    lanes: [{ id: "reflection-lane", label: "Your reflection" }],
    cards: [{ id: "reflection", label: "Write your answer here", laneId: "reflection-lane" }],
    behaviour: { version: 1, rev: 0, rules: [m(1, { kind: "write", card: "reflection", maxChars: 500, private: !0 })] }
  }),
  // A ranking (learnBoards.ts): items wait in To rank, Your top 3 holds three in order, the class's order shows once
  // you have ranked. Ungraded (an opinion); add_component's rank { graded } grades it against a key.
  rank: () => ({
    version: 1,
    title: "Ranking",
    callout: { kicker: "Rank it", text: "Pick your top 3, most important first." },
    lanes: [{ id: "rank-tray", label: "To rank" }, { id: "ranked", label: "Your top 3" }],
    cards: [["item-speed", "Faster search"], ["item-sso", "Single sign-on"], ["item-export", "Exports"], ["item-mobile", "Mobile app"], ["item-alerts", "Slack alerts"]].map(([a, t]) => ({ id: a, label: t, laneId: "rank-tray" })),
    quiz: { mode: "practice", tray: "rank-tray", questions: [{ qid: "rank", prompt: "Pick your top 3, most important first.", lanes: ["ranked"], cards: ["item-speed", "item-sso", "item-export", "item-mobile", "item-alerts"] }] },
    rank: { lane: "ranked", top: 3 },
    behaviour: { version: 1, rev: 0, rules: [m(1, { kind: "tally", show: "after-answer" }), { ...m(2, { kind: "capacity", where: "ranked", max: 3 }), severity: "refuse" }] }
  }),
  // A pipeline (learnBoards.ts): stations left to right with fixed arrows, each a slot that holds one piece, the
  // pieces in a tray. Its key (which piece goes where) and slot captions are kept apart from the board.
  pipeline: () => ({
    version: 1,
    title: "Assemble the flow",
    callout: { kicker: "Assemble the flow", text: "Put each step in its place in the flow." },
    lanes: [
      { id: "slot-1", label: "Step 1", station: { column: 0, row: 0, next: ["slot-2"], outcome: "Step 1 of 4." } },
      { id: "slot-2", label: "Step 2", station: { column: 1, row: 0, next: ["slot-3"], outcome: "Step 2 of 4." } },
      { id: "slot-3", label: "Step 3", station: { column: 2, row: 0, next: ["slot-4"], outcome: "Step 3 of 4." } },
      { id: "slot-4", label: "Step 4", station: { column: 3, row: 0, next: [], outcome: "Step 4 of 4." } },
      { id: "pieces", label: "Pieces", station: { column: 0, row: 1, next: [], outcome: "The pieces to place." } }
    ],
    cards: [["piece-review", "Review"], ["piece-plan", "Plan"], ["piece-ship", "Ship"], ["piece-build", "Build"]].map(([a, t]) => ({ id: a, label: t, laneId: "pieces" })),
    quiz: { mode: "practice", tray: "pieces", questions: [{ qid: "flow", prompt: "Put each step in its place in the flow.", lanes: ["slot-1", "slot-2", "slot-3", "slot-4"], cards: ["piece-review", "piece-plan", "piece-ship", "piece-build"] }] },
    behaviour: { version: 1, rev: 0, rules: [{ ...m(1, { kind: "capacity", where: "*slots", max: 1 }), severity: "refuse" }] }
  }),
  "graded-sort": () => ({
    version: 1,
    title: "Sorting quiz",
    callout: { kicker: "Sort it", text: "Sort each card into its group." },
    lanes: [{ id: "sort-tray", label: "To sort" }, { id: "group-a", label: "Group A" }, { id: "group-b", label: "Group B" }],
    cards: [
      { id: "item-1", label: "First item", laneId: "sort-tray" },
      { id: "item-2", label: "Second item", laneId: "sort-tray" },
      { id: "item-3", label: "Third item", laneId: "sort-tray" },
      { id: "item-4", label: "Fourth item", laneId: "sort-tray" }
    ],
    quiz: { mode: "graded", tray: "sort-tray", questions: [{ qid: "sort", prompt: "Sort each card into its group.", lanes: ["group-a", "group-b"], cards: ["item-1", "item-2", "item-3", "item-4"] }] },
    behaviour: { version: 1, rev: 0, rules: [m(1, { kind: "answer", questions: [{ qid: "sort", type: "sort", keyRef: "sort" }] })] }
  })
};
function m(a, t) {
  return { id: "rule-" + a, on: !0, severity: "warn", set: P(), ...t };
}
function H(a, t, r = "Slatebox") {
  const s = a.behaviour ?? { version: 1, rev: 0, rules: [] }, i = s.rules.find((n) => n.kind === "reveal"), l = { by: r, at: (/* @__PURE__ */ new Date()).toISOString(), via: "preset" }, o = i ? s.rules.map((n) => n === i ? { ...i, notes: [.../* @__PURE__ */ new Set([...i.notes ?? [], ...t])], set: l } : n) : [...s.rules, { id: F(s.rules), kind: "reveal", after: "answer", notes: [...new Set(t)], on: !0, severity: "warn", set: l }];
  return { ...a, behaviour: { ...s, rev: s.rev + 1, rules: o } };
}
const F = (a) => {
  let t = 1;
  for (; a.some((r) => r.id === "rule-" + t); ) t++;
  return "rule-" + t;
}, k = [
  g(
    "now-next-later",
    "plan",
    "Now / Next / Later",
    "Order work loosely; Next holds 3",
    ["roadmap", "plan work", "priorities", "order work", "backlog"],
    "Next holds 3.",
    ["Drag a note into a column: it becomes a card.", "A full column dims and says why."],
    { addSay: ["Add a Now / Next / Later board", "Add a Now / Next / Later board about {topic}"] }
  ),
  g(
    "pros-cons",
    "decide",
    "Pros and cons",
    "Weigh one decision: pros against cons, with criteria and costs",
    ["pro con", "pros cons", "pro/con analysis", "weigh a decision", "decide", "tradeoffs", "trade-offs", "weighted", "criteria", "costs"],
    "Weighs Pros against Cons.",
    ["Drag a note in: it becomes a point.", "Give a point a weight: the lean follows."],
    {
      addSay: ["Add pros and cons", "Add pros and cons for {topic}"],
      ...u([e("set_card_points", "Weigh a point", "Weigh {card} 3"), e("set_weighing", "Weigh other columns", "Weigh {lane} against {other}"), ...f()]),
      limits: [...c, "A point weighs 1 to 5; one with no weight counts 1."]
    }
  ),
  g(
    "must-should-could",
    "decide",
    "Must / Should / Could",
    "Prioritize with limits",
    ["moscow", "prioritise", "prioritize", "priorities", "features", "scope"],
    "Could holds 2.",
    ["Drop a card in Must or Could.", "A full column refuses, in its own words."],
    { addSay: ["Add a Must / Should / Could board", "Add a Must / Should / Could board about {topic}"] }
  ),
  {
    id: "decision-path",
    group: "decide",
    name: "Decision path",
    line: "Walk through a choice step by step",
    synonyms: ["decision tree", "walk through", "flow", "choice", "path", "decide"],
    build: { kind: "map" },
    addSay: ["Add a decision path", "Add a decision path about {topic}"],
    ...u([
      e("add_station", "Add a step", "Add Follow-up after {lane}"),
      e("connect_stations", "Connect two steps", "Connect {lane} to {other}"),
      e("move_card", "Move the token", "Move {card} to {other}"),
      e("rename_lane", "Rename a step", "Rename {lane} to Build it")
    ]),
    limits: ["Up to 5 steps on a 3 by 3 grid.", c[0]],
    loop: { src: "/library/decision-path.svg", alt: "Decision path: the token moves only along connected steps.", caption: "Not connected", steps: ["Drag the token along a path.", "A step with no path to it dims."] },
    multiPerSlate: !0
  },
  g(
    "retro",
    "meetings",
    "Retro",
    "Went well, change, try: 3 cards each",
    ["retrospective", "retro", "run a retro", "team meeting", "look back", "lessons"],
    "Try holds 3.",
    ["A note turns into a card and back.", "Each column holds 3; the fourth is refused."]
  ),
  g(
    "triage",
    "track",
    "Triage",
    "Sort incoming work; Today holds 3",
    ["triage", "inbox", "incoming", "support", "bugs", "sort work", "track work"],
    "Today holds 3.",
    ["A card goes into Today.", "A full Today refuses."],
    { addSay: ["Add a triage board", "Add a triage board about {topic}"] }
  ),
  g(
    "team-board",
    "track",
    "Team board",
    "Your working agreements, enforced: limits, paths, a bin",
    ["kanban", "team board", "working agreements", "wip limit", "to do doing done", "track work", "sprint"],
    "Doing holds 3.",
    ["A full Doing shows 3 of 3 and dims.", "The next card dragged to Doing is refused with that sentence."],
    {
      addSay: ["Add a team board", "Add a team board about {topic}"],
      ...u(f(e("add_rule", "Send cards one way", "From {busy} cards go only to {other}", "path"), [e("add_rule", "Add a bin", "Make {lane} a bin", "bin")]))
    }
  ),
  _(
    "launch-plan",
    "Launch plan",
    "Tasks on real dates toward launch day, with your rules",
    ["launch", "timeline", "gantt", "schedule", "deadline", "release date", "code freeze"],
    "A slip pushes the tasks that wait on it.",
    ["Slide a task: what waits on it follows.", "Past launch it stops."]
  ),
  _(
    "customer-go-live",
    "Customer go-live",
    "Us and the customer, toward one go-live date",
    ["go-live", "onboarding", "implementation", "rollout", "kickoff"],
    "Days are working days: weekends don’t count.",
    ["Slide a task: weekends don’t count.", "Past go-live it stops."],
    "go-live"
  ),
  _(
    "hiring-plan",
    "Hiring plan",
    "Hires over the year, with runway",
    ["hiring", "headcount", "recruiting", "hires", "runway", "burn"],
    "Hires snap to whole weeks.",
    ["Drag a hire later: runway grows.", "Below your floor it stops."],
    "hiring-plan",
    "hiring-plan"
  ),
  b(
    "sort-evidence",
    "decide",
    "Sort the evidence",
    "Pile up what customers said; piles rank as you sort",
    ["affinity", "synthesis", "interviews", "research", "feedback", "themes", "feature requests", "cluster"],
    "sort-evidence",
    "Piles rank by number of customers.",
    ["Drag a note to another pile: the counts change and the piles re-rank.", "Let go in empty space: a new pile."],
    v(!0, [])
  ),
  b(
    "discovery-tree",
    "decide",
    "Discovery tree",
    "Outcome, opportunities, solutions: what to build next",
    ["opportunity solution tree", "discovery", "outcome", "what to build", "product discovery", "opportunities"],
    "discovery-tree",
    "Solutions sit under an opportunity.",
    ["Drag a solution under the outcome: refused, in the rule’s words.", "Say “Let solutions sit under the outcome for now”: it lands."],
    v(!1, [
      e("add_rule", "Let a card sit elsewhere", "Let solutions sit under the outcome for now", "nests"),
      e("set_rule", "Warn instead of blocking", "Warn instead of blocking", "nests"),
      e("add_rule", "Cap an opportunity", "An opportunity holds at most 2 solutions", "children"),
      e("add_card", "Add a solution", "Add a solution called Sample data under {opportunity}")
    ])
  ),
  b(
    "break-down-problem",
    "decide",
    "Break down a problem",
    "Ask why until you reach causes you can act on",
    ["issue tree", "root cause", "5 whys", "five whys", "problem", "why", "diagnose"],
    "break-down",
    "Actions sit under a cause (a warning only).",
    ["Drag a cause under another: why, once more.", "An action off a cause is flagged, never refused."],
    v(!1, x)
  ),
  b(
    "incident-review",
    "meetings",
    "Incident review",
    "What broke, why, and what to fix",
    ["incident", "postmortem", "post-mortem", "outage", "retro", "root cause"],
    "incident-review",
    "Actions sit under a cause (a warning only).",
    ["Drag a cause under the incident.", "An action off a cause is flagged."],
    v(!1, x)
  ),
  S(
    "impact-effort",
    "decide",
    "Impact × effort",
    "Score ideas on two axes; Do now holds 3",
    ["2x2", "impact effort", "prioritise", "prioritize", "quick wins", "grooming", "bets", "value effort", "matrix"],
    "impact-effort",
    "Do now holds 3.",
    ["Drag an idea across the square: its scores follow.", "A fourth into Do now is refused, naming the weakest there."],
    E,
    "Add an impact × effort board",
    "Up to 40 cards, scored 0 to 10. On a phone it is a 358 px square."
  ),
  S(
    "reorg-sandbox",
    "plan",
    "Reorg & hiring sandbox",
    "Try who reports to whom before you announce it",
    ["org chart", "reorg", "reporting lines", "team structure", "span of control", "managers", "headcount", "hiring"],
    "reorg",
    "Open roles don’t manage.",
    ["Drag a manager: the whole team comes along.", "Under an open role it is refused."],
    N,
    "Add a reorg & hiring sandbox",
    "Up to 40 people. Roles and yes/no fields only, never salaries. Paste a list of name, role, manager to fill it. On a phone it is an outline; move people by chat."
  ),
  S(
    "goals-owners",
    "plan",
    "Goals & owners",
    "Objectives, key results and the teams that own them",
    ["okr", "okrs", "goals", "objectives", "key results", "quarterly planning", "ownership", "owners"],
    "goals",
    "A card is owned by the team that owns what it sits under (a warning only).",
    ["Drop a key result on another team.", "It lands, flagged cross-team."],
    I,
    "Add a goals & owners board",
    "Up to 40 cards and 8 teams. On a phone it is an outline; change teams by chat."
  ),
  {
    id: "printable-page",
    group: "make",
    name: "Printable page",
    line: "Snap tiles into a page’s cells, then print it or save a PDF",
    synonyms: ["worksheet", "printable", "print", "handout", "flashcards", "bingo", "sticker sheet", "comic page", "layout", "compose a page", "pdf", "page builder", "snap"],
    build: { kind: "grid", sample: "worksheet" },
    addSay: ["Add a printable page", "Add a printable page about {topic}"],
    ...u(j),
    limits: ["Letter or A4, 1 to 12 rows and 1 to 8 columns of cells, up to 4 pages and 120 tiles.", c[0]],
    loop: {
      src: "/library/printable-page.svg",
      alt: "Printable page: drag a tile from the tray onto a cell; it snaps there, and a taken cell refuses.",
      caption: "Tiles snap to free cells; none overlap.",
      steps: ["Drag a stamp from the tray: a copy snaps into the cell.", "Print the page, or save it as a PDF."]
    },
    multiPerSlate: !0
  },
  {
    id: "sales-pipeline",
    group: "track",
    name: "Sales pipeline",
    line: "Move deals through stages toward a target",
    synonyms: ["deals", "sales", "pipeline", "crm", "track deals", "forecast", "customers"],
    build: { kind: "pipeline", sample: "pipeline" },
    addSay: ["Add a sales pipeline", "Add a sales pipeline about {topic}"],
    ...u([
      e("move_card", "Carry a deal on", "Move {card} to {other}"),
      e("set_amount", "Price a deal", "Make {card} $40k"),
      e("set_target", "Set the target", "Set the target to $300k"),
      e("add_card", "Add a deal", "Add a deal called Initech to {lane}"),
      e("add_rule", "Ask for an amount", "{lane} needs an amount", "gate"),
      e("add_rule", "Limit a stage", "Let {busy} hold 1", "capacity")
    ]),
    limits: ["Up to 16 deals.", c[0]],
    loop: { src: "/library/sales-pipeline.svg", alt: "Sales pipeline: carry a deal on; stages it cannot skip dim; the forecast moves.", caption: "Proposal holds 3.", steps: ["Carry a deal to the next stage.", "A full stage refuses."] },
    multiPerSlate: !0
  },
  {
    id: "budget",
    group: "plan",
    name: "Budget",
    line: "Split a fixed total across teams",
    synonyms: ["budget", "money", "spend", "allocate", "costs"],
    build: { kind: "budget", sample: "budget" },
    addSay: ["Add a budget", "Add a budget about {topic}"],
    ...u([
      e("shift_budget", "Move money between teams", "Move $10k from {lane} to {other}"),
      e("set_amount", "Price a line item", "Make {card} $20k"),
      e("add_card", "Add a line item", "Add a line item called Events for $10k to {lane}")
    ]),
    limits: ["The total stays fixed.", c[0]],
    loop: { src: "/library/budget.svg", alt: "Budget: move money between teams; the total stays fixed.", caption: "The total stays fixed.", steps: ["Move a divider between teams.", "The total stays the same."] },
    multiPerSlate: !0
  },
  w(
    "quick-poll",
    "meetings",
    "Quick poll",
    "Everyone drops a vote; the shares show once you answer",
    ["poll", "vote", "survey", "quick poll", "show of hands", "straw poll", "icebreaker"],
    "Each column shows what share of everyone chose it, once you have answered.",
    ["Drag your vote into a column.", "The columns show how everyone chose."],
    "Up to 5 choices, each with its share."
  ),
  w(
    "confidence-scale",
    "meetings",
    "Confidence scale",
    "Five steps from not sure to certain; see how sure the room is",
    ["confidence", "how sure", "fist of five", "scale", "rating", "temperature check", "gut check"],
    "Each column shows what share of everyone chose it, once you have answered.",
    ["Drag your answer to how sure you are.", "The steps show how sure everyone is."],
    "Five steps, each with its share."
  ),
  w(
    "predict",
    "learn",
    "Prediction",
    "Guess first; the answer appears once your guess is in",
    ["predict", "prediction", "guess", "reveal", "what happens next", "hypothesis"],
    "Grades 1 question. The answers are kept apart from the board.",
    ["Drag your guess into a choice.", "What really happened appears beside it."],
    "Up to 5 choices. The answer is kept apart from the board."
  ),
  w(
    "reflect",
    "learn",
    "Reflection",
    "One card that is yours to write in, kept private",
    ["reflect", "reflection", "journal", "takeaway", "write", "exit ticket", "lesson learned"],
    "The card in Your reflection is yours to write in, up to 500 characters; only you see it.",
    ["Tap the card and write your answer.", "Your words are kept for you alone."],
    "Up to 500 characters, kept for you alone.",
    B
  ),
  w(
    "graded-sort",
    "learn",
    "Sorting quiz",
    "Sort cards into groups, then check how many are right",
    ["sort", "sorting", "categorize", "categorise", "classify", "group", "quiz", "knowledge check"],
    "Grades 1 question. The answers are kept apart from the board.",
    ["Drag each card into its group.", "Right cards get a tick, wrong ones a cross."],
    "Up to 8 cards in 2 to 5 groups. The answers are kept apart from the board."
  ),
  ...$(),
  // Round 2 (learnBoards.ts, learnKinds.ts): each says in its line what it shows that a column of chips can't.
  {
    ...w(
      "rank",
      "learn",
      "Ranking",
      "Rank them, then see the class’s order: you can’t put everything first",
      ["rank", "ranking", "prioritize", "prioritise", "priorities", "top 3", "forced ranking", "order", "stack rank", "vote", "what to fix first"],
      "Your top 3 holds 3.",
      ["Drag the cards into your order: the others spring aside.", "The class’s order appears beside yours, up or down by how many places."],
      "Up to 12 items; a top 1 to 12 counts. The class’s order is counted from everyone’s answers, never who."
    ),
    teams: "Prioritization, a retro’s what to fix first, feature voting with a forced order."
  },
  {
    ...b(
      "tree",
      "learn",
      "Sort into a tree",
      "Shows what is a kind of what, the hierarchy a column flattens",
      ["tree", "taxonomy", "hierarchy", "classify", "categorize", "categorise", "kind of", "breakdown", "ownership", "org chart", "sort into a tree"],
      "sort-tree",
      "A card sits under its own kind.",
      ["Drag a card under the kind it belongs to: a group carries its cards with it.", "After checking, the expert tree shows as ghost lines."],
      [
        e("nest_card", "Move a card under another", "Move {item} under {parent}"),
        e("rename_card", "Rename a card", "Rename {item} to Self-serve import"),
        e("rename_workshop", "Rename the board", "Rename the board to Team review")
      ]
    ),
    limits: ["Up to 8 groups and 12 cards to place. On a phone it is an outline with indent buttons.", c[0]],
    teams: "Taxonomies, ownership maps, feature breakdowns."
  },
  {
    ...w(
      "pipeline",
      "learn",
      "Assemble the flow",
      "The arrows show what feeds what, not just the order a column gives",
      ["pipeline", "flow", "process", "process map", "how we ship", "steps", "sequence", "workflow", "incident flow", "assemble the flow"],
      "Each slot holds 1.",
      ["Drop each piece on its slot: a full slot refuses.", "Right and complete: a packet runs along the arrows."],
      "Up to 6 slots and 10 pieces, decoys included. Slot captions show only after checking."
    ),
    build: { kind: "map" },
    teams: "Process mapping, onboarding’s how we ship, an incident’s flow."
  }
];
function $() {
  const a = (r) => [
    e("place_card", "Place a chip", r),
    e("rename_card", "Rename a chip", "Rename {card} to Review notes"),
    e("rename_workshop", "Rename the board", "Rename the board to Team review")
  ], t = (r, s, i, l, o, n, d, p, y, L, W) => ({
    id: r,
    group: "learn",
    name: s,
    line: i,
    synonyms: l,
    build: { kind: "axis", sample: r },
    addSay: ["Add " + h(s) + s.toLowerCase(), "Add " + h(s) + s.toLowerCase() + " about {topic}"],
    ...u(p),
    limits: [c[0], d],
    loop: { src: "/library/" + r + ".svg", alt: s + ": " + n.join(" "), caption: o, steps: n },
    multiPerSlate: !0,
    teaches: y,
    teamUse: L,
    add: W
  });
  return [
    t(
      "timeline",
      "Timeline",
      "Place events on a timeline; see how far apart they really are",
      ["timeline", "place on a timeline", "when did it happen", "history", "chronology", "dates", "years", "order events"],
      "Values snap to every year.",
      ["Drag a chip onto its year: it stands on the line.", "Once graded, the true years drop in with a line from each guess."],
      "Up to 12 chips on one line, with up to 6 rows.",
      [e("place_card", "Place a chip", "Put {card} at 2012"), ...a("Put {card} at 2012").slice(1)],
      "It shows distance in time, not just order: a crowded few years and a quiet decade look different, and two events can share a year.",
      "Project history, a release retro, roadmap guesses against what really happened.",
      { kind: "timeline", fields: { title: "What the timeline asks.", range: "[start, end] of the line.", unit: "year, month or day.", chips: "The events to place (up to 12).", rows: "Optional rows, one per lab or team (2 to 6)." } }
    ),
    t(
      "estimate",
      "Estimate",
      "Commit to a number on a line, or a range; see how close you were",
      ["estimate", "guess the number", "how many", "how much", "number line", "calibration", "planning poker", "sizing", "guess the metric"],
      "Under the line, everyone’s answers show as a spread, once you have answered.",
      ["Drag your marker to a number (a log line for big ones).", "The true number lands; the class’s spread shows under the line."],
      "One marker, or a low and a high end. Linear or log.",
      [e("set_value", "Set your estimate", "Set my guess to 175 billion"), ...a("").slice(1)],
      "You commit to a size with no options to rule out; a log line makes a hundredfold jump felt, and a range teaches calibration.",
      "Estimation calibration, planning-poker style sizing, a guess-the-metric kickoff.",
      { kind: "estimate", fields: { title: "What to estimate.", scale: "linear or log.", min: "Where the line starts.", max: "Where it ends.", unit: "number, percent, year, month or day.", range: "True for a low and a high end.", anchors: "Optional known marks, [{label, at}]." } }
    ),
    t(
      "spectrum",
      "Spectrum",
      "Say where you stand between two ends; see where the room stands",
      ["spectrum", "where do you stand", "fist of five", "alignment", "agree disagree", "slider", "stance", "opinion scale"],
      "Under the line, everyone’s answers show as a spread, once you have answered.",
      ["Drag your marker between the two ends.", "The room’s spread appears; asked again later, an arrow shows how far you moved."],
      "One marker between two ends; no right answer.",
      [e("set_value", "Say where you stand", "Set my answer to 70"), ...a("").slice(1)],
      "Opinions are continuous: a few columns hide where people really are, and asked twice it shows how far each person moved.",
      "Fist-of-five, alignment checks, where the team stands in a meeting (the host alone can see the spread live).",
      { kind: "spectrum", fields: { title: "What to ask.", labels: "The words at its two ends." } }
    )
  ];
}
function q(a) {
  return k.find((t) => t.id === a);
}
function K(a = "all") {
  return k.filter((t) => a === "all" || t.group === a);
}
function Q(a, t, r = {}) {
  const s = q(a);
  if (!s) throw new Error("There is nothing called " + a + " in the library.");
  const i = (o) => {
    const n = typeof t == "string" ? t.replace(/\s+/g, " ").trim().slice(0, 100) : "";
    return (n ? o + ": " + n : o).slice(0, 120);
  };
  if (s.build.sample) {
    const o = r[s.build.sample];
    if (!o) throw new Error("Load slateboxjs/workshops/rules before adding a " + s.name.toLowerCase() + ".");
    const n = o();
    return { ...n, title: t ? i(s.name) : n.title };
  }
  if (R[a]) {
    const o = R[a]();
    return { ...o, title: t ? i(o.title) : o.title };
  }
  if (s.build.kind === "map") return { ...z(), title: i("Decision path") };
  const l = O[a];
  return {
    version: 1,
    title: i(l.title),
    lanes: l.lanes.map((o) => ({ ...o })),
    cards: [],
    ...l.weigh && { weigh: { ...l.weigh } },
    behaviour: { version: 1, rev: 0, rules: (l.rules ?? []).map((o, n) => ({ id: "rule-" + (n + 1), on: !0, severity: "refuse", set: P(), ...o })) }
  };
}
const A = (a) => a.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9/ ]+/g, " ").replace(/\s+/g, " ").trim();
function V(a) {
  if (typeof a != "string" || a.length > 300) return null;
  const t = a.trim().replace(/[.!]+$/, ""), r = /^(?:please\s+)?(?:add|start|set up|make|create|open)\s+(?:(?:a|an|the|some|our|my)\s+)?(?:new\s+)?/i.exec(t);
  if (!r) return null;
  const s = t.slice(r[0].length);
  for (const i of [...k].sort((l, o) => o.name.length - l.name.length)) {
    const l = [i.name, ...i.addSay.map((o) => o.replace(/^Add (?:an? )?/i, "").replace(/ (?:about|for) \{topic\}$/, ""))];
    for (const o of l) {
      const n = o.toLowerCase().replace(/\s*\/\s*/g, "\\s*/?\\s*").replace(/ /g, "\\s+"), d = new RegExp("^" + n + "(?:\\s+(?:board|component))?(?:\\s+(?:about|for|on)\\s+(.+))?$", "i").exec(s);
      if (d)
        return d[1] && /[:;,→]|->|\$|\d\s*(?:k|m|%)\b|\d{3,}/i.test(d[1]) ? null : d[1] ? { id: i.id, topic: d[1].trim() } : { id: i.id };
    }
  }
  return null;
}
function J(a) {
  const t = A(a);
  if (!t || t.length > 200) return null;
  if (/^(?:what|which)\s+(?:can|could)\s+(?:i|we|you)\s+(?:add|make|build|put)\b|^(?:show|list|browse)\s+(?:me\s+)?(?:the\s+)?(?:library|components|boards|everything)|^what\s+(?:is|s)\s+in\s+the\s+library/.test(t))
    return { all: !0, entries: k.map((o) => o.id) };
  const r = "(?:a |an |some |any )?(?:board|template|component|tool|way|something|anything|starter|preset)s? (?:to|for|that)\\b", s = new RegExp("^(?:(?:something|anything) (?:to|for)\\b|(?:a|an|any) " + r + "|(?:i|we) (?:want|need|would like|d like) " + r + "|(?:is there|do you have|have you got) " + r + "|help (?:me|us) (?:pick|choose|find) " + r + "|how (?:do|can|could|should) (?:i|we) (?:run|track|plan|weigh|prioriti[sz]e|sort|triage|budget|organi[sz]e|decide)\\b)").exec(t);
  if (!s || /\b(?:draw|diagram|chart|flowchart|sketch|mind map)\b/.test(t)) return null;
  const i = new Set(t.slice(s[0].length).split(" ").filter((o) => o.length > 2 && !["the", "and", "for", "our", "with"].includes(o))), l = k.map((o) => {
    const n = [o.name, o.line, ...o.synonyms].map(A).join(" ");
    let d = 0;
    for (const p of i) (n.includes(p) || n.includes(p.replace(/s$/, ""))) && (d += o.synonyms.some((y) => A(y).includes(p.replace(/s$/, ""))) ? 2 : 1);
    return { id: o.id, score: d };
  }).filter((o) => o.score > 0).sort((o, n) => n.score - o.score);
  return l.length ? { all: !1, entries: l.slice(0, 3).map((o) => o.id) } : null;
}
const M = 8;
function Z(a, t) {
  return q(a) ? t.many ? (t.boards ?? (t.hasBoard ? 1 : 0)) >= M ? { ok: !1, reason: `This slate holds ${M} boards, the most for now. Add it on a new slate?` } : { ok: !0 } : t.hasBoard ? { ok: !1, reason: "This slate already has a board, so this opens on a new slate." } : { ok: !0 } : { ok: !1, reason: "That is not in the library." };
}
export {
  k as catalog,
  V as catalogAddRequest,
  q as catalogEntry,
  Z as catalogFits,
  Y as catalogGroups,
  K as catalogList,
  J as catalogMatch,
  Q as catalogPreset,
  G as catalogVersion,
  M as maxBoardsPerSlate,
  H as withRevealNotes
};
