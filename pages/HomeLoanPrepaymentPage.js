const BasePage = require('./BasePage');

class HomeLoanPrepaymentPage extends BasePage {
    constructor(page) {
        super(page);

        // Bank selector (if present)
        this.bankSelect = page.locator('select[name*="bank" i], #bankName').first();

        // Loan & Prepayment inputs (verified on /homeloan/prepayment-calculator)
        this.loanAmountInput = page.locator('#lalpc');
        this.installmentsPaidInput = page.locator('#iplpc');
        this.outstandingTenureInput = page.locator('#ltlpc');
        this.interestRateInput = page.locator('#rlpc');
        this.prepaymentAmountInput = page.locator('#palpc');

        // Payment options
        this.foreclosureOption = page.locator('label.radio__label:has-text("Foreclosure")');
        this.oneTimePaymentOption = page.locator('label.radio__label:has-text("One time Payment")');

        // Calculate button, validation, and results
        this.calculateButton = page.locator('div.hl-btn--btn:has-text("Calculate")');
        this.validationMessage = page.locator('#lalpcError');
        this.resultSection = page.locator('div.home-loan__calc-prepay__rgt__crd__grid');
    }

    getBankOption(bankName) {
        return this.page.getByText(bankName, { exact: false }).first();
    }
}

module.exports = HomeLoanPrepaymentPage;
