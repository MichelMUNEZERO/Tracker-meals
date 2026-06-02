import Papa from 'papaparse';

export async function exportRowsToExcel(rows, sheetName, filename) {
	const { exportRowsToExcel: exportExcel } = await import('./spreadsheet-excel.js');
	return exportExcel(rows, sheetName, filename);
}

export async function parseSpreadsheetFile(file) {
	const extension = file.name.split('.').pop()?.toLowerCase();

	if (extension === 'csv') {
		const result = Papa.parse(await file.text(), {
			header: true,
			skipEmptyLines: true,
			transformHeader: (header) => header.trim()
		});

		if (result.errors.length) {
			throw new Error(result.errors[0].message || 'Failed to parse CSV file');
		}

		return result.data;
	}

	if (extension === 'xlsx') {
		const { parseXlsxFile } = await import('./spreadsheet-excel.js');
		return parseXlsxFile(file);
	}

	throw new Error('Please upload a CSV or .xlsx file');
}
