const BasePage = require('./BasePage');

class ProjectDetailsPage extends BasePage {
    constructor(page) {
        super(page);
        this.setPage(page);
    }

    /**
     * Update the active page reference and re-initialize locators
     * (needed when project details opens in a new tab).
     */
    setPage(page) {
        super.setPage(page);

        // Project information locators
        this.projectHeading = page.locator('.pdp__name h1, .pdp__name').first();
        this.developerInfo = page.locator('.pdp__devnloc').first();

        // Contact Seller CTA and Contact Form modal/container
        this.contactSellerButton = page.locator(
            '.pdp__contactSec .pdp__cta.filled-red'
        ).first();
        this.contactForm = page.locator('#contact-form').last();
        this.nameInput = this.contactForm.locator('#userName');
        this.emailInput = this.contactForm.locator('#userEmail');
        this.mobileInput = this.contactForm.locator('#userMobile');
        this.submitButton = this.contactForm.locator('button.contact-form__btn');

        // Fieldsets and validation error elements
        this.fieldsets = this.contactForm.locator('.contact-form__fieldset');
        this.errorFieldsets = this.contactForm.locator('.contact-form__fieldset.has-error');
        this.errorMessages = this.contactForm.locator('.contact-form__error');
        this.successConfirmation = this.contactForm.locator(
            '.contact-form__thankyou, [class*="thank"], [class*="otp"], [class*="success-msg"]'
        );
    }
}

module.exports = ProjectDetailsPage;
