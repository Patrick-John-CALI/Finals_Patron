import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AdminUsersPage } from '../pages/AdminUsersPage';

async function signInAndOpenUsers(page: import('@playwright/test').Page) {
  test.skip(
    !process.env.ORANGE_USERNAME || !process.env.ORANGE_PASSWORD,
    'Set ORANGE_USERNAME and ORANGE_PASSWORD in .env'
  );

  const login = new LoginPage(page);
  const admin = new AdminUsersPage(page);

  await login.goto();
  await login.login(process.env.ORANGE_USERNAME!, process.env.ORANGE_PASSWORD!);
  await login.expectDashboard();
  await admin.openAdmin();
  await admin.expectUserList();

  return admin;
}

test.describe('OrangeHRM network failure handling', () => {
  test('NET-01 - Admin users API returns HTTP 500', async ({ page }) => {
    const admin = await signInAndOpenUsers(page);
    const pageErrors: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    // Install the mock after the initial System Users page has loaded.
    await page.route('**/api/v2/admin/users**', async route => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Simulated Internal Server Error' })
      });
    });

    const username = page.locator('.oxd-input-group')
      .filter({ has: page.getByText('Username', { exact: true }) })
      .locator('input');
    await username.fill('qa-network-failure-check');

    const responsePromise = page.waitForResponse(response =>
      response.url().includes('/api/v2/admin/users') &&
      response.request().method() === 'GET'
    );
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    const response = await responsePromise;

    expect(response.status()).toBe(500);

    // Graceful-degradation checks: the page remains rendered and navigable.
    await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible();
    await expect(page.locator('.oxd-table')).toBeVisible();
    await expect(page.locator('.oxd-loading-spinner')).toBeHidden({ timeout: 10000 });
    expect(pageErrors, 'The simulated API failure should not crash the page').toEqual([]);

    await page.unroute('**/api/v2/admin/users**');
  });

  test('NET-02 - Admin users API responds after a 3-second delay', async ({ page }) => {
    await signInAndOpenUsers(page);

    let intercepted = false;
    await page.route('**/api/v2/admin/users**', async route => {
      intercepted = true;
      await new Promise(resolve => setTimeout(resolve, 3000));
      await route.continue();
    });

    const username = page.locator('.oxd-input-group')
      .filter({ has: page.getByText('Username', { exact: true }) })
      .locator('input');
    await username.fill('a');

    const startedAt = Date.now();
    const responsePromise = page.waitForResponse(response =>
      response.url().includes('/api/v2/admin/users') &&
      response.request().method() === 'GET'
    );
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    const response = await responsePromise;
    const elapsedMs = Date.now() - startedAt;

    expect(intercepted).toBeTruthy();
    expect(elapsedMs).toBeGreaterThanOrEqual(2800);
    expect(response.status()).toBeLessThan(500);
    await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible();
    await expect(page.locator('.oxd-table-body')).toBeVisible();
    await expect(page.locator('.oxd-loading-spinner')).toBeHidden({ timeout: 10000 });

    await page.unroute('**/api/v2/admin/users**');
  });
});
