const ExcelJS = require("exceljs");

const workbook = new ExcelJS.Workbook();
const sheet = workbook.addWorksheet("Test");

sheet.addRow(["Hola", "Excel", "Funciona"]);

workbook.xlsx.writeFile("test.xlsx").then(() => {
  console.log("Archivo Excel creado correctamente");
});