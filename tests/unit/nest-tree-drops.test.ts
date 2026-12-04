// A tree on a course (r2 TEST walk h): a card lands on any node that may hold it, not only when let go exactly on that
// node. Let go near a node (below it where its children go, or beside it) it goes under the nearest node that may hold
// it; let go far from every node it stays and the empty-drop rule says why (owner, 2026-12-04: never a silent snap
// back); let go on a node it may not go under, the rule says why.
// The board is the security course's compiled tree check (learn mode, as the course draws it).
import { describe, expect, it } from 'vitest'
import { validateWorkshop, type Workshop } from '../../src/workshops/model'
import '../../src/workshops/behaviour'
import { nestKit, nestLayout } from '../../src/boards/nest'

const board = (): Workshop => validateWorkshop(BOARD as unknown as Workshop)
const layout = { lesson: true }
const part = (b: Workshop, name: string) => nestLayout(b, layout).parts.find(item => item.name === name)!
const middle = (p: { x: number; y: number; width: number; height: number }) => ({ x: p.x + p.width / 2, y: p.y + p.height / 2 })
const parentOf = (b: Workshop, id: string) => b.cards.find(card => card.id === id)!.parentId ?? null
const laneOf = (b: Workshop, id: string) => b.cards.find(card => card.id === id)!.laneId
/** Let `cardId` go at `point`, as native.ts decides it: the kit's refusal first, then its chooser. */
function drop(b: Workshop, cardId: string, point: { x: number; y: number }) {
  const card = part(b, 'card-' + cardId)
  const grab = { x: card.width / 2, y: card.height / 2 }
  const refused = nestKit.refusalAt(b, cardId, grab, point, layout)
  if (refused && !refused.lands) return { refused: refused.reason }
  return { next: nestKit.chooser(b, cardId, grab, layout)!(point) }
}

describe('a tree on a course takes a drop on any node that may hold it', () => {
  it('let go on the node itself, the card goes under it (as before)', () => {
    const b = board()
    const out = drop(b, 'card-a-fake-email-from-your-bank', middle(part(b, 'card-node-phishing')))
    expect(out.refused).toBeUndefined()
    expect(parentOf(out.next!, 'card-a-fake-email-from-your-bank')).toBe('node-phishing')
  })

  it('let go just below a node, where its children go, the card goes under that node', () => {
    const b = board()
    const phishing = part(b, 'card-node-phishing')
    const out = drop(b, 'node-vishing-by-voice', { x: phishing.x + phishing.width / 2, y: phishing.y + phishing.height + 30 })
    expect(out.refused).toBeUndefined()
    expect(laneOf(out.next!, 'node-vishing-by-voice')).toBe('tree')
    expect(parentOf(out.next!, 'node-vishing-by-voice')).toBe('node-phishing')
  })

  it('let go in the gap under a node that has a child below, the card goes under that node, not the child', () => {
    let b = board()
    const phishing = part(b, 'card-node-phishing')
    b = drop(b, 'node-vishing-by-voice', middle(phishing)).next!
    const above = part(b, 'card-node-phishing'), below = part(b, 'card-node-vishing-by-voice')
    const top = above.y + above.height
    // nearer the child's top than the node's bottom: still the node it was let go under
    const out = drop(b, 'card-a-fake-email-from-your-bank', { x: above.x + above.width / 2, y: top + (below.y - top) * 0.75 })
    expect(below.y).toBeGreaterThan(top)
    expect(out.refused).toBeUndefined()
    expect(parentOf(out.next!, 'card-a-fake-email-from-your-bank')).toBe('node-phishing')
  })

  it('from the tray, let go beside a node, the card goes under the nearest node that may hold it', () => {
    const b = board()
    const inPerson = part(b, 'card-node-in-person')
    const out = drop(b, 'card-a-visitor-posing-as-a-repair-person', { x: inPerson.x + inPerson.width + 40, y: inPerson.y + inPerson.height / 2 })
    expect(out.refused).toBeUndefined()
    expect(laneOf(out.next!, 'card-a-visitor-posing-as-a-repair-person')).toBe('tree')
    expect(parentOf(out.next!, 'card-a-visitor-posing-as-a-repair-person')).toBe('node-in-person')
  })

  it('let go far from every node, it stays and the empty-drop rule says why', () => {
    const b = board()
    const lane = part(b, 'column-tree')
    const out = drop(b, 'card-a-visitor-posing-as-a-repair-person', { x: lane.x + lane.width - 12, y: lane.y + lane.height - 12 })
    expect(out.refused).toMatch(/empty space/)
  })

  it('let go on a node it may not go under, it stays and the rule says why', () => {
    let b = board()
    b = drop(b, 'card-a-fake-email-from-your-bank', middle(part(b, 'card-node-phishing'))).next!
    // A kind (vishing) may go under the root or a group, never under an item.
    const out = drop(b, 'node-vishing-by-voice', middle(part(b, 'card-card-a-fake-email-from-your-bank')))
    expect(out.refused).toMatch(/kind|under/i)
  })
})

