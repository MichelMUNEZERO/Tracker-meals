// Downloads an .xlsx file. `sheets` is a list of { sheet, data, columns? },
// where `data` is a list of rows and each row a list of cell values.
// The Excel writer is loaded only when someone exports.
export async function downloadExcel(fileName, sheets) {
  const { default: writeXlsxFile } = await import('write-excel-file/browser')
  const headerStyle = { fontWeight: 'bold', backgroundColor: '#F3F7FD', color: '#002D73' }
  const styled = sheets.map(({ sheet, data, columns }) => ({
    sheet,
    columns,
    data: data.map((row, index) => (index === 0 ? row.map((value) => ({ value, ...headerStyle })) : row)),
  }))
  await writeXlsxFile(styled).toFile(fileName)
}
