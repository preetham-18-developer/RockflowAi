const pdf = require('pdf-parse');
console.log('Is PDFParse a function?', typeof pdf.PDFParse === 'function');
// Inspecting if the main entry point is actually usually the function but here it is an object.
// Maybe I should try: import * as pdf from 'pdf-parse'
