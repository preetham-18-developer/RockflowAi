// Create simple PDFs using raw PDF structure that pdf-parse can handle
const fs = require('fs');
const path = require('path');

function createSimplePDF(title, content) {
    // Create a very basic PDF 1.4 structure
    // This is a minimal PDF that pdf-parse should be able to handle

    const lines = content.split('\n');
    const textContent = lines.map(line => `(${line}) Tj`).join('\n0 -15 Td\n');

    const pdf = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 5 0 R
>>
>>
>>
endobj

4 0 obj
<<
/Length ${textContent.length + 100}
>>
stream
BT
/F1 12 Tf
50 750 Td
${textContent}
ET
endstream
endobj

5 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj

xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000262 00000 n 
0000000${(400 + textContent.length).toString().padStart(3, '0')} 00000 n 
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
${500 + textContent.length}
%%EOF`;

    return Buffer.from(pdf, 'utf-8');
}

function createStudentPDF() {
    const content = `OOPS (Object Oriented Programming Systems) - Core Lecture Notes

1. Introduction
Object-Oriented Programming is a programming paradigm based on the concept of "objects."
Objects contain data (attributes) and behavior (methods).

2. Four Pillars of OOP
1) Encapsulation - wrapping data and methods together.
2) Inheritance - acquiring properties from another class.
3) Polymorphism - many forms; same method behaving differently.
4) Abstraction - hiding unnecessary details.

3. Classes and Objects
A class is a blueprint; an object is an instance of that class.

4. Constructors
Special methods used to initialize objects.
Types: Default constructor, Parameterized constructor.

5. Access Modifiers
public, private, protected, default.

6. Real-World Example
Class: Car
Attributes: color, brand, speed
Methods: start(), accelerate(), stop()

7. Summary
OOPS helps build modular, maintainable, scalable software.`;

    const pdfBuffer = createSimplePDF('Student Lecture Notes', content);
    const dir = path.join(process.cwd(), 'sample_pdfs');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'Student_Lecture_Notes.pdf'), pdfBuffer);
    console.log('✓ Created Student_Lecture_Notes.pdf (simple format)');
}

function createProfessionalPDF() {
    const content = `Q1 BUSINESS PERFORMANCE REPORT - 2025

1. Executive Summary
Quarter 1 revenue increased by 18%. Customer retention improved from 88% to 93%.
Operational cost decreased by 6% due to AI workflow automation.

2. Key Metrics
- Total Revenue: $1.4M
- New Clients: 41
- Active Subscriptions: 685
- CAC: $22.4
- NPS Score: 64

3. Department Performance
Marketing: Strong lead generation (23% increase).
Engineering: Reduced bug backlog by 31%.
Support: Average resolution time dropped from 9 hours to 4.5 hours.

4. Risks
- Dependency on a single cloud provider
- Rising security threats
- Increasing competition in mid-market SaaS

5. Recommended Action Items
1) Expand to a backup cloud vendor.
2) Increase security testing cadence.
3) Build competitive differentiation for Q2.

6. Closing
Q1 progress is strong, with clear opportunities for operational optimization.`;

    const pdfBuffer = createSimplePDF('Business Report Q1', content);
    const dir = path.join(process.cwd(), 'sample_pdfs');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'Business_Report_Q1.pdf'), pdfBuffer);
    console.log('✓ Created Business_Report_Q1.pdf (simple format)');
}

console.log('Generating compatible PDFs...\n');
createStudentPDF();
createProfessionalPDF();
console.log('\n✓ All PDFs generated successfully!');
