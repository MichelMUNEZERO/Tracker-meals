import Papa from 'papaparse';

async function loadExcelJS() {
	const module = await import('exceljs');
	return module.default ?? module;
}

function triggerDownload(blob, filename) {
	if (typeof document === 'undefined') return;

	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	link.href = url;
	link.download = filename;
	link.style.display = 'none';
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}

export async function exportRowsToExcel(rows, sheetName, filename) {
	if (!rows?.length) return;

	const ExcelJS = await loadExcelJS();
	const workbook = new ExcelJS.Workbook();
	const worksheet = workbook.addWorksheet(sheetName);
	const columns = Object.keys(rows[0]);

	worksheet.columns = columns.map((column) => ({
		header: column,
		key: column,
		width: Math.max(column.length + 2, 14)
	}));
	worksheet.addRows(rows);

	const buffer = await workbook.xlsx.writeBuffer();
	triggerDownload(
		new Blob([buffer], {
			type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
		}),
		filename
	);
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
		const ExcelJS = await loadExcelJS();
		const workbook = new ExcelJS.Workbook();
		await workbook.xlsx.load(await file.arrayBuffer());
		const worksheet = workbook.worksheets[0];

		if (!worksheet) return [];

		const headerRow = worksheet.getRow(1);
		const headers = headerRow.values
			.slice(1)
			.map((value) => String(value ?? '').trim())
			.filter(Boolean);
		const rows = [];

		worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
			if (rowNumber === 1) return;

			const entry = {};
			headers.forEach((header, index) => {
				entry[header] = String(row.getCell(index + 1).text ?? row.getCell(index + 1).value ?? '').trim();
			});
			rows.push(entry);
		});

		return rows;
	}

	throw new Error('Please upload a CSV or .xlsx file');
}
