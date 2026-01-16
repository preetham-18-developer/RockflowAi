// src/server/csv-parser.ts

export interface CSVParseResult {
    headers: string[];
    rows: any[];
    rowCount: number;
    columnCount: number;
    previewData: any[];
}

export async function parseCSV(fileContent: string): Promise<CSVParseResult> {
    const lines = fileContent.trim().split('\n');

    if (lines.length === 0) {
        throw new Error('CSV file is empty');
    }

    // Parse headers
    const headers = parseCSVLine(lines[0]);
    const columnCount = headers.length;

    // Parse rows
    const rows: any[] = [];
    for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
            const values = parseCSVLine(lines[i]);
            const row: any = {};
            headers.forEach((header, index) => {
                row[header] = values[index] || '';
            });
            rows.push(row);
        }
    }

    const rowCount = rows.length;
    const previewData = rows.slice(0, 10); // First 10 rows for preview

    return {
        headers,
        rows,
        rowCount,
        columnCount,
        previewData,
    };
}

function parseCSVLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        const nextChar = line[i + 1];

        if (char === '"') {
            if (inQuotes && nextChar === '"') {
                current += '"';
                i++; // Skip next quote
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }

    result.push(current.trim());
    return result;
}

export function validateCSV(parseResult: CSVParseResult): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (parseResult.rowCount === 0) {
        errors.push('CSV file contains no data rows');
    }

    if (parseResult.columnCount === 0) {
        errors.push('CSV file contains no columns');
    }

    if (parseResult.headers.some(h => !h || h.trim() === '')) {
        errors.push('CSV file contains empty header names');
    }

    if (parseResult.rowCount > 10000) {
        errors.push('CSV file is too large (max 10,000 rows)');
    }

    return {
        valid: errors.length === 0,
        errors,
    };
}
