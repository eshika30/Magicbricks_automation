const { Given, When, Then } = require('@cucumber/cucumber');

Given('user is on the property requirement page', async function () {
    await this.propertyRequirementActions.openPropertyRequirementPage();
});

When('user selects Buy', async function () {
    await this.propertyRequirementActions.selectBuy();
});

When('user selects Rent', async function () {
    await this.propertyRequirementActions.selectRent();
});

When('user selects property type, budget, and bedroom', async function () {
    await this.propertyRequirementActions.selectPropertyDetails('Flat', '40 Lac', '2');
});

When('user enters city and locality', async function () {
    await this.propertyRequirementActions.enterCityAndLocality('Mumbai', 'Andheri West');
});

When('user accepts terms and conditions', async function () {
    await this.propertyRequirementActions.acceptTermsAndConditions();
});

Then('property requirement form should be ready to submit', async function () {
    await this.propertyRequirementActions.verifyFormReadyToSubmit();
});

When('user clicks Share Your Requirement without filling details', async function () {
    await this.propertyRequirementActions.clickSubmitWithoutDetails();
});

Then('property requirement should not be submitted', async function () {
    await this.propertyRequirementActions.verifyRequirementNotSubmitted();
});

When('user fills the property requirement details', async function () {
    await this.propertyRequirementActions.selectBuy();
    await this.propertyRequirementActions.enterCityAndLocality('Mumbai', 'Andheri West');
    await this.propertyRequirementActions.acceptTermsAndConditions();
});

When('user enters an invalid email or mobile number', async function () {
    await this.propertyRequirementActions.enterInvalidContactDetails();
});

Then('the form should display validation messages', async function () {
    await this.propertyRequirementActions.verifyValidationMessages();
});

When('user selects property requirement details', async function () {
    await this.propertyRequirementActions.selectBuy();
    await this.propertyRequirementActions.enterCityAndLocality('Mumbai', 'Andheri West');
});

When('user selects an alert frequency', async function () {
    await this.propertyRequirementActions.selectAlertFrequency();
});

Then('the selected alert frequency should be displayed', async function () {
    await this.propertyRequirementActions.verifyAlertFrequencySelected();
});
