import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('Пустая форма', async ({ page }) => {
  const main = new MainPage(page);
  const popup = new LoginPopupPage(page);
  await main.open();
  await main.openLogin();

  await popup.submit();

  await expect(popup.emailError).toHaveText('Email обязателен');
  await expect(popup.passwordError).toHaveText('Пароль обязателен');
});

test('Вход через API', async ({ authedPage }) => {
  const main = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const { email } = loadCredentials();

  await main.openProfile();

  await expect(profile.email).toBeVisible();
  await expect(profile.email).toHaveText(email);
});
