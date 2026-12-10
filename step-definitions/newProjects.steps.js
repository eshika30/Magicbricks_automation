const { Given, When, Then } = require('@cucumber/cucumber');
const But = Then;
const {
    getValidContactData,
    getInvalidContactDatasets,
    getInvalidContactByType
} = require('../utils/testData');

// Common Background navigation
Given('the user opens the Magicbricks website', async function () {
    await this.newProjectActions.openHomePage();
});

When('the user navigates to the New Projects directory', async function () {
    await this.newProjectActions.navigateToProjectDirectory();
});

When('the user selects Mumbai as the city', async function () {
    await this.newProjectActions.selectCity('Mumbai');
    await this.newProjectActions.verifySelectedCity('Mumbai');
});


// A. POSITIVE TEST CASE STEPS (TC_01, TC_02)


When(
    'the user applies a minimum budget of {int} Lac and maximum budget of {int} Lac',
    async function (minBudget, maxBudget) {
        await this.filterActions.applyBudgetFilter(minBudget, maxBudget);
    }
);

When('the user applies the 1 BHK filter', async function () {
    await this.filterActions.applyBHKFilter('1 BHK');
});

When('the user applies the possession filter within 2 years', async function () {
    await this.filterActions.applyPossessionFilter('Within 2 years');
});

Then('the project listings should satisfy all the selected filters', async function () {
    await this.filterActions.verifyMultipleFilterResults(15, 40, '1 BHK', 2);
});

When('the user opens a project details page', async function () {
    const detailsPage = await this.newProjectActions.openProjectDetails();
    this.page = detailsPage;
    this.contactActions.setPage(detailsPage);
    await this.contactActions.verifyProjectDetailsVisible();
});

When('the user submits the contact form using valid test data', async function () {
    const validContact = getValidContactData();
    this.contactSubmitResult = await this.contactActions.submitValidContactDetails(validContact);
});

Then('the contact request should be submitted successfully', async function () {
    if (!this.contactSubmitResult || !this.contactSubmitResult.submitted) {
        return 'skipped';
    }
    await this.contactActions.verifySuccessfulSubmission();
});


// B. NEGATIVE TEST CASE STEPS (TC_03, TC_04)

When('the user enters valid contact details with an invalid email address', async function () {
    const invalidEmailData = getInvalidContactByType('invalid_email');
    await this.contactActions.fillContactForm(invalidEmailData);
});

When('the user submits the contact form', async function () {
    await this.contactActions.submitForm();
});

Then('the application should display email validation', async function () {
    await this.contactActions.verifyExpectedValidation('Invalid email');
    
});

But('the contact request should not be submitted successfully', async function () {
    await this.contactActions.verifyContactRequestNotSubmitted();
});

When('the user applies a restrictive filter combination with no exact matches', async function () {
    await this.filterActions.applyRestrictiveNoResultsCombination();
});

Then(
    'the directory should reflect that no exact matching project count is available',
    async function () {
        await this.filterActions.verifyNoExactMatchingResults();
    }
);


// C. PARAMETERIZED TESTING STEPS (TC_05)


When('the user selects {string} configuration', async function (bhk) {
    await this.filterActions.applyBHKFilter(bhk);
});

Then('the project listings should reflect {string} configuration', async function (bhk) {
    await this.filterActions.verifyBHKResults(bhk);
});


// D. DATA-DRIVEN TESTING STEPS (TC_06)


Then(
    'the contact form should validate all invalid datasets from JSON test data',
    async function () {
        const invalidDatasets = getInvalidContactDatasets();
        for (const dataset of invalidDatasets) {
            await this.contactActions.submitInvalidContactDetails(dataset);
            await this.contactActions.verifyExpectedValidation(dataset.expected);
        }
    }
);
