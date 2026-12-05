import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AdminUsersPage } from '../pages/AdminUsersPage';

/**
 * Visual baselines are environment-specific. Generate them while logged in
 * with the same browser, viewport, fonts, and test data used in CI.
 */
test.describe('OrangeHRM visual regression', () => {
  test.beforeEach(async ({ page }) => {
    test.skip(
      !process.env.ORANGE_USERNAME || !process.env.ORANGE_PASSWORD,
      'Set ORANGE_USERNAME and ORANGE_PASSWORD in .env'
    );

    const login = new LoginPage(page);
    await login.goto();
    await login.login(process.env.ORANGE_USERNAME!, process.env.ORANGE_PASSWORD!);
    await login.expectDashboard();

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  test('VIS-01 - Dashboard visual baseline', async ({ page }) => {
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('.oxd-layout')).toBeVisible();

    await expect(page).toHaveScreenshot('dashboard.png', {
      fullPage: true,
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.02
    });
  });

  test('VIS-02 - Admin System Users visual baseline', async ({ page }) => {
    const admin = new AdminUsersPage(page);
    await admin.openAdmin();
    await admin.expectUserList();

    await expect(page).toHaveScreenshot('admin-system-users.png', {
      fullPage: true,
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.02
    });
  });

  test('VIS-03 - Admin Add User visual baseline', async ({ page }) => {
    const admin = new AdminUsersPage(page);
    await admin.openAdmin();
    await admin.openAddUser();

    await expect(page.getByRole('heading', { name: 'Add User', exact: true })).toBeVisible();
    await expect(page).toHaveScreenshot('admin-add-user.png', {
      fullPage: true,
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.02
    });
  });
});