// Use pdf-parse for PDF parsing (works with PDFKit-generated PDFs)
// @ts-ignore
const pdf = require("pdf-parse");

export interface PDFPage {
    text: string;
    page: number; // 1-indexed
}

export interface ParsedPDF {
    text: string;
    pageCount: number;
    info?: any;
    pages: PDFPage[];
}

export async function parsePDF(buffer: Buffer): Promise<ParsedPDF> {
    try {
        // Parse the PDF with pdf-parse
        const data = await pdf(buffer, {
            max: 0, // Parse all pages
        });

        if (!data || !data.text) {
            throw new Error("No text content could be extracted from PDF");
        }

        // pdf-parse combines all pages into one text string
        // Store in a single page for simplicity
        const pages: PDFPage[] = [{
            page: 1,
            text: data.text
        }];

        return {
            text: data.text,
            pageCount: data.numpages || 1,
            info: data.info,
            pages: pages,
        };
    } catch (error: any) {
        console.error("PDF Parsing Error:", error);

        // Provide structured error information
        if (error.message?.includes("Invalid PDF structure") || error.message?.includes("bad XRef")) {
            throw new Error("The uploaded file appears to be corrupted or is not a valid PDF");
        }

        if (error.message?.includes("password")) {
            throw new Error("PDF is password protected. Please upload an unprotected PDF");
        }

        if (error.message?.includes("compression")) {
            throw new Error("PDF uses unsupported compression. Please try re-saving the PDF");
        }

        throw new Error(`Failed to parse PDF: ${error.message || "Unknown error"}`);
    }
}
