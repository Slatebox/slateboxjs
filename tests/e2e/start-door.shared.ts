import { expect, type Page } from "@playwright/test";

// Which start page an app has depends on its server: with the design studio on, /new asks "What should we make?" every
// time (New among slates too), and an empty slate has Ask Slatebox asking the same beside an "Add a note" button; with it
// off, /new asks a newcomer "What should your first slate do?", New makes a slate at once, and an empty slate has a card
// in its middle. A spec reads the server's own switch and holds the app to that one of the two, never to either.

/** Whether the server this page came from has its design studio on: the switch it sends with every page. */
export async function studioOn(page: Page) {
  await page.waitForFunction(() => Boolean((window as any).Meteor?.settings?.public));
  return page.evaluate(() => (window as any).Meteor.settings.public.design?.on === true);
}

const QUESTION = { make: "What should we make?", first: "What should your first slate do?" };

/** On the start page (/new): its question, and no word of the other one's; then the empty slate, one click away. */
export async function chooseEmptySlate(page: Page, studio: boolean) {
  await expect(page).toHaveURL(/\/new$/);
  await expect(page.getByRole("heading", { level: 1, name: studio ? QUESTION.make : QUESTION.first, exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: studio ? QUESTION.first : QUESTION.make })).toHaveCount(0);
  await page.getByRole("button", { name: studio ? "Empty slate" : "Start with an empty slate", exact: true }).click();
}

/** A new slate that holds nothing, with what this server's empty slate offers and nothing of the other's. */
export async function expectEmptySlate(page: Page, studio: boolean) {
  const card = page.getByRole("region", { name: "Your slate is ready" });
  const asks = page.getByRole("complementary", { name: "Ask Slatebox" }).getByRole("region", { name: QUESTION.make });
  const welcome = page.locator("[data-slate-welcome]");
  if (studio) {
    await expect(asks).toBeVisible();
    await expect(welcome.getByRole("button", { name: "Add a note", exact: true })).toBeVisible();
    await expect(card).toHaveCount(0);
  } else {
    await expect(card).toBeVisible();
    await expect(card.getByRole("button", { name: "Add a note", exact: true })).toBeVisible();
    await expect(asks).toHaveCount(0);
  }
  await expect(page.locator("#slateCanvas [data-node-id]")).toHaveCount(0);
}

/** The first note of an empty slate, as a person makes it there: the slate has that one note, and what it offered while it was empty goes. */
export async function addFirstNote(page: Page) {
  const welcome = page.locator("[data-slate-welcome]");
  await welcome.getByRole("button", { name: "Add a note", exact: true }).click();
  await expect(page.locator("#slateCanvas [data-node-id]")).toHaveCount(1);
  await expect(welcome).toHaveCount(0);
}
