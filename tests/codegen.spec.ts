import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.letskodeit.com/practice');
  await page.locator('#radio-btn-example').getByText('BMW').click();
  await page.locator('#radio-btn-example').getByText('Benz').click();
  await page.getByText('Select Class Example').click();
  await page.getByRole('button', { name: 'Disable' }).click();
  await page.getByText('Select Class Example').click();
  await expect(page.locator('#radio-btn-example')).toContainText('Radio Button Example');
  await expect(page.locator('#carselect')).toBeVisible();
  await expect(page.locator('#carselect')).toHaveValue('bmw');
  await expect(page.getByRole('button', { name: 'Enable' })).toBeVisible();
  await expect(page.locator('#radio-btn-example')).toMatchAriaSnapshot(`- text: Radio Button Example`);
});