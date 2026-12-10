const assert = require('assert');

class FilterActions {
    constructor(newProjectsPage, newProjectActions) {
        this.page = newProjectsPage;
        this.actions = newProjectActions;
        this.appliedFilters = {};
        this.invalidBudgetCheck = null;
    }

    async openFilterDropdown(filterBlock, dropdown) {
        await this.actions.waitForPageReady();
        await this.page.waitForVisible(filterBlock);
        await this.page.scrollIntoView(filterBlock);

        for (let i = 0; i < 4; i++) {
            if (await this.page.isVisible(dropdown)) return;
            await filterBlock.click({ force: true });
            await this.page.waitForTimeout(500);
        }
        await this.page.waitForVisible(dropdown, 10000);
    }

    parseBudgetInput(input) {
        if (typeof input === 'number') {
            return { lakhs: input, optionValue: String(input * 100000), chipLabel: `${input} L` };
        }
        const text = String(input).trim();
        const match = text.match(/([\d.]+)\s*(Lac|Cr)/i);
        if (!match) throw new Error(`Unsupported budget format: ${input}`);

        const num = parseFloat(match[1]);
        const isCr = match[2].toLowerCase() === 'cr';
        const lakhs = isCr ? num * 100 : num;
        return {
            lakhs,
            optionValue: String(Math.round(lakhs * 100000)),
            chipLabel: `${num} ${isCr ? 'Cr' : 'L'}`
        };
    }

    parseListingPriceRange(priceText) {
        if (!priceText || /call for price/i.test(priceText)) return null;
        const matches = [...priceText.matchAll(/([\d.]+)\s*(Lac|L|Cr)/gi)];
        if (!matches.length) return null;

        const values = matches.map((m) =>
            m[2].toLowerCase() === 'cr' ? parseFloat(m[1]) * 100 : parseFloat(m[1])
        );
        return { minLac: Math.min(...values), maxLac: Math.max(...values) };
    }

    async applyBudgetFilter(minBudget, maxBudget) {
        const min = this.parseBudgetInput(minBudget);
        const max = this.parseBudgetInput(maxBudget);

        if (this.actions.initialProjectCount === null) {
            this.actions.initialProjectCount = await this.actions.getProjectCountFromHeader();
        }

        await this.openFilterDropdown(this.page.budgetFilter, this.page.budgetDropdown);
        await this.page.selectOption(this.page.minBudgetSelect, min.optionValue);
        await this.page.selectOption(this.page.maxBudgetSelect, max.optionValue);
        await this.page.clickElement(this.page.budgetDoneButton);
        await this.actions.waitForPageReady();

        this.appliedFilters.budget = { min, max };
    }

    async verifyBudgetResults(minBudget, maxBudget) {
        const min = minBudget !== undefined ? this.parseBudgetInput(minBudget) : this.appliedFilters.budget.min;
        const max = maxBudget !== undefined ? this.parseBudgetInput(maxBudget) : this.appliedFilters.budget.max;

        assert.ok(/selected/.test((await this.page.budgetFilter.getAttribute('class')) || ''));
        const chipText = await this.page.getText(this.page.budgetFilter);
        assert.ok(chipText.includes(min.chipLabel) && chipText.includes(max.chipLabel));
        assert.ok((await this.page.getCount(this.page.projectCards)) > 0);

        const prices = (await this.page.projectCardPrices.allTextContents())
            .map((p) => this.parseListingPriceRange(p))
            .filter(Boolean);

        if (prices.length > 0) {
            assert.ok(prices.some((r) => r.minLac <= max.lakhs && r.maxLac >= min.lakhs));
        }
    }

    async attemptInvalidBudgetRange(minBudget, maxBudget) {
        const min = this.parseBudgetInput(minBudget);
        const max = this.parseBudgetInput(maxBudget);

        await this.openFilterDropdown(this.page.budgetFilter, this.page.budgetDropdown);
        await this.page.selectOption(this.page.minBudgetSelect, min.optionValue);

        const maxOptions = await this.page.maxBudgetSelect
            .locator('option')
            .evaluateAll((opts) => opts.map((o) => ({ value: o.value, disabled: o.disabled })));
        const maxAllowedWhenMinSet = maxOptions.some((o) => o.value === max.optionValue && !o.disabled);

        await this.page.budgetClearButton.click().catch(() => {});
        await this.actions.waitForPageReady();
        await this.openFilterDropdown(this.page.budgetFilter, this.page.budgetDropdown);

        await this.page.selectOption(this.page.maxBudgetSelect, max.optionValue);
        await this.page.selectOption(this.page.minBudgetSelect, min.optionValue);

        this.invalidBudgetCheck = {
            maxAllowedWhenMinSet,
            currentMaxValue: await this.page.maxBudgetSelect.inputValue()
        };
    }

