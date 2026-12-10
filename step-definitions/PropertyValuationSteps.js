const { Given, When, Then } = require('@cucumber/cucumber');
const { getExcelDataByTestCaseId } = require('../utils/ExcelReader');

Given('I navigate to the Magicbricks Property Valuation page', async function () {
    await this.propertyValuationAction.openPropertyValuation();
});

// TC_02_01: Single valid Excel dataset
When('I enter valid property details using Excel test data', async function () {
    const datasets = getExcelDataByTestCaseId('TC_02_01');
    const row = datasets[0];
    await this.propertyValuationAction.fillPropertyDetails(row);
});

When('I click on Get Estimate', async function () {
    await this.propertyValuationAction.clickGetEstimate();
});

Then('I should see the estimated property value', async function () {
    await this.propertyValuationAction.verifyEstimatedValue();
});

// TC_02_02: Multiple valid Excel datasets
When('I enter multiple property configurations using Excel test data', async function () {
    this.tc02Datasets = getExcelDataByTestCaseId('TC_02_02');
});

When('I click on Get Estimate for each dataset', async function () {
    this.tc02Results = [];
    for (const row of this.tc02Datasets) {
        await this.propertyValuationAction.openPropertyValuation();
        await this.propertyValuationAction.fillPropertyDetails(row);
        await this.propertyValuationAction.clickGetEstimate();

        if (row.ExpectedResult.toLowerCase().includes('no data')) {
            await this.propertyValuationAction.verifyNoDataMessage();
        } else {
            await this.propertyValuationAction.verifyEstimatedValue();
        }
        this.tc02Results.push({
            TestCaseID: row.TestCaseID,
            PropertyType: row.PropertyType,
            BHK: row.BHK,
            ExpectedResult: row.ExpectedResult,
            Status: 'PASS'
        });
    }
});

Then('I should see the expected valuation result for each dataset', async function () {
    console.table(this.tc02Results);
});

// TC_02_03: Unavailable property valuation
When('I enter property details for a project without valuation data', async function () {
    const datasets = getExcelDataByTestCaseId('TC_02_03');
    const row = datasets[0];
    await this.propertyValuationAction.fillPropertyDetails(row);
});

Then('I should see the no-data message', async function () {
    await this.propertyValuationAction.verifyNoDataMessage();
});

// TC_02_04: Missing mandatory fields
When('I leave mandatory property details empty', async function () {
    // Leave form fields empty before clicking Get Estimate
});

Then('I should see the appropriate validation message', async function () {
    await this.propertyValuationAction.verifyMandatoryFieldValidation();
});
