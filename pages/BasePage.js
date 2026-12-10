class BasePage {
    constructor(page) {
        this.page = page;
    }

    /**
     * Update the active Playwright page reference (e.g. when a new tab opens).
     */
    setPage(page) {
        this.page = page;
    }

    /**
     * Navigate to a URL with sensible defaults.
     */
    async navigateTo(url, options = {}) {
        await this.page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
            ...options
        });
    }

    /**
     * Wait for a locator to become visible.
     */
    async waitForVisible(locator, timeout = 15000) {
        await locator.waitFor({ state: 'visible', timeout });
    }

    /**
     * Wait for a locator to become hidden.
     */
    async waitForHidden(locator, timeout = 15000) {
        await locator.waitFor({ state: 'hidden', timeout }).catch(() => {});
    }

    /**
     * Check whether a locator is currently visible.
     */
    async isVisible(locator) {
        return await locator.isVisible().catch(() => false);
    }

    /**
     * Scroll locator into view if needed.
     */
    async scrollIntoView(locator) {
        await locator.scrollIntoViewIfNeeded();
    }

    /**
     * Wait for visibility and click an element.
     */
    async clickElement(locator, timeout = 15000) {
        await this.waitForVisible(locator, timeout);
        await locator.click();
    }

    /**
     * Wait for visibility and fill an input field.
     */
    async fillInput(locator, value, timeout = 15000) {
        await this.waitForVisible(locator, timeout);
        await locator.fill(value);
    }

    /**
     * Wait for visibility and select an option from a <select> element.
     */
    async selectOption(locator, value, timeout = 15000) {
        await this.waitForVisible(locator, timeout);
        await locator.selectOption(value);
    }

    /**
     * Get trimmed inner text of a locator.
     */
    async getText(locator) {
        return (await locator.innerText()).trim();
    }

    /**
     * Get element count for a locator.
     */
    async getCount(locator) {
        return await locator.count();
    }

    /**
     * Pause execution for a short duration.
     */
    async waitForTimeout(ms) {
        await this.page.waitForTimeout(ms);
    }
}

module.exports = BasePage;
