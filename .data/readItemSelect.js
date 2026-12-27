const path = require("path");
const exceljs = require("exceljs");

function getCellValue(value) {
    if (typeof value === "object" && value !== null) {
        if (typeof value.text === "string") {
            return value.text;
        }
        if (Array.isArray(value.richText)) {
            return value.richText.map(part => part.text).join("");
        }
        if (typeof value.result !== "undefined") {
            return value.result;
        }
    }

    return value;
}

async function readAllItemSelect() {
     const workbook = new exceljs.Workbook();
     const filePath = path.join(__dirname, "TestData.xlsx");

     await workbook.xlsx.readFile(filePath);

     const worksheet = workbook.getWorksheet("Item_Select");
     if (!worksheet) {
         throw new Error(`Worksheet "Item_Select" was not found in ${filePath}`);
     }

     const items = [];

     for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber++) {
        const row = worksheet.getRow(rowNumber);
        const itemCategory = getCellValue(row.getCell(1).value);
        const itemName = getCellValue(row.getCell(2).value);
        const itemPrice = getCellValue(row.getCell(3).value);

         if (itemCategory && itemName && itemPrice != null) {
             items.push({ itemCategory, itemName, itemPrice });
         }
     }

      return items;
 }

 module.exports = { readAllItemSelect };
 
