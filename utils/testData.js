const fs = require('fs');
const path = require('path');

const CONTACT_DATA_PATH = path.resolve(__dirname, '..', 'test-data', 'contactTestData.json');

/**
 * Read and parse a JSON test data file from the test-data directory.
 */
function readJsonData(filePath = CONTACT_DATA_PATH) {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
}

/**
 * Return the full contact test data object.
 */
function getContactTestData() {
    return readJsonData(CONTACT_DATA_PATH);
}

/**
 * Return the valid contact dummy dataset.
 */
function getValidContactData() {
    return getContactTestData().validContact;
}

/**
 * Return all invalid contact datasets for data-driven testing.
 */
function getInvalidContactDatasets() {
    return getContactTestData().invalidContact;
}

/**
 * Return a specific invalid contact dataset by caseType (e.g. "invalid_mobile").
 */
function getInvalidContactByType(caseType) {
    const datasets = getInvalidContactDatasets();
    const match = datasets.find((item) => item.caseType === caseType);
    if (!match) {
        throw new Error(`No invalid contact dataset found for caseType: ${caseType}`);
    }
    return match;
}

module.exports = {
    readJsonData,
    getContactTestData,
    getValidContactData,
    getInvalidContactDatasets,
    getInvalidContactByType
};
