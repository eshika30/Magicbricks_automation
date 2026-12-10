const BasePage = require('./BasePage');

class NewProjectsPage extends BasePage {
    constructor(page) {
        super(page);

        // Homepage - New Projects tab (CSS locator - never click Buy tab)
        this.newProjectsLink = page.locator(
            'a.mb-search__tab__item[href*="new-projects"]'
        );

        // City banner text and city selection overlay (XPath & CSS)
        this.cityDropdown = page.locator(
            '//span[contains(@class,"projdis__banner__city")]'
        );
        this.cityOverlay = page.locator('.selctcity__wrap');

        // Page loader & results header/cards (CSS ID & Class)
        this.pageLoader = page.locator('#pageLoader');
        this.resultsHeader = page.locator('.projdis__newprjs.notSimilar');
        this.projectCards = page.locator('.projdis__prjcard');
        this.projectCardPrices = this.projectCards.locator('.mghome__prjblk__price');
        this.projectCardBhkInfo = this.projectCards.locator('.mghome__prjblk__bhk');
        this.firstProjectLink = page.locator(
            '.projdis__prjcard a.mghome__prjblk__prjname'
        ).first();
        this.noResultsMessage = page.locator(
            '[class*="no-result"], [class*="noResult"], [class*="nodata"]'
        ).first();

        // Budget filter locators (CSS selectors)
        this.budgetFilter = page.locator('div.mghome__filters__block.budget');
        this.budgetDropdown = page.locator(
            'div.mghome__filters__block.budget .filter-web-dropdown'
        );
        this.minBudgetSelect = page.locator(
            'div.filter-budget__fieldset__min-max.min select.filter-budget__select'
        );
        this.maxBudgetSelect = page.locator(
            'div.filter-budget__fieldset__min-max.max select.filter-budget__select'
        );
        this.budgetDoneButton = page.locator(
            'div.mghome__filters__block.budget .filterspop__cta:not(.filterspop__cta__clear)'
        );
        this.budgetClearButton = page.locator(
            'div.mghome__filters__block.budget .filterspop__cta__clear'
        );

        // BHK filter locators (XPath & CSS selectors)
        this.bhkFilter = page.locator(
            '//div[contains(@class,"mghome__filters__block") and contains(@class,"bhk")]'
        );
        this.bhkDropdown = page.locator(
            'div.mghome__filters__block.bhk .filter-web-dropdown'
        );
        this.bhkDoneButton = page.locator(
            '//div[contains(@class,"mghome__filters__block") and contains(@class,"bhk")]//*[contains(@class,"filterspop__cta") and not(contains(@class,"filterspop__cta__clear"))]'
        );

        // Completion Status / Possession filter locators (XPath & CSS selectors)
        this.possessionFilter = page.locator(
            '//div[contains(@class,"mghome__filters__block") and contains(@class,"possessionIn")]'
        );
        this.possessionDropdown = page.locator(
            'div.mghome__filters__block.possessionIn .filter-web-dropdown'
        );
        this.possessionDoneButton = page.locator(
            '//div[contains(@class,"mghome__filters__block") and contains(@class,"possessionIn")]//*[contains(@class,"filterspop__cta") and not(contains(@class,"filterspop__cta__clear"))]'
        );

        // Pre-Launch quick filter toggle (XPath)
        this.preLaunchFilter = page.locator(
            '//div[contains(@class,"mghome__filters__block--prelaunch")]'
        );
    }

    /**
     * Dynamic XPath locator for a city option inside the city selection overlay.
     */
    getCityOptionLocator(city) {
        return this.page.locator(
            `//div[contains(@class,"selctcity__block")]//div[contains(@class,"selctcity__block__txt") and normalize-space()="${city}"]`
        );
    }

    /**
     * Dynamic CSS locator for a BHK option label inside the BHK dropdown.
     */
    getBhkOptionLocator(bhkOption) {
        return this.bhkDropdown
            .locator('label.filter__common__component__item__label.bhk')
            .filter({
                hasText: new RegExp(
                    `^\\s*${bhkOption.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`,
                    'i'
                )
            })
            .first();
    }

    /**
     * Dynamic CSS attribute locator for a Possession option label.
     */
    getPossessionOptionLocator(targetFor) {
        return this.possessionDropdown.locator(`label[for="${targetFor}"]`);
    }
}

module.exports = NewProjectsPage;
