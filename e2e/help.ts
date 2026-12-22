import { expect, type Page } from '@playwright/test'

/** The door opens on the sign-up page that hides a report; the rest of the help is behind its "account" link. */
export async function pastSignUp(page: Page) {
  await page.getByRole('button', { name: 'Već imaš nalog?' }).click()
  await expect(page.getByRole('heading', { name: 'Ovdje si na sigurnom.' })).toBeVisible()
}
