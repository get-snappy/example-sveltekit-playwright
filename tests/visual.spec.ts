import { expect, test } from '@playwright/test';
import { snap } from '@get-snappy/playwright';

test('service health table across desktop and mobile viewports', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Service Health' })).toBeVisible();

  await snap(page, 'Service Health - Responsive', {
    full_page: true,
    dimensions: [
      { width: 1280, height: 720 },
      { width: 375, height: 812 },
    ],
  });
});

test('service health in dark mode with filtered state', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Environment').selectOption('all');
  await page.getByLabel('Filter services').fill('Staging');
  await expect(page.getByText('Staging Preview')).toBeVisible();

  await snap(page, 'Service Health - Filtered Dark', {
    full_page: true,
    dark_mode: true,
    dimensions: [{ width: 1280, height: 720 }],
  });
});
