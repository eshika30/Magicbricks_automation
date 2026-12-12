const BasePage = require('./BasePage');

class PropertyRequirementPage extends BasePage {
    constructor(page) {
        super(page);

        // Buy / Rent radio buttons
        this.buyRadio = page.locator('#listTypeB');
        this.rentRadio = page.locator('#listTypeR');

        // Custom dropdown triggers
        this.propertyTypeButton = page.locator('#textPropertySell');
        this.budgetButton = page.locator('#budgetBuyDDList');
        this.bedroomButton = page.locator('#textBedRoom');

        // City & Locality inputs
        this.cityInput = page.locator('#keyword');
        this.localityInput = page.locator('#keywordLoc');

        // Alert Frequency & Terms & Submit
        this.alertFrequencyRadio = page.locator('#alertFrequency_1203432');
        this.tncCheckbox = page.locator('#tnc');
        this.submitButton = page.locator('#postReqLoginSubmit');

        // Validation / Error elements
        this.errorMessages = page.locator('.errorMsg:visible, [class*="error"]:visible').first();
    }

    getDropdownOption(text) {
        return this.page.locator(`label:has-text("${text}"):visible, li:has-text("${text}"):visible`).first();
    }
}

module.exports = PropertyRequirementPage;
