// A graded chip is drawn with its result mark (markQuizResults: a ring and "✓ " or "✗ " before its words), and a
// learner may move it again at once (Slatebox Learn, 2026-12-05: a wrong answer is answered again by a move). What a
// screen reader hears of that move names the card by its own words: "My guess moved to Not by itself", never
// "✗ My guess moved to …" (the mark was the last answer's, and it is stale the moment the chip moves).
import { describe, expect, it } from "vitest"
import { attachWorkshop, markQuizResults, unmarkedLabel, validateWorkshop, type Workshop } from "../../src/workshops/model"

const board = (): Workshop => validateWorkshop({
  version: 1, title: "Is a 2 a.m. sign-in an incident?",
  lanes: [{ id: "tray", label: "Answers" }, { id: "c1", label: "Yes, always" }, { id: "c2", label: "Not by itself" }],
  cards: [{ id: "guess", label: "My guess", laneId: "c1" }, { id: "plain", label: "✓ Done", laneId: "tray" }],
  quiz: { mode: "graded", tray: "tray", questions: [{ qid: "q1", prompt: "Is a 2 a.m. sign-in an incident?", lanes: ["c1", "c2"], cards: ["guess"] }] },
})
const graded = (right: boolean) => ({ score: right ? 1 : 0, max: 1, perQuestion: [{ qid: "q1", type: "single", correct: right, points: right ? 1 : 0, max: 1, sentence: "", marks: { guess: right } }] }) as any

function recordingSlate() {
  const notes = new Map<string, any>()
  const said: string[] = []
  const slate = {
    policy: null as any,
    canvas: { node: document.createElementNS("http://www.w3.org/2000/svg", "svg") },
    announce: (text: string) => { said.push(text) },
    nodes: {
      add(options: any) {
        const node = { id: options.id, options: { ...options }, position(x: number, y: number) { node.options.x = x; node.options.y = y },
          setText(text: string) { node.options.text = text },
          setShape() {}, svgGroup: { node: document.createElementNS("http://www.w3.org/2000/svg", "g"), front() {} } }
        notes.set(options.id, node)
        return node
      },
      one: (id: string) => notes.get(id),
      remove: (id: string) => notes.delete(id),
      get allNodes() { return [] },
    },
    // the column under a point, as the slate finds it among the notes it is given
    hitTestNodes(point: { x: number; y: number }, among: any[], { padding = 0 } = {}) {
      return among.find(node => node && point.x >= node.options.x - padding && point.x <= node.options.x + node.options.width + padding
        && point.y >= node.options.y - padding && point.y <= node.options.y + node.options.height + padding) ?? null
    },
    setDragPolicy(policy: any) { slate.policy = policy; return () => undefined },
    withPolicyAuthority: (fn: () => void) => fn(),
  }
  return { slate, notes, said }
}

describe("a graded chip is said by its own name", () => {
  it("unmarkedLabel: the result mark comes off; words that only begin with the icon stay", () => {
    for (const right of [true, false]) {
      const marked = markQuizResults(board(), graded(right))
      const guess = marked.cards.find(card => card.id === "guess")!
      expect(guess.label).toBe((right ? "✓" : "✗") + " My guess")
      expect(unmarkedLabel(guess)).toBe("My guess")
    }
    expect(unmarkedLabel(board().cards.find(card => card.id === "plain")!)).toBe("✓ Done")
    expect(unmarkedLabel({ label: "✗ My guess", look: { borderColor: "#c62828", borderWidth: 1 } })).toBe("✗ My guess")
  })

  it("dragged on after a wrong grade: \"My guess moved to Not by itself\", no cross", async () => {
    const marked = markQuizResults(board(), graded(false))
    const { slate, notes, said } = recordingSlate()
    const attached = attachWorkshop(slate, marked, { origin: { x: 0, y: 0 }, layout: {}, onChange: () => {} })
    await attached.whenDrawn()
    const center = (name: string) => { const o = notes.get(name).options; return { x: o.x + o.width / 2, y: o.y + o.height / 2 } }
    const node = notes.get("card-guess"), from = center("card-guess"), to = center("column-c2")
    expect(slate.policy.onStart(node, from, {})).toBe(true)
    slate.policy.onMove(node, { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 }, {})
    slate.policy.onMove(node, to, {})
    slate.policy.onEnd(node, to, {})
    const moved = said.find(text => text.includes("moved to"))
    expect(moved).toMatch(/^My guess moved to Not by itself\./)
    expect(said.join(" ")).not.toContain("✗")
    attached.destroy()
  })
})
