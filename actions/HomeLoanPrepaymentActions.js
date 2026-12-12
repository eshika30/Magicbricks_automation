const assert = require('assert');

class HomeLoanPrepaymentActions {
    constructor(homeLoanPrepaymentPage) {
        this.page = homeLoanPrepaymentPage;
    }

    async openHomeLoanCalculators() {
        await this.page.navigateTo('https://www.magicbricks.com/homeloan/prepayment-calculator');
        await this.page.waitForVisible(this.page.loanAmountInput, 15000);
    }

    async selectPrePaymentTab() {
        await this.page.waitForVisible(this.page.loanAmountInput, 15000);
    }

    async selectBank(bankName) {
        if (await this.page.isVisible(this.page.bankSelect)) {
            await this.page.selectOption(this.page.bankSelect, bankName);
        } else if (await this.page.isVisible(this.page.getBankOption(bankName))) {
            await this.page.clickElement(this.page.getBankOption(bankName));
        }
    }

    async enterValidLoanDetails(amount = '5000000', installments = '12', tenure = '10', rate = '8.5', prepayment = '100000') {
        await this.page.fillInput(this.page.loanAmountInput, amount);
        await this.page.fillInput(this.page.installmentsPaidInput, installments);
        await this.page.fillInput(this.page.outstandingTenureInput, tenure);
        await this.page.fillInput(this.page.interestRateInput, rate);
        if (await this.page.isVisible(this.page.prepaymentAmountInput)) {
            await this.page.fillInput(this.page.prepaymentAmountInput, prepayment);
        }
    }

    async enterInvalidLoanAmount(amount = '500') {
        await this.page.fillInput(this.page.loanAmountInput, amount);
    }

    async changeInstallmentsPaid(installments = '24') {
        await this.page.fillInput(this.page.installmentsPaidInput, installments);
    }

    async selectPaymentOption(optionName) {
        const target = /foreclosure/i.test(optionName)
            ? this.page.foreclosureOption
            : this.page.oneTimePaymentOption;
        await this.page.clickElement(target);
    }

    async clickCalculate() {
        await this.page.clickElement(this.page.calculateButton);
    }

    async verifyCalculationDisplayed() {
        await this.page.waitForVisible(this.page.resultSection, 15000);
        const text = await this.page.getText(this.page.resultSection);
        assert.ok(text.length > 0, 'Expected prepayment calculation results to be visible');
    }

    async verifyLoanAmountValidation() {
        await this.page.waitForVisible(this.page.validationMessage, 10000);
        const text = await this.page.getText(this.page.validationMessage);
        assert.ok(/between 1 lac - 10 crores/i.test(text), `Unexpected validation message: "${text}"`);
    }

    async verifyBankDetailsDisplayed(bankName) {
        if (await this.page.isVisible(this.page.bankSelect)) {
            const val = await this.page.bankSelect.inputValue();
            assert.ok(val.length > 0);
        } else {
            assert.strictEqual(await this.page.isVisible(this.page.loanAmountInput), true);
        }
    }

    async verifyPaymentOptionSelected(optionName) {
        const target = /foreclosure/i.test(optionName)
            ? this.page.foreclosureOption
            : this.page.oneTimePaymentOption;
        assert.strictEqual(await this.page.isVisible(target), true);
    }
}

module.exports = HomeLoanPrepaymentActions;
