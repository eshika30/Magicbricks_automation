const { Given, When, Then } = require('@cucumber/cucumber');

Given('user is on the home loan calculators page', async function () {
    await this.homeLoanPrepaymentActions.openHomeLoanCalculators();
});

When('user selects the Pre-Payment calculator', async function () {
    await this.homeLoanPrepaymentActions.selectPrePaymentTab();
});

When('user selects a bank', async function () {
    await this.homeLoanPrepaymentActions.selectBank('HDFC Bank');
});

When('user enters valid loan details', async function () {
    await this.homeLoanPrepaymentActions.enterValidLoanDetails();
});

When('user selects a payment option', async function () {
    await this.homeLoanPrepaymentActions.selectPaymentOption('One time Payment');
});

When('user clicks Calculate', async function () {
    await this.homeLoanPrepaymentActions.clickCalculate();
});

Then('prepayment calculation should be displayed', async function () {
    await this.homeLoanPrepaymentActions.verifyCalculationDisplayed();
});

When('user enters an invalid loan amount', async function () {
    await this.homeLoanPrepaymentActions.enterInvalidLoanAmount('500');
});

Then('loan amount validation message should be displayed', async function () {
    await this.homeLoanPrepaymentActions.verifyLoanAmountValidation();
});

When('user selects a different bank', async function () {
    await this.homeLoanPrepaymentActions.selectBank('SBI');
});

Then('selected bank details should be displayed', async function () {
    await this.homeLoanPrepaymentActions.verifyBankDetailsDisplayed('SBI');
});

When('user selects Foreclosure', async function () {
    await this.homeLoanPrepaymentActions.selectPaymentOption('Foreclosure');
});

Then('Foreclosure should be selected', async function () {
    await this.homeLoanPrepaymentActions.verifyPaymentOptionSelected('Foreclosure');
});

When('user selects One time Payment', async function () {
    await this.homeLoanPrepaymentActions.selectPaymentOption('One time Payment');
});

Then('One time Payment should be selected', async function () {
    await this.homeLoanPrepaymentActions.verifyPaymentOptionSelected('One time Payment');
});

When('user changes the installments paid', async function () {
    await this.homeLoanPrepaymentActions.changeInstallmentsPaid('24');
});

Then('updated prepayment calculation should be displayed', async function () {
    await this.homeLoanPrepaymentActions.verifyCalculationDisplayed();
});
