// Test if pdf-parse can read PDFKit-generated PDFs
const fs = require('fs');
const path = require('path');
const pdf = require("pdf-parse");

async function testPDFParseWithPDFKit() {
    console.log('Testing pdf-parse with PDFKit-generated PDFs...\n');

    const studentPDF = path.join(process.cwd(), 'sample_pdfs', 'Student_Lecture_Notes.pdf');
    const businessPDF = path.join(process.cwd(), 'sample_pdfs', 'Business_Report_Q1.pdf');

    // Test Student PDF
    try {
        console.log('📄 Testing Student_Lecture_Notes.pdf...');
        const buffer1 = fs.readFileSync(studentPDF);
        const data1 = await pdf(buffer1);

        console.log('  ✓ Parsed successfully with pdf-parse!');
        console.log('  Pages:', data1.numpages);
        console.log('  Text length:', data1.text.length);
        console.log('  Contains "OOPS":', data1.text.includes('OOPS'));
        console.log('  Contains "Encapsulation":', data1.text.includes('Encapsulation'));
        console.log('\n  Text preview:');
        console.log('  ' + data1.text.substring(0, 200) + '...\n');
    } catch (error) {
        console.log('  ✗ Failed:', error.message);
        return false;
    }

    // Test Business PDF
    try {
        console.log('📄 Testing Business_Report_Q1.pdf...');
        const buffer2 = fs.readFileSync(businessPDF);
        const data2 = await pdf(buffer2);

        console.log('  ✓ Parsed successfully with pdf-parse!');
        console.log('  Pages:', data2.numpages);
        console.log('  Text length:', data2.text.length);
        console.log('  Contains "$1.4M":', data2.text.includes('$1.4M'));
        console.log('  Contains "18%":', data2.text.includes('18%'));
        console.log('\n  Text preview:');
        console.log('  ' + data2.text.substring(0, 200) + '...\n');
    } catch (error) {
        console.log('  ✗ Failed:', error.message);
        return false;
    }

    console.log('✓ SUCCESS! pdf-parse works with PDFKit-generated PDFs!\n');
    return true;
}

testPDFParseWithPDFKit().then(success => {
    process.exit(success ? 0 : 1);
});
