import type { Locator, Page } from '@playwright/test'

// The Ask Slatebox message box, for every app e2e spec: one place to find it. Its accessible name is exactly
// "Message Slatebox" (an aria-label on the input, whatever the placeholder says). While the @ agent picker is on, the
// input is a combobox (ARIA 1.2 pattern for a text box with a list of suggestions); otherwise a textbox. Both are the
// same box, so both are matched, by the exact name.
export const ASK_BOX_NAME = 'Message Slatebox'

/** The message box inside scope (a page, or a locator such as the conversation panel). */
export const askBox = (scope: Page | Locator): Locator =>
  scope.getByRole('textbox', { name: ASK_BOX_NAME, exact: true }).or(scope.getByRole('combobox', { name: ASK_BOX_NAME, exact: true }))
