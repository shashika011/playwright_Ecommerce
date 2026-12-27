exports.LoginPage= class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.username = page.locator('#loginusername');
        this.password = page.locator('#loginpassword');
        this.loginButton = page
            .locator('#logInModal')
            .getByRole('button', { name: 'Log in' });
        this.closeButton = page
            .locator('#logInModal button.close');
        this.loginModal = page.locator('#logInModal');
    }

    async gotoLoginPage() {
        await this.page.goto('https://www.demoblaze.com/');
    }

    async openLoginModal() {
        await this.loginLink.click();
        await this.loginModal.waitFor({ state: 'visible' });
    }

    async login(username, password) {
        await this.openLoginModal();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async validUserLogin(username, password) {
        await this.login(username, password);
    }

    async closeLoginModal() {
        await this.closeButton.click();
        await this.loginModal.waitFor({ state: 'hidden' });
    }
}