const BOARD = {"version": 1, "kind": "nest", "title": "Drag each card under the kind it belongs to", "nest": {"layout": "tree"}, "lanes": [{"id": "tree", "label": "Check: social engineering"}, {"id": "tray", "label": "To place"}], "cards": [{"id": "node-social-engineering", "label": "Social engineering", "laneId": "tree", "role": "root", "order": "a"}, {"id": "node-phishing", "label": "Phishing", "laneId": "tree", "role": "group", "parentId": "node-social-engineering", "order": "V"}, {"id": "node-in-person", "label": "In person", "laneId": "tree", "role": "group", "parentId": "node-social-engineering", "order": "l"}, {"id": "node-vishing-by-voice", "label": "Vishing (by voice)", "laneId": "tray", "role": "kind", "order": "V"}, {"id": "card-a-fake-email-from-your-bank", "label": "A fake email from your bank", "laneId": "tray", "role": "item", "order": "l"}, {"id": "card-a-phone-call-asking-for-your-passwo", "label": "A phone call asking for your password", "laneId": "tray", "role": "item", "order": "t"}, {"id": "card-a-direct-message-on-social-media", "label": "A direct message on social media", "laneId": "tray", "role": "item", "order": "x"}, {"id": "card-a-text-message-with-a-link", "label": "A text message with a link", "laneId": "tray", "role": "item", "order": "z"}, {"id": "card-a-visitor-posing-as-a-repair-person", "label": "A visitor posing as a repair person", "laneId": "tray", "role": "item", "order": "zV"}], "quiz": {"mode": "graded", "tray": "tray", "questions": [{"qid": "tree", "prompt": "Drag each card under the kind it belongs to", "lanes": ["tree"], "cards": ["node-vishing-by-voice", "card-a-fake-email-from-your-bank", "card-a-phone-call-asking-for-your-passwo", "card-a-direct-message-on-social-media", "card-a-text-message-with-a-link", "card-a-visitor-posing-as-a-repair-person"]}]}, "behaviour": {"version": 1, "rev": 0, "rules": [{"id": "rule-1", "on": true, "severity": "refuse", "set": {"by": "Slatebox course compiler", "at": "2026-12-03T00:00:00.000Z", "via": "preset"}, "kind": "nests", "role": "group", "under": ["root"]}, {"id": "rule-2", "on": true, "severity": "refuse", "set": {"by": "Slatebox course compiler", "at": "2026-12-03T00:00:00.000Z", "via": "preset"}, "kind": "nests", "role": "kind", "under": ["root", "group"]}, {"id": "rule-3", "on": true, "severity": "refuse", "set": {"by": "Slatebox course compiler", "at": "2026-12-03T00:00:00.000Z", "via": "preset"}, "kind": "nests", "role": "item", "under": ["root", "group", "kind"]}, {"id": "rule-4", "on": true, "severity": "refuse", "set": {"by": "Slatebox course compiler", "at": "2026-12-03T00:00:00.000Z", "via": "preset"}, "kind": "depth", "max": 4}, {"id": "rule-5", "on": true, "severity": "refuse", "set": {"by": "Slatebox course compiler", "at": "2026-12-03T00:00:00.000Z", "via": "preset"}, "kind": "emptyDrop", "drop": "unsorted"}, {"id": "rule-6", "on": true, "severity": "warn", "set": {"by": "Slatebox course compiler", "at": "2026-12-03T00:00:00.000Z", "via": "preset"}, "kind": "answer", "questions": [{"qid": "tree", "type": "tree", "keyRef": "tree"}]}]}}
