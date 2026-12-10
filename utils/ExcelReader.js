const path = require('path');
const XLSX = require('xlsx');

function readExcelData(filePath = 'test-data/PropertyTestData.xlsx', sheetName) {
    const absolutePath = path.isAbsolute(filePath)
        ? filePath
        : path.resolve(process.cwd(), filePath);

    const workbook = XLSX.readFile(absolutePath);
    const targetSheet = sheetName || workbook.SheetNames[0];
    const worksheet = workbook.Sheets[targetSheet];

    if (!worksheet) {
        throw new Error(`Sheet "${targetSheet}" not found in ${absolutePath}`);
    }

    return XLSX.utils.sheet_to_json(worksheet, { defval: '' });
}

function getExcelDataByTestCaseId(testCaseId, filePath = 'test-data/PropertyTestData.xlsx') {
    const allRows = readExcelData(filePath);
    return allRows.filter((row) => row.TestCaseID === testCaseId);
}

module.exports = {
    readExcelData,
    getExcelDataByTestCaseId
};
