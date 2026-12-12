const assert = require('assert');

class PincodeFinderActions {
    constructor(pincodeFinderPage) {
        this.page = pincodeFinderPage;
    }

    async navigateToPincodeFinder() {
        await this.page.navigateTo('https://www.magicbricks.com/pin-code/');
        try {
            await this.page.waitForVisible(this.page.pageHeading, 15000);
        } catch (err) {
            console.log('Diagnostic URL:', this.page.page.url());
            console.log('Diagnostic Title:', await this.page.page.title());
            throw new Error(`Heading "Pincode/Post Office Locator" not visible: ${err.message}`);
        }
        await this.page.waitForVisible(this.page.stateDropdown, 15000);
    }

    async selectLocation(state, city, locality) {
        await this.page.selectOption(this.page.stateDropdown, state);
        await this.page.waitForVisible(this.page.cityDropdown, 15000);
        await this.page.selectOption(this.page.cityDropdown, city);
        await this.page.waitForVisible(this.page.localityDropdown, 15000);
        await this.page.selectOption(this.page.localityDropdown, locality);
    }

    async clickSearch() {
        await this.page.clickElement(this.page.searchButton, 15000);
    }

    async verifyPostOfficeDetails(expectedPincode, expectedPostOffice) {
        await this.page.waitForVisible(this.page.resultSection, 15000);
        const resultText = await this.page.getText(this.page.resultSection);
        console.log('Result Panel Text:', resultText);
        assert.ok(resultText.includes(expectedPincode), `Expected PIN Code ${expectedPincode} in result`);
        assert.ok(resultText.toLowerCase().includes(expectedPostOffice.toLowerCase()), `Expected Post Office ${expectedPostOffice} in result`);
    }

    async verifySearchNotPerformed(initialUrl, initialResultText) {
        assert.strictEqual(this.page.page.url(), initialUrl, 'URL should not change when dropdowns are empty');
        const currentResultText = (await this.page.resultSection.innerText().catch(() => '')).trim();
        assert.strictEqual(currentResultText, initialResultText, 'Result section should not update when dropdowns are empty');
    }

    async clickViewMoreAndVerify() {
        await this.page.clickElement(this.page.viewMoreLink, 15000);
        const resultText = await this.page.getText(this.page.resultSection);
        assert.ok(resultText.length > 0, 'Expected additional post office details after clicking View More');
    }
}

module.exports = PincodeFinderActions;
