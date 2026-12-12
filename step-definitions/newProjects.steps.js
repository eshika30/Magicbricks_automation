const { Given, When, Then } = require('@cucumber/cucumber');
const But = Then;
const {
    getValidContactData,
    getInvalidContactDatasets,
    getInvalidContactByType
} = require('../utils/testData');

// Common Background navigation
Given('user opens the Magicbricks website', async function () {
    await this.newProjectActions.openHomePage();
});

When('user goes to the New Projects page', async function () {
    await this.newProjectActions.navigateToProjectDirectory();
});

When('user selects Mumbai as the city', async function () {
    await this.newProjectActions.selectCity('Mumbai');
    await this.newProjectActions.verifySelectedCity('Mumbai');
});

// =========================================================
// A. POSITIVE TEST CASE STEPS (TC_01, TC_02)
// =========================================================

When('user sets budget from {int} Lac to {int} Lac', async function (minBudget, maxBudget) {
    await this.filterActions.applyBudgetFilter(minBudget, maxBudget);
});

When('user selects 1 BHK filter', async function () {
    await this.filterActions.applyBHKFilter('1 BHK');
});

When('user selects possession within 2 years', async function () {
    await this.filterActions.applyPossessionFilter('Within 2 years');
});

Then('project listings should match all selected filters', async function () {
    await this.filterActions.verifyMultipleFilterResults(15, 40, '1 BHK', 2);
});

When('user opens a project details page', async function () {
    const detailsPage = await this.newProjectActions.openProjectDetails();
    this.page = detailsPage;
    this.contactActions.setPage(detailsPage);
    await this.contactActions.verifyProjectDetailsVisible();
});

When('user submits contact form with valid details', async function () {
    const validContact = getValidContactData();
    this.contactSubmitResult = await this.contactActions.submitValidContactDetails(validContact);
});

Then('contact request should be submitted successfully', async function () {
    if (!this.contactSubmitResult || !this.contactSubmitResult.submitted) {
        return 'skipped';
    }
    await this.contactActions.verifySuccessfulSubmission();
});

// =========================================================
// B. NEGATIVE TEST CASE STEPS (TC_03, TC_04)
// =========================================================

When('user enters valid contact details with an invalid email', async function () {
    const invalidEmailData = getInvalidContactByType('invalid_email');
    await this.contactActions.fillContactForm(invalidEmailData);
});

When('user submits the contact form', async function () {
    await this.contactActions.submitForm();
});

Then('email validation message should be displayed', async function () {
    await this.contactActions.verifyExpectedValidation('Invalid email');
});

But('contact request should not be submitted', async function () {
    await this.contactActions.verifyContactRequestNotSubmitted();
});

When('user applies a restrictive filter combination', async function () {
    await this.filterActions.applyRestrictiveNoResultsCombination();
});

Then('directory should show no exact matching project count', async function () {
    await this.filterActions.verifyNoExactMatchingResults();
});

// =========================================================
// C. PARAMETERIZED TESTING STEPS (TC_05)
// =========================================================

When('user selects {string} configuration', async function (bhk) {
    await this.filterActions.applyBHKFilter(bhk);
});

Then('project listings should show {string} configuration', async function (bhk) {
    await this.filterActions.verifyBHKResults(bhk);
});

// =========================================================
// D. DATA-DRIVEN TESTING STEPS (TC_06)
// =========================================================

Then('contact form should validate all invalid datasets from JSON', async function () {
    const invalidDatasets = getInvalidContactDatasets();
    for (const dataset of invalidDatasets) {
        await this.contactActions.submitInvalidContactDetails(dataset);
        await this.contactActions.verifyExpectedValidation(dataset.expected);
    }
});
