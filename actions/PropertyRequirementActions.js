const assert = require('assert');

class PropertyRequirementActions {
    constructor(propertyRequirementPage) {
        this.page = propertyRequirementPage;
    }

    async openPropertyRequirementPage() {
        await this.page.navigateTo(
            'https://www.magicbricks.com/property-requirement-to-buy-rent/residential-commercial'
        );
        await this.page.waitForVisible(this.page.submitButton, 15000);
    }

    async selectBuy() {
        if (!(await this.page.buyRadio.isChecked())) {
            await this.page.buyRadio.check({ force: true });
        }
        assert.strictEqual(await this.page.buyRadio.isChecked(), true);
    }

    async selectRent() {
        if (!(await this.page.rentRadio.isChecked())) {
            await this.page.rentRadio.check({ force: true });
        }
        assert.strictEqual(await this.page.rentRadio.isChecked(), true);
    }

    async selectPropertyDetails(propertyType, budget, bedroom) {
        await this.page.clickElement(this.page.propertyTypeButton);
        await this.page.clickElement(this.page.getDropdownOption(propertyType));

        if (await this.page.isVisible(this.page.budgetButton)) {
            await this.page.clickElement(this.page.budgetButton);
            await this.page.clickElement(this.page.getDropdownOption(budget));
        }

        await this.page.waitForVisible(this.page.bedroomButton);
        await this.page.bedroomButton.click({ force: true });
        await this.page.clickElement(this.page.getDropdownOption(bedroom));
    }

    async enterCityAndLocality(city, locality) {
        await this.page.fillInput(this.page.cityInput, city);
        await this.page.fillInput(this.page.localityInput, locality);
    }

    async acceptTermsAndConditions() {
        if (!(await this.page.tncCheckbox.isChecked())) {
            await this.page.tncCheckbox.check({ force: true });
        }
        assert.strictEqual(await this.page.tncCheckbox.isChecked(), true);
    }

    async verifyFormReadyToSubmit() {
        assert.strictEqual(await this.page.isVisible(this.page.submitButton), true);
        assert.strictEqual(await this.page.submitButton.isEnabled(), true);
        assert.strictEqual(await this.page.tncCheckbox.isChecked(), true);
    }

    async clickSubmitWithoutDetails() {
        this.urlBeforeSubmit = this.page.page.url();
        await this.page.clickElement(this.page.submitButton);
    }

    async verifyRequirementNotSubmitted() {
        assert.strictEqual(this.page.page.url(), this.urlBeforeSubmit);
        assert.strictEqual(await this.page.isVisible(this.page.submitButton), true);
    }

    async enterInvalidContactDetails() {
        await this.page.clickElement(this.page.submitButton);
    }

    async verifyValidationMessages() {
        assert.strictEqual(
            this.page.page.url(),
            'https://www.magicbricks.com/property-requirement-to-buy-rent/residential-commercial'
        );
        assert.strictEqual(await this.page.isVisible(this.page.submitButton), true);
    }

    async selectAlertFrequency() {
        await this.page.alertFrequencyRadio.check({ force: true });
    }

    async verifyAlertFrequencySelected() {
        assert.strictEqual(await this.page.alertFrequencyRadio.isChecked(), true);
    }
}

module.exports = PropertyRequirementActions;
