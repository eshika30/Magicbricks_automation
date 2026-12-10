const assert = require('assert');

class PropertyValuationAction {
    constructor(propertyValuationPage) {
        this.page = propertyValuationPage;
    }

    async openPropertyValuation() {
        await this.page.navigateTo('https://www.magicbricks.com/propworth/navi-mumbai');
        await this.page.page.waitForLoadState('load');
        await this.page.waitForVisible(this.page.projectInput, 15000);
        await this.page.waitForTimeout(1000);
    }

    async enterProjectName(projectName) {
        await this.page.waitForVisible(this.page.projectInput, 15000);
        await this.page.clickElement(this.page.projectInput);
        await this.page.fillInput(this.page.projectInput, projectName);

        const enteredValue = await this.page.projectInput.inputValue();
        console.log('Input count:', await this.page.getCount(this.page.projectInput));
        console.log('Entered Project:', enteredValue);
        console.log('Input visible:', await this.page.isVisible(this.page.projectInput));
        console.log('Current URL:', this.page.page.url());

        if (enteredValue.trim().toLowerCase() !== projectName.trim().toLowerCase()) {
            throw new Error(`Project name was not entered correctly: "${enteredValue}"`);
        }

        const allSuggestions = this.page.page.locator('div.auto-suggest__drop-down__item');
        const suggestionCount = await allSuggestions.count();
        console.log('Suggestion count:', suggestionCount);
        if (suggestionCount > 0) {
            console.log('Suggestion texts:', await allSuggestions.allTextContents());
        }

        const suggestion = this.page.getSuggestionByText(projectName);
        await this.page.waitForVisible(suggestion, 15000);
        const suggestionText = await this.page.getText(suggestion);
        console.log('Suggestion Found:', suggestionText);

        await this.page.clickElement(suggestion);
        console.log('Locality Selected:', suggestionText);

        if (await this.page.isVisible(this.page.initialGetEstimateButton)) {
            await this.page.clickElement(this.page.initialGetEstimateButton);
        }
        await this.page.waitForVisible(this.page.carpetAreaInput, 15000);
        console.log('Property Details Form: Visible');
    }

    async selectPropertyType(propertyType) {
        if (await this.page.isVisible(this.page.propertyTypeSelect)) {
            await this.page.selectOption(this.page.propertyTypeSelect, propertyType);
        } else {
            await this.page.clickElement(this.page.getOptionByText(propertyType));
        }
    }

    async selectBHK(bhk) {
        if (await this.page.isVisible(this.page.bhkSelect)) {
            await this.page.selectOption(this.page.bhkSelect, String(bhk));
        } else {
            await this.page.clickElement(this.page.getOptionByText(`${bhk} BHK`));
        }
    }

    async enterCarpetArea(carpetArea) {
        await this.page.fillInput(this.page.carpetAreaInput, String(carpetArea));
    }

    async selectAreaUnit(areaUnit) {
        if (await this.page.isVisible(this.page.areaUnitSelect)) {
            await this.page.selectOption(this.page.areaUnitSelect, areaUnit);
        }
    }

    async selectFloor(floor) {
        if (await this.page.isVisible(this.page.floorInput)) {
            const tag = await this.page.floorInput.evaluate((el) => el.tagName);
            if (tag === 'SELECT') {
                await this.page.selectOption(this.page.floorInput, String(floor));
            } else {
                await this.page.fillInput(this.page.floorInput, String(floor));
            }
        }
    }

    async enterTotalFloors(totalFloors) {
        if (await this.page.isVisible(this.page.totalFloorsInput)) {
            await this.page.fillInput(this.page.totalFloorsInput, String(totalFloors));
        }
    }

    async selectParking(parking) {
        if (await this.page.isVisible(this.page.parkingSelect)) {
            await this.page.selectOption(this.page.parkingSelect, parking);
        } else {
            await this.page.clickElement(this.page.getOptionByText(parking));
        }
    }

    async fillPropertyDetails(row) {
        await this.enterProjectName(row.ProjectName);
        await this.selectPropertyType(row.PropertyType);
        await this.selectBHK(row.BHK);
        await this.enterCarpetArea(row.CarpetArea);
        await this.selectAreaUnit(row.AreaUnit);
        await this.selectFloor(row.Floor);
        await this.enterTotalFloors(row.TotalFloors);
        await this.selectParking(row.Parking);
    }

    async clickGetEstimate() {
        await this.page.clickElement(this.page.getEstimateButton);
    }

    async verifyEstimatedValue() {
        await this.page.waitForVisible(this.page.estimatedWorthSection, 15000);
        assert.strictEqual(await this.page.isVisible(this.page.estimatedWorthSection), true);
    }

    async verifyNoDataMessage() {
        await this.page.waitForVisible(this.page.noDataMessage, 15000);
        const text = await this.page.getText(this.page.noDataMessage);
        assert.ok(/don't have data|no data/i.test(text));
    }

    async verifyMandatoryFieldValidation() {
        await this.page.waitForVisible(this.page.validationMessage, 15000);
        assert.strictEqual(await this.page.isVisible(this.page.validationMessage), true);
    }
}

module.exports = PropertyValuationAction;
