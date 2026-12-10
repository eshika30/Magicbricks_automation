const assert = require('assert');

class ContactActions {
    constructor(projectDetailsPage) {
        this.page = projectDetailsPage;
    }

    setPage(page) {
        this.page.setPage(page);
    }

    async verifyProjectDetailsVisible() {
        await this.page.waitForVisible(this.page.projectHeading, 15000);
        const headingText = await this.page.getText(this.page.projectHeading);
        assert.ok(headingText.length > 0);
    }

    async openContactForm() {
        if (!(await this.page.isVisible(this.page.nameInput))) {
            await this.page.waitForVisible(this.page.contactSellerButton, 15000);
            await this.page.contactSellerButton.click({ force: true });
        }
        await this.page.waitForVisible(this.page.contactForm, 15000);
        await this.page.waitForVisible(this.page.nameInput, 15000);
    }

    async fillContactForm({ name = '', email = '', mobile = '' }) {
        await this.openContactForm();
        await this.page.fillInput(this.page.nameInput, name);
        await this.page.fillInput(this.page.emailInput, email);
        await this.page.fillInput(this.page.mobileInput, mobile);
    }

    async submitForm() {
        await this.page.clickElement(this.page.submitButton);
        await this.page.waitForVisible(this.page.errorMessages.first(), 5000).catch(() => {});
    }

    async submitInvalidContactDetails(contactData) {
        await this.fillContactForm(contactData);
        await this.submitForm();
    }

    async submitValidContactDetails(contactData) {
        await this.fillContactForm(contactData);
        await this.page.mobileInput.blur();
        await this.page.waitForTimeout(400);

        assert.strictEqual(await this.page.getCount(this.page.errorMessages), 0);

        if (process.env.ENABLE_CONTACT_SUBMIT !== 'true') {
            return { submitted: false, reason: 'Live submission disabled by default' };
        }

        await this.page.clickElement(this.page.submitButton);
        await this.page.waitForTimeout(1000);
        return { submitted: true };
    }

    async verifySuccessfulSubmission() {
        if (process.env.ENABLE_CONTACT_SUBMIT !== 'true') return false;
        await this.page.waitForVisible(this.page.successConfirmation.first(), 15000);
        const msg = await this.page.getText(this.page.successConfirmation.first());
        assert.ok(msg.length > 0);
        return true;
    }

    async getValidationMessages() {
        const count = await this.page.getCount(this.page.errorMessages);
        const messages = [];
        for (let i = 0; i < count; i++) {
            const text = await this.page.getText(this.page.errorMessages.nth(i));
            if (text) messages.push(text);
        }
        return messages;
    }

    async verifyExpectedValidation(expectedLabel) {
        const messages = await this.getValidationMessages();
        const label = expectedLabel.toLowerCase();

        if (label.includes('mobile')) {
            assert.ok(messages.some((m) => /mobile number|starting with 6,7,8,9/i.test(m)));
        } else if (label.includes('email')) {
            assert.ok(messages.some((m) => /valid email/i.test(m)));
        } else if (label.includes('required')) {
            assert.strictEqual(messages.length, 3);
            assert.ok(messages.some((m) => /name field can't be left blank/i.test(m)));
            assert.ok(messages.some((m) => /email id field can't be left blank/i.test(m)));
            assert.ok(messages.some((m) => /10-digit mobile number/i.test(m)));
        } else {
            assert.ok(messages.length > 0);
        }

        await this.verifyContactRequestNotSubmitted();
    }

    async verifyContactRequestNotSubmitted() {
        assert.strictEqual(await this.page.isVisible(this.page.contactForm), true);
        assert.ok((await this.page.getCount(this.page.errorFieldsets)) > 0);
        assert.strictEqual(await this.page.getCount(this.page.successConfirmation), 0);
    }
}

module.exports = ContactActions;
