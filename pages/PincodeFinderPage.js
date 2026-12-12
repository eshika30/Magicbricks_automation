const BasePage = require('./BasePage');

class PincodeFinderPage extends BasePage {
    constructor(page) {
        super(page);

        // Homepage navigation to PIN Code Finder
        this.mbAdviceMenu = page.getByText('MB Advice', { exact: true }).first();
        this.findPincodeLink = page.getByRole('link', { name: /find pincode/i }).first();

        // Page heading
        this.pageHeading = page.getByText(/Pincode\/Post Office Locator/i).first();

        // PIN Code Finder dropdowns & Search button
        this.stateDropdown = page.locator('select[name*="state" i], #state, select').nth(0);
        this.cityDropdown = page.locator('select[name*="city" i], #city, select').nth(1);
        this.localityDropdown = page.locator('select[name*="locality" i], #locality, select').nth(2);
        this.searchButton = page.getByRole('button', { name: /search/i }).or(page.locator('input[type="submit"][value*="Search" i]')).first();

        // Results & View More
        this.resultSection = page.locator('div, section').filter({ hasText: /Details of Post Office/i }).filter({ hasText: /Pin Code/i }).last();
        this.viewMoreLink = page.getByText(/view more/i).first();
    }
}

module.exports = PincodeFinderPage;
