const assert = require('assert');

class PropertyValuationAction {
    constructor(propertyValuationPage) {
        this.page = propertyValuationPage;
    }

    async openPropertyValuation() {
        await this.page.navigateTo('https://www.magicbricks.com/propworth/navi-mumbai');
        await this.page.page.waitForLoadState('load');
        await this.page.waitForVisible(this.page.projectInput, 15000);
        await this.page.waitForTimeout(2000);
    }

    async enterProjectName(projectName) {
        await this.page.waitForVisible(this.page.projectInput, 15000);
        const suggestion = this.page.getSuggestionByText(projectName);

        for (let attempt = 0; attempt < 3; attempt++) {
            await this.page.clickElement(this.page.projectInput);
            await this.page.projectInput.fill('');
            await this.page.projectInput.pressSequentially(projectName, { delay: 80 });

            const enteredValue = await this.page.projectInput.inputValue();
            if (enteredValue.trim().toLowerCase() === projectName.trim().toLowerCase()) {
                const appeared = await this.page.waitForVisible(suggestion, 8000).then(() => true).catch(() => false);
                if (appeared) break;
            }
            await this.page.waitForTimeout(800);
        }

        await this.page.waitForVisible(suggestion, 15000);
        await this.page.clickElement(suggestion);

        if (await this.page.isVisible(this.page.initialGetEstimateButton)) {
            await this.page.clickElement(this.page.initialGetEstimateButton);
        }
        await this.page.waitForVisible(this.page.carpetAreaInput, 15000);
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

    async enterCarpetArea(areaValue) {
        await this.page.fillInput(this.page.carpetAreaInput, String(areaValue));
    }

    async selectAreaUnit(areaUnit) {
        if (await this.page.isVisible(this.page.areaUnitSelect)) {
            await this.page.selectOption(this.page.areaUnitSelect, { label: areaUnit });
        }
    }

    async selectFloor(floor) {
        if (floor !== undefined && floor !== '' && await this.page.isVisible(this.page.floorInput)) {
            const tag = await this.page.floorInput.evaluate((el) => el.tagName);
            if (tag === 'SELECT') {
                await this.page.selectOption(this.page.floorInput, String(floor));
            } else {
                await this.page.fillInput(this.page.floorInput, String(floor));
            }
        }
    }

    async enterTotalFloors(totalFloors) {
        if (totalFloors !== undefined && totalFloors !== '' && await this.page.isVisible(this.page.totalFloorsInput)) {
            await this.page.fillInput(this.page.totalFloorsInput, String(totalFloors));
        }
    }

    async selectParking(parking) {
        if (!parking) return;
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
        await this.enterCarpetArea(row.SuperBuiltUpArea || row.CarpetArea);
        await this.selectAreaUnit(row.AreaUnit);
        await this.selectFloor(row.Floor);
        await this.enterTotalFloors(row.TotalFloors);
        await this.selectParking(row.Parking);
    }

    async clickGetEstimate() {
        await this.page.clickElement(this.page.getEstimateButton);
    }

    async waitForEstimatedValueOrLogin() {
        const loginLocator = this.page.page
            .locator('input[type="tel"], input[name*="mobile" i], [class*="login"], [id*="login"]')
            .first();

        const winner = await Promise.race([
            this.page.waitForVisible(this.page.estimatedWorthSection, 15000).then(() => 'Estimate'),
            this.page.waitForVisible(loginLocator, 15000).then(() => 'Login'),
            this.page.page.waitForURL(/login|signin|auth/i, { timeout: 15000 }).then(() => 'Login')
        ]);

        return winner;
    }

    async submitDataSets(dataRows) {
        assert.ok(
            Array.isArray(dataRows) && dataRows.length > 0,
            'At least one Excel data row is required'
        );

        const requiredFields = [
            'ProjectName',
            'PropertyType',
            'BHK',
            'SuperBuiltUpArea',
            'AreaUnit',
            'ExpectedResult'
        ];

        for (const [index, row] of dataRows.entries()) {
            for (const field of requiredFields) {
                assert.ok(
                    row[field] !== undefined && String(row[field]).trim() !== '',
                    `Row ${index + 1} (${row.DataSetID || 'unknown'}) is missing required field: ${field}`
                );
            }
        }

        const results = [];
        for (const [index, row] of dataRows.entries()) {
            if (index > 0) {
                await this.openPropertyValuation();
            }

            await this.fillPropertyDetails(row);
            await this.clickGetEstimate();

            const actualResult = await this.waitForEstimatedValueOrLogin();
            results.push({
                dataSetId: row.DataSetID,
                expectedResult: row.ExpectedResult,
                actualResult
            });
        }

        return results;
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