    async verifyInvalidBudgetPrevented() {
        assert.ok(this.invalidBudgetCheck);
        assert.strictEqual(this.invalidBudgetCheck.maxAllowedWhenMinSet, false);
        assert.strictEqual(this.invalidBudgetCheck.currentMaxValue, 'max');
    }

    async applyBHKFilter(bhkOption) {
        await this.openFilterDropdown(this.page.bhkFilter, this.page.bhkDropdown);
        await this.page.clickElement(this.page.getBhkOptionLocator(bhkOption), 10000);
        await this.page.clickElement(this.page.bhkDoneButton);
        await this.actions.waitForPageReady();
        this.appliedFilters.bhk = bhkOption;
    }

    async verifyBHKResults(bhkOption) {
        assert.ok(/selected/.test((await this.page.bhkFilter.getAttribute('class')) || ''));
        const chipText = await this.page.getText(this.page.bhkFilter);
        assert.ok(chipText.toUpperCase().includes(bhkOption.toUpperCase()));
        assert.ok((await this.page.getCount(this.page.projectCards)) > 0);

        const bhkTexts = await this.page.projectCardBhkInfo.allTextContents();
        const match = bhkOption.match(/(\d+|>\s*5)/);
        const token = match ? match[1].replace(/\s+/g, '') : bhkOption;
        const regex = new RegExp(`(^|,|\\s)${token.replace('>', '>\\s*')}(?=\\s|,|BHK)`, 'i');
        assert.ok(bhkTexts.some((txt) => regex.test(txt)));
    }

    async applyPossessionFilter(possessionOption) {
        await this.openFilterDropdown(this.page.possessionFilter, this.page.possessionDropdown);
        const norm = possessionOption.toLowerCase();
        const targetFor = norm.includes('1')
            ? 'possessionIn1'
            : norm.includes('3') && norm.includes('+')
                ? 'possessionIn4'
                : norm.includes('3')
                    ? 'possessionIn3'
                    : 'possessionIn2';

        await this.page.clickElement(this.page.getPossessionOptionLocator(targetFor), 10000);
        await this.page.clickElement(this.page.possessionDoneButton);
        await this.actions.waitForPageReady();
        this.appliedFilters.possession = possessionOption;
    }

    async verifyPossessionResults(maxYears = 2) {
        assert.ok(/selected/.test((await this.page.possessionFilter.getAttribute('class')) || ''));
        const chipText = await this.page.getText(this.page.possessionFilter);
        assert.ok(chipText.toLowerCase().includes(`${maxYears} yr`));
        assert.ok((await this.page.getCount(this.page.projectCards)) > 0);

        const maxYear = new Date().getFullYear() + maxYears;
        const texts = await this.page.projectCardBhkInfo.allTextContents();
        const valid = texts.some((txt) => {
            if (/ready to move/i.test(txt)) return true;
            const yearMatch = txt.match(/Possession in\s*(\d{4})/i);
            return yearMatch && parseInt(yearMatch[1], 10) <= maxYear;
        });
        assert.strictEqual(valid, true);
    }

    async verifyMultipleFilterResults(minBudget = 15, maxBudget = 40, bhkOption = '1 BHK', maxYears = 2) {
        await this.verifyBudgetResults(minBudget, maxBudget);
        await this.verifyBHKResults(bhkOption);
        await this.verifyPossessionResults(maxYears);

        if (this.actions.initialProjectCount !== null) {
            const filteredCount = await this.actions.getProjectCountFromHeader();
            if (filteredCount !== null) {
                assert.ok(filteredCount < this.actions.initialProjectCount);
            }
        }
    }

    async applyRestrictiveNoResultsCombination() {
        await this.applyBudgetFilter('5 Lac', '10 Lac');
        await this.applyBHKFilter('>5 BHK');
        await this.applyPossessionFilter('1 yr');
        await this.page.clickElement(this.page.preLaunchFilter);
        await this.actions.waitForPageReady();
    }

    async verifyNoExactMatchingResults() {
        if (await this.page.isVisible(this.page.noResultsMessage)) {
            const msgText = await this.page.getText(this.page.noResultsMessage);
            assert.ok(msgText.length > 0);
            return;
        }
        assert.strictEqual(await this.actions.getProjectCountFromHeader(), null);
    }
}

module.exports = FilterActions;
