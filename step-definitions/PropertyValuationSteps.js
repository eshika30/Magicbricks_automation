const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');
const { getExcelDataByTestCaseId } = require('../utils/ExcelReader');

Given('user is on the property valuation page', async function () {
    await this.propertyValuationAction.openPropertyValuation();
});

When('user submits each Excel property configuration for {string}', async function (testCaseId) {
    const rows = getExcelDataByTestCaseId(testCaseId);
    assert.ok(
        rows.length > 0,
        `No Excel rows found in PropertyTestData.xlsx for TestCaseID "${testCaseId}"`
    );

    this.valuationResults = await this.propertyValuationAction.submitDataSets(rows);
});

Then('each configuration should match its expected result', async function () {
    assert.ok(
        Array.isArray(this.valuationResults) && this.valuationResults.length > 0,
        'No valuation results were recorded'
    );

    for (const result of this.valuationResults) {
        assert.strictEqual(
            String(result.actualResult).trim().toLowerCase(),
            String(result.expectedResult).trim().toLowerCase(),
            `DataSetID ${result.dataSetId}: expected "${result.expectedResult}", got "${result.actualResult}"`
        );
    }
});
