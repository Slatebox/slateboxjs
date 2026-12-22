import { expect, test } from "@playwright/test";

// Every way CSS writes an rgb color loads and draws, whichever part of a note or line has it.
const FIELDS = ["backgroundColor", "borderColor", "foregroundColor", "lineColor"];
const COLORS = ["#ff0000", "rgb(10,20,30)", "rgb(10, 20, 30)", "rgb(10 20 30)", "rgb(10%,20%,30%)", "rgb(1.5,2,3)", "rgb(1,2,3,0.5)", "rgba(1,2,3,0.5)"];

for (const field of FIELDS)
  for (const color of COLORS)
    test(`a slate with ${field} ${color} loads with all its notes`, async ({ page }) => {
      await page.goto("/test.html");
      await page.waitForFunction(() => (window as any).Slatebox?.slate);
      const seen = await page.evaluate(async ({ field, color }) => {
        document.getElementById("slateCanvas")?.remove();
        const host = document.createElement("div");
        host.id = "slateCanvas";
        host.style.cssText = "width:900px;height:600px";
        document.body.appendChild(host);
        const line = { id: "l", parentId: "b", childId: "c", lineColor: field === "lineColor" ? color : "#333333", lineWidth: 2 };
        const note = (id: string, xPos: number, more = {}) => ({
          options: { id, text: id, xPos, yPos: 100, width: 100, height: 60, backgroundColor: "#ffffff", ...more },
          relationships: { associations: id === "b" ? [line] : [] },
        });
        const nodes = [note("a", 50), note("b", 250, field === "lineColor" ? {} : { [field]: color }), note("c", 450)];
        const slate = await new (window as any).Slatebox.slate({ container: "slateCanvas", id: "colors" }, {}).init();
        let error = "";
        try {
          await Promise.race([
            slate.loadJSON(JSON.stringify({ options: { name: "x" }, nodes })),
            new Promise((_, no) => setTimeout(() => no(new Error("the load did not end in 3 s")), 3000)),
          ]);
        } catch (e) {
          error = String(e);
        }
        const words = [...host.querySelectorAll("text, foreignObject")].map((e) => (e.textContent || "").trim());
        return { error, notes: ["a", "b", "c"].filter((id) => words.includes(id)) };
      }, { field, color });
      expect(seen).toEqual({ error: "", notes: ["a", "b", "c"] });
    });
