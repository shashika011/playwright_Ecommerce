const path = require('path');
const ExcelJS = require('exceljs');

async function readLoginData(rowNumber = 2) {
    const workbook = new ExcelJS.Workbook();
    const filePath = path.join(__dirname, 'TestData.xlsx');

    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Login');
    if (!worksheet) {
        throw new Error(`Worksheet "Login" was not found in ${filePath}`);
    }

    const usernameValue = worksheet.getRow(rowNumber).getCell(1).value;
    const passwordValue = worksheet.getRow(rowNumber).getCell(2).value;
    const username = typeof usernameValue === 'object' && usernameValue !== null
        ? usernameValue.text
        : usernameValue;
    const password = typeof passwordValue === 'object' && passwordValue !== null
        ? passwordValue.text
        : passwordValue;

    if (typeof username !== 'string' || typeof password !== 'string') {
        throw new Error(`Username and password are required in row ${rowNumber}`);
    }

    return { username, password };
}

module.exports = { readLoginData };
