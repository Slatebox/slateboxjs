// The ten slates every part of src/design is tested on: that they hold what they say, and that the check finds just that.
import { describe, expect, it } from "vitest";
import { checkPage, DESIGN_FIELDS, fieldTakes, wordsKey } from "../../../src/design";
import { readSlate, toSlateDocument, applyPlanToJSON } from "../../../src/operations";
import { designFixtures, fixture, measure } from "../../fixtures/design/index.mjs";

const all = designFixtures();
const found = (slate: any, id: string, options: any = { measure }) => {
  const check = checkPage(slate, id, options);
  return { check, issues: check.issues.map(({ code, level, noteIds }) => [code, level, ...noteIds]).sort(), unchecked: check.unchecked.map(({ what, noteId }) => [what, noteId]).sort() };
};

describe("the design fixtures", () => {
  it("are ten, and between them hold every stored field with a value it can hold", () => {
    expect(new Set(all.map((each) => each.id)).size).toBe(10);
    const seen = new Set<string>();
    for (const { id, slate } of all) {
      for (const { options } of slate.nodes) {
        for (const key of DESIGN_FIELDS) {
          if (options[key] === undefined) continue;
          seen.add(key);
          expect(fieldTakes(key, options[key]), `${id} ${options.id} ${key}`).toBe(true);
        }
      }
    }
    expect([...seen].sort()).toEqual([...DESIGN_FIELDS].sort());
  });

  it("the key of laid-out words is the one in the file: another way to make it leaves every stored layout out of date", () => {
    const { options } = fixture("long-words").slate.nodes.find((n: any) => n.options.id === "laid");
    expect(wordsKey(options)).toBe(options.textSet.k);
  });

  it.each(all.map((each) => [each.id, each] as const))("%s: the check finds what is wrong, and nothing else", (_, { slate, pages }) => {
    const was = structuredClone(slate);
    expect(slate.nodes.filter((n: any) => n.options.page).map((n: any) => n.options.id).sort()).toEqual(Object.keys(pages).sort());
    for (const [id, facts] of Object.entries(pages)) {
      const { check, issues, unchecked } = found(slate, id);
      expect(issues).toEqual([...facts.issues].sort());
      expect(unchecked).toEqual([...facts.unchecked].sort());
      expect(check.ok).toBe(!facts.issues.some(([, level]) => level === "stop"));
      expect([check.size.width, check.size.height]).toEqual(facts.size);
      const { options } = slate.nodes.find((n: any) => n.options.id === id);
      expect([options.width, options.height]).toEqual(facts.size);
      for (const issue of check.issues) expect(issue.message).toMatch(/^[^.]+.*\.$/);
    }
    expect(slate).toEqual(was);
  });

  it.each(all.map((each) => [each.id, each.slate] as const))("%s: a read, sent back as a plan, changes nothing", (_, slate) => {
    // The saved form of it first: a field from a later version stays.
    expect(toSlateDocument(slate).nodes.map((n: any) => n.options.page)).toEqual(slate.nodes.map((n: any) => n.options.page));
    const fixed = structuredClone(slate);
    for (const { options } of fixed.nodes) {
      delete options.isLocked;
      delete options.page?.grain;
    }
    const operations: any[] = readSlate(fixed, { notes: { fields: ["page", "design"] } } as any).nodes.flatMap(({ id, page, design }: any) => (page || design ? [{ kind: "update_nodes", target: { ids: [id] }, changes: { ...(page && { page }), ...(design && { design }) } }] : []));
    expect(operations.length).toBeGreaterThan(0);
    // What is worn is given again too, so a color someone chose by hand is not part of this.
    for (const { changes } of operations) delete changes.design?.wears;
    const { slate: after } = applyPlanToJSON(fixed, { message: "Same.", operations }, {});
    expect(after.nodes.map((n: any) => n.options)).toEqual(applyPlanToJSON(fixed, { message: "Same.", operations: [{ kind: "update_nodes", target: { all: true }, changes: { locked: false } }] }, {}).slate.nodes.map((n: any) => { const { isLocked: _, ...rest } = n.options; return rest; }));
  });
});

describe("what the check cannot see it says", () => {
  it("with nothing to measure words, they are listed and never judged; the rest is still checked", () => {
    const { issues, unchecked } = found(fixture("story").slate, "p", {});
    expect(issues).toEqual([]);
    expect(unchecked).toEqual([["words", "date"], ["words", "link"], ["words", "title"]]);
    expect(found(fixture("poster").slate, "p", {}).issues).toHaveLength(3);
  });

  it("a stored layout that is still true is used without measuring; one from before an edit is not", () => {
    const { slate } = fixture("long-words");
    const laid = slate.nodes.find((n: any) => n.options.id === "laid").options;
    const words = () => found(slate, "p", {}).unchecked.some(([what, id]) => what === "words" && id === "laid");
    expect(words()).toBe(false);
    laid.text = "Kept lines, and more";
    expect(words()).toBe(true);
  });

  it("a picture whose size is not stored is listed", () => {
    const { slate } = fixture("poster");
    for (const { options } of slate.nodes) for (const key of ["imageOrigWidth", "photo"]) delete options[key];
    expect(found(slate, "p").unchecked).toContainEqual(["picture", "back"]);
  });

  it("a note that is no page is refused", () => {
    expect(() => checkPage(fixture("later").slate, "free")).toThrow(/free is not a page/);
  });
});
