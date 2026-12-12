const { Given, When, Then } = require('@cucumber/cucumber');

Given('user is on the PIN Code Finder page', async function () {
    await this.pincodeFinderActions.navigateToPincodeFinder();
});

When('user searches using the following location details', async function (dataTable) {
    const locations = dataTable.hashes();
    this.pincodeResults = [];

    for (const row of locations) {
        await this.pincodeFinderActions.selectLocation(row.State, row.City, row.Locality);
        await this.pincodeFinderActions.clickSearch();
        await this.pincodeFinderActions.verifyPostOfficeDetails(
            row.ExpectedPincode,
            row.ExpectedPostOffice
        );
        this.pincodeResults.push({
            State: row.State,
            City: row.City,
            Locality: row.Locality,
            ExpectedPincode: row.ExpectedPincode,
            Status: 'PASS'
        });
    }
});

Then('corresponding post office details should be displayed', async function () {
    console.table(this.pincodeResults);
});

When('user leaves all PIN Code Finder dropdowns unselected', async function () {
    this.initialPincodeUrl = this.page.url();
    this.initialPincodeResult = (
        await this.pincodeFinderPage.resultSection.innerText().catch(() => '')
    ).trim();
});

When('user clicks the Search button', async function () {
    await this.pincodeFinderActions.clickSearch();
});

Then('search should not be performed', async function () {
    await this.pincodeFinderActions.verifySearchNotPerformed(
        this.initialPincodeUrl,
        this.initialPincodeResult
    );
});

When('user searches for Gujarat, Ahmedabad, and Sola', async function () {
    await this.pincodeFinderActions.selectLocation('Gujarat', 'Ahmedabad', 'Sola');
    await this.pincodeFinderActions.clickSearch();
    await this.pincodeFinderActions.verifyPostOfficeDetails('380060', 'Sola');
});

When('user clicks View More on the post office result', async function () {
    await this.pincodeFinderActions.clickViewMoreAndVerify();
});

Then('additional post office details should be displayed', async function () {
    // Verified in clickViewMoreAndVerify()
});
