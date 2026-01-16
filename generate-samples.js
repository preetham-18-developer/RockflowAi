const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function createStudentPDF() {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        const dir = path.join(process.cwd(), 'sample_pdfs');
        if (!fs.existsSync(dir)) fs.mkdirSync(dir);

        const stream = fs.createWriteStream(path.join(dir, 'Student_Lecture_Notes.pdf'));
        doc.pipe(stream);

        // Title
        doc.fontSize(18).font('Helvetica-Bold')
            .text('OOPS (Object Oriented Programming Systems) – Core Lecture Notes', { align: 'left' });
        doc.moveDown();

        // 1. Introduction
        doc.fontSize(14).font('Helvetica-Bold').text('1. Introduction');
        doc.fontSize(12).font('Helvetica')
            .text('Object-Oriented Programming is a programming paradigm based on the concept of "objects."')
            .text('Objects contain data (attributes) and behavior (methods).');
        doc.moveDown();

        // 2. Four Pillars of OOP
        doc.fontSize(14).font('Helvetica-Bold').text('2. Four Pillars of OOP');
        doc.fontSize(12).font('Helvetica')
            .text('1) Encapsulation – wrapping data and methods together.')
            .text('2) Inheritance – acquiring properties from another class.')
            .text('3) Polymorphism – many forms; same method behaving differently.')
            .text('4) Abstraction – hiding unnecessary details.');
        doc.moveDown();

        // 3. Classes and Objects
        doc.fontSize(14).font('Helvetica-Bold').text('3. Classes and Objects');
        doc.fontSize(12).font('Helvetica')
            .text('A class is a blueprint; an object is an instance of that class.');
        doc.moveDown();

        // 4. Constructors
        doc.fontSize(14).font('Helvetica-Bold').text('4. Constructors');
        doc.fontSize(12).font('Helvetica')
            .text('Special methods used to initialize objects.')
            .text('Types: Default constructor, Parameterized constructor.');
        doc.moveDown();

        // 5. Access Modifiers
        doc.fontSize(14).font('Helvetica-Bold').text('5. Access Modifiers');
        doc.fontSize(12).font('Helvetica')
            .text('public, private, protected, default.');
        doc.moveDown();

        // 6. Real-World Example
        doc.fontSize(14).font('Helvetica-Bold').text('6. Real-World Example');
        doc.fontSize(12).font('Helvetica')
            .text('Class: Car')
            .text('Attributes: color, brand, speed')
            .text('Methods: start(), accelerate(), stop()');
        doc.moveDown();

        // 7. Summary
        doc.fontSize(14).font('Helvetica-Bold').text('7. Summary');
        doc.fontSize(12).font('Helvetica')
            .text('OOPS helps build modular, maintainable, scalable software.');

        doc.end();
        stream.on('finish', () => {
            console.log('✓ Created Student_Lecture_Notes.pdf');
            resolve();
        });
        stream.on('error', reject);
    });
}

function createProfessionalPDF() {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        const dir = path.join(process.cwd(), 'sample_pdfs');
        if (!fs.existsSync(dir)) fs.mkdirSync(dir);

        const stream = fs.createWriteStream(path.join(dir, 'Business_Report_Q1.pdf'));
        doc.pipe(stream);

        // Title
        doc.fontSize(18).font('Helvetica-Bold')
            .text('Q1 BUSINESS PERFORMANCE REPORT – 2025', { align: 'left' });
        doc.moveDown();

        // 1. Executive Summary
        doc.fontSize(14).font('Helvetica-Bold').text('1. Executive Summary');
        doc.fontSize(12).font('Helvetica')
            .text('Quarter 1 revenue increased by 18%. Customer retention improved from 88% to 93%.')
            .text('Operational cost decreased by 6% due to AI workflow automation.');
        doc.moveDown();

        // 2. Key Metrics
        doc.fontSize(14).font('Helvetica-Bold').text('2. Key Metrics');
        doc.fontSize(12).font('Helvetica')
            .text('- Total Revenue: $1.4M')
            .text('- New Clients: 41')
            .text('- Active Subscriptions: 685')
            .text('- CAC: $22.4')
            .text('- NPS Score: 64');
        doc.moveDown();

        // 3. Department Performance
        doc.fontSize(14).font('Helvetica-Bold').text('3. Department Performance');
        doc.fontSize(12).font('Helvetica')
            .text('Marketing: Strong lead generation (23% increase).')
            .text('Engineering: Reduced bug backlog by 31%.')
            .text('Support: Average resolution time dropped from 9 hours to 4.5 hours.');
        doc.moveDown();

        // 4. Risks
        doc.fontSize(14).font('Helvetica-Bold').text('4. Risks');
        doc.fontSize(12).font('Helvetica')
            .text('- Dependency on a single cloud provider')
            .text('- Rising security threats')
            .text('- Increasing competition in mid-market SaaS');
        doc.moveDown();

        // 5. Recommended Action Items
        doc.fontSize(14).font('Helvetica-Bold').text('5. Recommended Action Items');
        doc.fontSize(12).font('Helvetica')
            .text('1) Expand to a backup cloud vendor.')
            .text('2) Increase security testing cadence.')
            .text('3) Build competitive differentiation for Q2.');
        doc.moveDown();

        // 6. Closing
        doc.fontSize(14).font('Helvetica-Bold').text('6. Closing');
        doc.fontSize(12).font('Helvetica')
            .text('Q1 progress is strong, with clear opportunities for operational optimization.');

        doc.end();
        stream.on('finish', () => {
            console.log('✓ Created Business_Report_Q1.pdf');
            resolve();
        });
        stream.on('error', reject);
    });
}

(async () => {
    console.log('Generating PDFs with PDFKit (compatible with pdf-parse)...\n');
    await createStudentPDF();
    await createProfessionalPDF();
    console.log('\n✓ All sample PDFs generated successfully!');
})();
