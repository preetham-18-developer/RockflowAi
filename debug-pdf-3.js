const fs = require('fs');
const path = require('path');
const pdfLib = require('pdf-parse');

const filePath = path.join(process.cwd(), 'sample_pdfs', 'Student_Lecture_Notes.pdf');
const buffer = fs.readFileSync(filePath);

// We suspect pdfLib.PDFParse is the function because pdfLib is an object
// Or maybe pdfLib itself is not the function.
// Let's try calling pdfLib(buffer) inside a try catch, and pdfLib.PDFParse(buffer)

async function test() {
    console.log('Testing pdf-parse...');

    // Test 1: Standard call
    try {
        const data = await pdfLib(buffer);
        console.log('SUCCESS with standard call!');
        console.log('Text preview:', data.text.substring(0, 50));
        return;
    } catch (e) {
        console.log('Standard call failed:', e.message);
    }

    // Test 2: .PDFParse property
    if (pdfLib.PDFParse) {
        try {
            // Note: pdf-parse usually takes (buffer, options), maybe this property works differently?
            // Or maybe it IS the main function just exposed as a property too?
            const data = await pdfLib.PDFParse(buffer);
            console.log('SUCCESS with .PDFParse()!');
            console.log('Text preview:', data.text.substring(0, 50));
            return;
        } catch (e) {
            console.log('.PDFParse call failed:', e.message);
        }
    }

    // Test 3: Maybe it is a class?
    try {
        const parser = new pdfLib.PDFParse();
        console.log('Instantiated PDFParse class');
    } catch (e) {
        console.log('New PDFParse failed', e.message);
    }
}

test();
