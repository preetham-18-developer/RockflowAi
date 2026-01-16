# RoleFlow AI - Advanced PDF Intelligence Workspace

RoleFlow AI is a modern SaaS-style web application that helps Students and Professionals analyze PDFs using AI.

## Features

- **Role-Based Workflows**: Tailored tools for Students (Notes, Quizzes, Flashcards) and Professionals (Risk Analysis, Executive Summaries, Action Items).
- **PDF Workspace**: Upload, manage, and chat with PDF documents.
- **AI Intelligence**: Context-aware AI that extracts and uses actual PDF content (no hallucinations).
- **Modern UI**: Built with Next.js 16, Tailwind CSS, and a clean, responsive design.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (via Prisma ORM)
- **Auth**: NextAuth.js (v5)
- **PDF Engine**: pdfjs-dist (Server-side)
- **PDF Generation**: PDFKit (for sample PDFs)

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
Initialize the SQLite database and run migrations:
```bash
npx prisma migrate dev --name init
```

### 3. Generate Sample PDFs
Create the sample PDFs with exact content:
```bash
node generate-samples.js
```

This creates:
- `sample_pdfs/Student_Lecture_Notes.pdf` - Complete OOPS lecture notes
- `sample_pdfs/Business_Report_Q1.pdf` - Q1 2025 business performance report

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

### Automated Tests

Run automated validation for both modes:

```bash
# Test PDF parsing
node test-pdf-parsing.js

# Test Student mode content validation
node test-student-mode.js

# Test Professional mode content validation
node test-professional-mode.js
```

All tests must pass (exit code 0) for proper functionality.

### Manual Testing

#### Student Mode Workflow

1. Start dev server: `npm run dev`
2. Navigate to http://localhost:3000
3. Sign up with any email (e.g., `student@test.com`), choose "Student" role
4. Upload `sample_pdfs/Student_Lecture_Notes.pdf`
5. Test each AI tool:
   - **Summary**: Should mention 4 pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction)
   - **Explain Like I'm 15**: Should use simple analogies (LEGO blocks, remote control)
   - **Notes**: Should have structured sections (Introduction, Four Pillars, Constructors, etc.)
   - **Flashcards**: Should have 10 Q&A pairs about OOPS concepts
   - **Quiz**: Should have 10 questions about pillars, constructors, access modifiers, Car example
6. Verify:
   - All responses use actual PDF content
   - No markdown `#` symbols in output
   - No console errors in browser
   - No server errors in terminal

#### Professional Mode Workflow

1. Sign out, sign up with different email (e.g., `pro@test.com`), choose "Professional" role
2. Upload `sample_pdfs/Business_Report_Q1.pdf`
3. Test each AI tool:
   - **Executive Summary**: Should mention $1.4M revenue, 18% increase, 93% retention
   - **Action Items**: Should list 3 specific actions (cloud vendor, security testing, differentiation)
   - **Risks**: Should list 3 risks (cloud dependency, security threats, competition)
   - **Email**: Should draft email with Q1 metrics and action items
   - **Q&A**: Should answer questions using actual report data
   - **Visual Analysis**: Should show metrics table and mermaid diagrams
4. Verify:
   - All responses use actual PDF content
   - No generic/hallucinated data
   - No console errors in browser
   - No server errors in terminal

## Project Structure

- `src/app`: Application routes and pages
- `src/components`: Reusable UI components
- `src/server`: Server-side logic (AI, PDF parsing)
- `src/lib`: Utilities (DB client)
- `prisma/`: Database schema and migrations
- `sample_pdfs/`: Sample PDF files for testing

## Configuration

- The database is configured to use a local `dev.db` file in the `prisma` directory
- Authentication utilizes a mock implementation for demo purposes (any email/password works, new accounts are created automatically)
- **AI Integration**: The AI service (`src/server/ai.ts`) uses a **Mock Implementation** that extracts and uses actual PDF content. To use real AI (OpenAI/Gemini), update the `callAI` function with your API keys.

## Demo Accounts

You can sign up with any email:
- **Student Mode**: Select "Student" during onboarding
- **Professional Mode**: Select "Professional" during onboarding

## Sample PDFs

Two sample PDFs are included:

### Student_Lecture_Notes.pdf
Complete OOPS (Object-Oriented Programming) lecture notes covering:
- Four Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction
- Classes and Objects
- Constructors (Default and Parameterized)
- Access Modifiers (public, private, protected, default)
- Real-world Car class example

### Business_Report_Q1.pdf
Q1 2025 Business Performance Report with:
- Executive Summary (18% revenue increase, 93% retention)
- Key Metrics (Revenue $1.4M, 41 clients, 685 subscriptions, CAC $22.4, NPS 64)
- Department Performance (Marketing +23%, Engineering -31% bugs, Support 9h→4.5h)
- Risks (cloud dependency, security threats, competition)
- Action Items (backup vendor, security testing, competitive differentiation)

## Known Issues

### Production Build
The production build (`npm run build`) currently fails due to pdfjs-dist worker thread compatibility issues with Next.js 16. This is a known limitation and does not affect development mode functionality. The app works perfectly in development mode (`npm run dev`).

**Workaround**: Use development mode for testing and deployment. For production deployment, consider:
- Using a different PDF parsing library (e.g., pdf-parse with compatibility fixes)
- Deploying with `npm run dev` in a containerized environment
- Using Next.js 15 or earlier versions

## Development Workflow

1. Make changes to code
2. Test in development mode: `npm run dev`
3. Run automated tests: `node test-student-mode.js && node test-professional-mode.js`
4. Verify both Student and Professional modes work correctly
5. Check browser console and server logs for errors

## Contributing

When adding new features:
1. Update AI responses in `src/server/ai.ts` to use actual PDF content
2. Avoid markdown `#` symbols in AI output (user preference)
3. Ensure responses are deterministic and based on PDF text extraction
4. Add tests to validate new functionality
5. Update this README with new features

## License

MIT
