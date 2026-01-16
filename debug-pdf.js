const pdf = require('pdf-parse');
console.log('Type of pdf:', typeof pdf);
console.log('Is function?', typeof pdf === 'function');
console.log('Keys:', Object.keys(pdf));
console.log('Default export?', pdf.default);
if (pdf.default) {
    console.log('Type of default:', typeof pdf.default);
}
