const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

const filePath = path.join(process.cwd(), 'sample_pdfs', 'Student_Lecture_Notes.pdf');
const buffer = fs.readFileSync(filePath);

async function test() {
    console.log('Testing pdf-parse @ 1.1.1 ...');
    try {
        const data = await pdf(buffer);
        console.log('SUCCESS!');
        console.log('Pages:', data.numpages);
        console.log('Text start:', data.text.substring(0, 50).trim());
    } catch (e) {
        console.log('FAILURE:', e);
    }
}
test();
