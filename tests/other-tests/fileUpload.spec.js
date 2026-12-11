//This file is not related to Saucedemo.com, this is only for testing file uploads
import { test, expect } from "@playwright/test";

test('test uploading a file', async ({ page }) => {
  await page.goto('https://demoqa.com/upload-download');

  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('./Test Document.docx');

  await expect(page.getByText('C:\\fakepath\\Test Document.docx')).toBeVisible();

});