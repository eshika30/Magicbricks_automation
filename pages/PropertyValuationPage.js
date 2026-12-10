const BasePage = require('./BasePage');

class PropertyValuationPage extends BasePage {
    constructor(page) {
        super(page);

        // Project / Locality search input & initial Get Estimate button
        this.projectInput = page.locator('input.auto-suggest__input.prop-worth__input');
        this.initialGetEstimateButton = page.locator('span.propwrthw__estmip__cta');

        // Property configuration fields
        this.propertyTypeSelect = page.locator('select[name*="propertyType"], [data-testid="property-type"]').first();
        this.bhkSelect = page.locator('select[name*="bhk"], [data-testid="bhk-select"]').first();
        this.carpetAreaInput = page.getByLabel(/Carpet Area/i).or(page.getByPlaceholder(/Carpet Area/i)).first();
        this.areaUnitSelect = page.locator('select[name*="unit"], [data-testid="area-unit"]').first();
        this.floorInput = page.getByLabel(/^Floor$/i).or(page.locator('input[name*="floor"], select[name*="floor"]')).first();
        this.totalFloorsInput = page.getByLabel(/Total no\. of Floors/i).or(page.getByPlaceholder(/Total.*Floors/i)).first();
        this.parkingSelect = page.locator('select[name*="parking"], [data-testid="parking"]').first();

        // Submit & Result sections
        this.getEstimateButton = page.getByRole('button', { name: 'Get Estimate', exact: true }).last();
        this.estimatedWorthSection = page.getByText(/Estimated Worth/i).first();
        this.noDataMessage = page.locator('text=/don\'t have data|no data/i').first();
        this.validationMessage = page.locator('[class*="error"], [class*="invalid"], .error-msg').first();
    }

    getSuggestionByText(text) {
        const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const exactLocalityRegex = new RegExp(`^\\s*${escaped}\\s*,\\s*Mumbai\\s*$`, 'i');
        return this.page
            .locator('div.auto-suggest__drop-down__item')
            .filter({ hasText: exactLocalityRegex })
            .first();
    }

    getOptionByText(text) {
        return this.page.getByText(text, { exact: true }).first();
    }
}

module.exports = PropertyValuationPage;
