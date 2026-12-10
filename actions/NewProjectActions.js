const assert = require('assert');

class NewProjectActions {
    constructor(newProjectsPage) {
        this.page = newProjectsPage;
        this.initialProjectCount = null;
    }

    async openHomePage() {
        await this.page.navigateTo('https://www.magicbricks.com/');
    }

    async waitForPageReady() {
        await this.page.waitForHidden(this.page.pageLoader, 15000);
        await this.page.waitForTimeout(400);
    }

    async getProjectCountFromHeader() {
        const text = (await this.page.resultsHeader.innerText().catch(() => '')).trim();
        const match = text.match(/All\s+(\d+)\s*New Projects/i);
        return match ? parseInt(match[1], 10) : null;
    }

    async navigateToProjectDirectory() {
        await this.page.waitForVisible(this.page.newProjectsLink, 20000);
        await Promise.all([
            this.page.page.waitForURL(/new-projects/i, { waitUntil: 'commit', timeout: 45000 }),
            this.page.newProjectsLink.click()
        ]);
        await this.page.waitForVisible(this.page.cityDropdown, 30000);
        await this.waitForPageReady();
        this.initialProjectCount = await this.getProjectCountFromHeader();
    }

    async selectCity(city) {
        await this.page.waitForVisible(this.page.cityDropdown, 15000);
        await this.waitForPageReady();

        const currentCity = ((await this.page.cityDropdown.textContent()) || '').trim();
        if (currentCity === city) return;

        for (let i = 0; i < 4; i++) {
            if (i < 2) {
                await this.page.cityDropdown.click({ force: true });
            } else {
                await this.page.cityDropdown.dispatchEvent('click');
            }
            await this.page.waitForVisible(this.page.cityOverlay, 3000).catch(() => {});
            if (await this.page.isVisible(this.page.cityOverlay)) {
                await this.page.clickElement(this.page.getCityOptionLocator(city), 15000);
                await this.page.waitForHidden(this.page.cityOverlay, 10000);
                await this.waitForPageReady();
                this.initialProjectCount = await this.getProjectCountFromHeader();
                return;
            }
        }

        throw new Error(`City selector did not open and current city "${currentCity}" !== "${city}"`);
    }

    async verifySelectedCity(city) {
        await this.page.waitForVisible(this.page.cityDropdown, 15000);
        const selectedCity = ((await this.page.cityDropdown.textContent()) || '').trim();
        assert.strictEqual(selectedCity, city);

        const expectedSlug = `new-projects-${city.toLowerCase().replace(/\s+/g, '-')}`;
        assert.ok(this.page.page.url().toLowerCase().includes(expectedSlug));
    }

    async openProjectDetails() {
        await this.page.waitForVisible(this.page.firstProjectLink, 15000);
        const context = this.page.page.context();
        const newPagePromise = context.waitForEvent('page', { timeout: 10000 }).catch(() => null);
        await this.page.firstProjectLink.click();

        const newPage = await newPagePromise;
        const targetPage = newPage || this.page.page;
        await targetPage.waitForLoadState('domcontentloaded');
        await targetPage.waitForTimeout(1000);
        return targetPage;
    }
}

module.exports = NewProjectActions;
