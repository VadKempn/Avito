import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {
  constructor(page) {
    super(page);
    this.root = page.locator('[data-marker="login-modal-content"]');
    this.submitButton = this.root.locator('[data-marker="login-submit-button"]');
    this.emailError = this.root.locator('[data-marker="email-error"]');
    this.passwordError = this.root.locator('[data-marker="password-error"]');
  }

  async submit() {
    await this.submitButton.click();
  }
}
