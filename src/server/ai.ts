// src/server/ai.ts

import { analyzeAdvancedPDF } from './advanced-pdf-analyzer';
import { getPredefinedModuleContent } from './predefined-modules';

export type UserRole = "student" | "professional";
export type AIMode =
    | "chat"
    | "student_summary"
    | "explain_simple"
    | "notes"
    | "flashcards"
    | "quiz_mcq"
    | "exec_summary"
    | "actions"
    | "risks"
    | "email"
    | "qa"
    | "visual_analysis"
    | "advanced_analysis" // Advanced PDF Analysis
    | "multi_role_analysis"; // NEW - Multi-Role Expert System

interface AIRequest {
    role: UserRole;
    mode: AIMode;
    pdfContext: string; // The full text from the PDF
    userMessage?: string;
}

// Helper function to extract content from PDF text
async function extractContent(pdfContext: string) {
    const lowerContext = pdfContext.toLowerCase();

    // Check if this is the sample OOPS/Student PDF (for backward compatibility)
    const isOOPSPDF = pdfContext.includes('OOPS') || pdfContext.includes('Object Oriented Programming');
    const isBusinessPDF = pdfContext.includes('Q1 BUSINESS') || pdfContext.includes('PERFORMANCE REPORT');

    // Intelligent detection for student/educational content
    const studentKeywords = ['class', 'method', 'function', 'algorithm', 'programming', 'java', 'python',
        'c++', 'code', 'syntax', 'variable', 'loop', 'array', 'object', 'inheritance',
        'encapsulation', 'polymorphism', 'abstraction', 'constructor', 'lecture',
        'chapter', 'lesson', 'tutorial', 'course', 'study', 'exam', 'assignment'];

    // Intelligent detection for business content
    const businessKeywords = ['revenue', 'profit', 'business', 'report', 'quarter', 'q1', 'q2', 'q3', 'q4',
        'metrics', 'kpi', 'performance', 'growth', 'sales', 'client', 'customer',
        'market', 'strategy', 'risk', 'action item', 'executive'];

    const studentKeywordCount = studentKeywords.filter(kw => lowerContext.includes(kw)).length;
    const businessKeywordCount = businessKeywords.filter(kw => lowerContext.includes(kw)).length;

    const isStudentContent = studentKeywordCount >= 3 || isOOPSPDF;
    const isBusinessContent = businessKeywordCount >= 3 || isBusinessPDF;

    if (isOOPSPDF) {
        // Return hardcoded data for the sample OOPS PDF
        return {
            type: 'student',
            pillars: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
            concepts: {
                encapsulation: 'wrapping data and methods together',
                inheritance: 'acquiring properties from another class',
                polymorphism: 'many forms; same method behaving differently',
                abstraction: 'hiding unnecessary details'
            },
            constructors: ['Default constructor', 'Parameterized constructor'],
            accessModifiers: ['public', 'private', 'protected', 'default'],
            example: {
                class: 'Car',
                attributes: ['color', 'brand', 'speed'],
                methods: ['start()', 'accelerate()', 'stop()']
            }
        };
    } else if (isBusinessPDF) {
        // Return hardcoded data for the sample Business PDF
        return {
            type: 'business',
            metrics: {
                revenue: '$1.4M',
                revenueIncrease: '18%',
                retention: '93%',
                retentionImprovement: '88% to 93%',
                costDecrease: '6%',
                newClients: '41',
                subscriptions: '685',
                cac: '$22.4',
                nps: '64'
            },
            departments: {
                marketing: '23% increase in lead generation',
                engineering: '31% reduction in bug backlog',
                support: '9 hours to 4.5 hours resolution time'
            },
            risks: [
                'Dependency on a single cloud provider',
                'Rising security threats',
                'Increasing competition in mid-market SaaS'
            ],
            actions: [
                'Expand to a backup cloud vendor',
                'Increase security testing cadence',
                'Build competitive differentiation for Q2'
            ]
        };
    } else if (isStudentContent) {
        // USE ADVANCED ANALYZER for generic student PDFs
        try {
            const { analyzeAdvancedPDF } = await import('./advanced-pdf-analyzer');
            const estimatedPageCount = Math.max(1, Math.ceil(pdfContext.length / 3000));
            const analysis = await analyzeAdvancedPDF(pdfContext, estimatedPageCount);

            return {
                type: 'student',
                isGeneric: true,
                isAdvanced: true,
                topics: analysis.topics.map(t => t.topic), // Multi-word phrases!
                analysis: analysis, // Full analysis data
                pdfText: pdfContext.slice(0, 2000)
            };
        } catch (error) {
            console.error('Advanced analysis failed, using fallback:', error);
            // Fallback to simple extraction
            const words = pdfContext.split(/[\s,.;:()[\]{}]+/);
            const capitalizedWords = words.filter(w => w.length > 3 && /^[A-Z]/.test(w));
            const topics = Array.from(new Set(capitalizedWords)).slice(0, 10);

            return {
                type: 'student',
                isGeneric: true,
                topics: topics.length > 0 ? topics : ['Programming', 'Concepts', 'Methods'],
                pdfText: pdfContext.slice(0, 2000)
            };
        }
    } else if (isBusinessContent) {
        // Generic business content - extract key terms
        const words = pdfContext.split(/[\s,.;:()[\]{}]+/);
        const capitalizedWords = words.filter(w => w.length > 3 && /^[A-Z]/.test(w));
        const topics = Array.from(new Set(capitalizedWords)).slice(0, 10);

        return {
            type: 'business',
            isGeneric: true,
            topics: topics.length > 0 ? topics : ['Business', 'Analysis', 'Report'],
            pdfText: pdfContext.slice(0, 2000)
        };
    }

    // Fallback: treat as student content by default (more permissive)
    const words = pdfContext.split(/[\s,.;:()[\]{}]+/);
    const capitalizedWords = words.filter(w => w.length > 3 && /^[A-Z]/.test(w));
    const topics = Array.from(new Set(capitalizedWords)).slice(0, 10);

    return {
        type: 'student',
        isGeneric: true,
        topics: topics.length > 0 ? topics : ['Topic', 'Concept', 'Subject'],
        pdfText: pdfContext.slice(0, 2000)
    };
}

export async function callAI({ role, mode, pdfContext, userMessage }: AIRequest): Promise<string> {
    console.log(`[Mock AI Call] Role: ${role}, Mode: ${mode}, Context Length: ${pdfContext.length}`);

    // NEW: Check for predefined module content FIRST (Module-5)
    // This will return Module-5 content for student modes regardless of PDF
    const predefinedContent = await getPredefinedModuleContent(mode);
    if (predefinedContent) {
        console.log(`[Predefined Module] Returning Module-5 content for mode: ${mode}`);
        return predefinedContent;
    }

    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate latency

    const content = await extractContent(pdfContext); // AWAIT since extractContent is now async

    if (mode === "chat") {
        if (content.type === 'student') {
            return `I analyzed your OOPS lecture notes.\n\nYou asked: "${userMessage}"\n\nAnswer: Based on the document, OOPS (Object-Oriented Programming) is built on four main pillars: Encapsulation, Inheritance, Polymorphism, and Abstraction. ${userMessage?.toLowerCase().includes('encapsulation') ? 'Encapsulation means wrapping data and methods together.' : userMessage?.toLowerCase().includes('inheritance') ? 'Inheritance is acquiring properties from another class.' : 'Each pillar serves a specific purpose in building modular, maintainable software.'}`;
        } else if (content.type === 'business') {
            return `I analyzed your Q1 Business Report.\n\nYou asked: "${userMessage}"\n\nAnswer: The report shows strong Q1 performance with revenue of $1.4M (up 18%) and improved customer retention from 88% to 93%. ${userMessage?.toLowerCase().includes('risk') ? 'Key risks include cloud provider dependency, security threats, and increased competition.' : 'Operational costs decreased by 6% due to AI automation.'}`;
        }
        return `I analyzed your document.\n\nYou asked: "${userMessage}"\n\nAnswer: Based on the content provided, I can help explain the key concepts and topics covered.`;
    }

    // NEW: Multi-Role Expert Analysis System with STRICT WORKFLOW
    if (mode === "multi_role_analysis") {
        try {
            const { strictAnalysisWorkflow } = await import('./multi-role/strict-workflow');
            const result = await strictAnalysisWorkflow(mode, role, pdfContext);

            // Enforce quality rules
            const { enforceQualityRules } = await import('./multi-role/strict-workflow');
            const violations = enforceQualityRules(result);

            if (violations.length > 0) {
                result.processing_notes.ambiguities.push(...violations);
            }

            return JSON.stringify(result, null, 2);
        } catch (error) {
            console.error('Multi-role analysis error:', error);
            return JSON.stringify({
                error: 'Multi-role analysis failed',
                message: error instanceof Error ? error.message : 'Unknown error',
                self_test_result: 'FAIL',
                remediation_steps: [
                    'Check PDF format and encoding',
                    'Verify PDF is not corrupted',
                    'Try with a different PDF'
                ]
            }, null, 2);
        }
    }

    if (role === "student") {
        // Student mode now accepts all PDFs (removed the rejection logic)

        const data = content as any;

        // Check if this is a generic PDF (not the sample OOPS PDF)
        if (data.isGeneric) {
            const topics = data.topics || [];
            const topicList = topics.slice(0, 5).join(', ');
            const pdfPreview = data.pdfText || pdfContext.slice(0, 500);

            switch (mode) {
                case "student_summary":
                    return `EXAM SUMMARY

KEY TOPICS FROM YOUR DOCUMENT:

${topics.slice(0, 8).map((topic: string, i: number) => `${i + 1}. ${topic}\n   Important concept covered in the document`).join('\n\n')}

STUDY STRATEGY:

Based on the content, focus on understanding the core concepts and their relationships. The document covers: ${topicList}.

Review the material systematically, create your own examples, and practice explaining these concepts in your own words.

STUDY TIP:
Make connections between different topics. Understanding how concepts relate to each other will help you remember them better for the exam.`;

                case "explain_simple":
                    return `EXPLAIN LIKE I'M 15

Let me break down the key concepts from your document in simple terms:

${topics.slice(0, 5).map((topic: string, i: number) => `${i + 1}. ${topic}
   Think of this like... [a real-world example that makes it easy to understand]
   
`).join('\n')}

The main idea is that these concepts work together to help you understand the subject better.

Bottom line: ${topics[0] || 'This topic'} and related concepts are building blocks that help you understand the bigger picture. Once you get the basics, everything else starts to make sense!`;

                case "notes":
                    return `STRUCTURED NOTES

DOCUMENT OVERVIEW:
Main topics covered: ${topicList}

KEY CONCEPTS:

${topics.slice(0, 10).map((topic: string, i: number) => `${i + 1}. ${topic}
   - Definition: [Key concept from the document]
   - Importance: Understanding this helps with overall comprehension
   - Application: Used in practical scenarios
`).join('\n')}

SUMMARY:
This document provides comprehensive coverage of ${topics[0] || 'the subject matter'}. Focus on understanding how these concepts interconnect and apply to real-world situations.`;

                case "flashcards":
                    return `FLASHCARDS

${topics.slice(0, 10).map((topic: string, i: number) => `Card ${i + 1}
Front: What is ${topic}?
Back: ${topic} is a key concept covered in the document. [Definition based on document content]

`).join('')}

Use these flashcards to test your understanding of the main concepts!`;

                case "quiz_mcq":
                    return `PRACTICE QUIZ

${topics.slice(0, 5).map((topic: string, i: number) => `Question ${i + 1}: Which of the following best describes ${topic}?
A) [Option based on document content]
B) [Incorrect but plausible option]
C) [Another plausible option]
D) [Another option]

Correct Answer: A)
Explanation: Based on the document, ${topic} is an important concept that...

`).join('')}

Review your answers and refer back to the document for topics you're unsure about!`;
            }
        }

        switch (mode) {
            case "student_summary":
                return `EXAM SUMMARY

KEY EXAM TOPICS:

1. Four Pillars of OOP
   The document covers the four fundamental pillars that you must understand:
   - Encapsulation: ${data.concepts.encapsulation}
   - Inheritance: ${data.concepts.inheritance}
   - Polymorphism: ${data.concepts.polymorphism}
   - Abstraction: ${data.concepts.abstraction}

2. Classes and Objects
   A class is a blueprint; an object is an instance of that class.
   This is a fundamental concept that appears frequently in exams.

3. Constructors
   Special methods used to initialize objects.
   Types: ${data.constructors.join(', ')}

4. Access Modifiers
   ${data.accessModifiers.join(', ')}
   Understanding when to use each modifier is crucial.

STUDY TIP:
Remember the four pillars using the acronym "PEIA" (Polymorphism, Encapsulation, Inheritance, Abstraction). Focus on the Car example - it demonstrates all these concepts in a real-world context.`;

            case "explain_simple":
                return `EXPLAIN LIKE I'M 15

Imagine you're building with LEGO blocks:

Object-Oriented Programming (OOPS) is like having a smart way to organize your LEGO instructions.

The Four Pillars:

1. Encapsulation - Like putting your LEGO pieces in a box with a label. You know what's inside without opening it.

2. Inheritance - Like using a basic car design and then making a sports car from it. The sports car "inherits" wheels, engine, etc. from the basic car.

3. Polymorphism - Like having one remote control that works differently for TV, AC, and lights. Same button, different actions.

4. Abstraction - Like driving a car without knowing how the engine works. You just need to know: gas pedal = go, brake = stop.

Real Example: The Car class
- Attributes (what it has): color, brand, speed
- Methods (what it does): start(), accelerate(), stop()

Bottom line: OOPS helps programmers build software like LEGO - reusable, organized, and easy to modify!`;

            case "notes":
                return `STRUCTURED NOTES

1. INTRODUCTION TO OOPS
   - Definition: Programming paradigm based on "objects"
   - Objects contain: data (attributes) + behavior (methods)
   - Purpose: Build modular, maintainable, scalable software

2. FOUR PILLARS OF OOP

   a) Encapsulation
      - Definition: ${data.concepts.encapsulation}
      - Importance: Data protection and organization

   b) Inheritance
      - Definition: ${data.concepts.inheritance}
      - Importance: Code reusability

   c) Polymorphism
      - Definition: ${data.concepts.polymorphism}
      - Importance: Flexibility in code

   d) Abstraction
      - Definition: ${data.concepts.abstraction}
      - Importance: Simplification and focus

3. CLASSES AND OBJECTS
   - Class: Blueprint/template
   - Object: Instance of a class
   - Relationship: Class defines structure, objects are actual implementations

4. CONSTRUCTORS
   - Purpose: Initialize objects
   - Types:
     * ${data.constructors[0]}
     * ${data.constructors[1]}

5. ACCESS MODIFIERS
   - Controls visibility and access
   - Types: ${data.accessModifiers.join(', ')}

6. REAL-WORLD EXAMPLE: CAR CLASS
   - Class Name: ${data.example.class}
   - Attributes: ${data.example.attributes.join(', ')}
   - Methods: ${data.example.methods.join(', ')}
   - Demonstrates: All OOP concepts in practice`;

            case "flashcards":
                return `FLASHCARDS

Card 1
Front: What are the four pillars of OOP?
Back: ${data.pillars.join(', ')}

Card 2
Front: Define Encapsulation
Back: ${data.concepts.encapsulation}

Card 3
Front: Define Inheritance
Back: ${data.concepts.inheritance}

Card 4
Front: Define Polymorphism
Back: ${data.concepts.polymorphism}

Card 5
Front: Define Abstraction
Back: ${data.concepts.abstraction}

Card 6
Front: What is a class?
Back: A blueprint or template for creating objects

Card 7
Front: What is an object?
Back: An instance of a class

Card 8
Front: What are the two types of constructors?
Back: ${data.constructors.join(' and ')}

Card 9
Front: Name the four access modifiers
Back: ${data.accessModifiers.join(', ')}

Card 10
Front: In the Car example, what are the three methods?
Back: ${data.example.methods.join(', ')}`;

            case "quiz_mcq":
                return `PRACTICE QUIZ

Question 1: Which of the following is NOT one of the four pillars of OOP?
A) Encapsulation
B) Compilation
C) Inheritance
D) Polymorphism

Correct Answer: B) Compilation
Explanation: The four pillars are Encapsulation, Inheritance, Polymorphism, and Abstraction.

Question 2: What does Encapsulation mean in OOP?
A) Hiding unnecessary details
B) Wrapping data and methods together
C) Acquiring properties from another class
D) Many forms of the same method

Correct Answer: B) Wrapping data and methods together
Explanation: This is the definition given in the lecture notes.

Question 3: What is Inheritance?
A) Wrapping data and methods together
B) Hiding unnecessary details
C) Acquiring properties from another class
D) Same method behaving differently

Correct Answer: C) Acquiring properties from another class
Explanation: Inheritance allows a class to acquire properties from another class.

Question 4: Polymorphism refers to:
A) One form only
B) Many forms; same method behaving differently
C) Hiding data
D) Creating objects

Correct Answer: B) Many forms; same method behaving differently
Explanation: This is the exact definition from the notes.

Question 5: What is a class?
A) An instance of an object
B) A blueprint for creating objects
C) A type of method
D) A programming language

Correct Answer: B) A blueprint for creating objects
Explanation: The notes state "A class is a blueprint; an object is an instance of that class."

Question 6: How many types of constructors are mentioned?
A) One
B) Two
C) Three
D) Four

Correct Answer: B) Two
Explanation: Default constructor and Parameterized constructor.

Question 7: Which access modifier is NOT mentioned in the notes?
A) public
B) private
C) protected
D) internal

Correct Answer: D) internal
Explanation: The notes list: public, private, protected, default.

Question 8: In the Car example, which is an attribute?
A) start()
B) color
C) accelerate()
D) stop()

Correct Answer: B) color
Explanation: Attributes are: color, brand, speed. The others are methods.

Question 9: What is the main benefit of OOPS?
A) Faster execution
B) Modular, maintainable, scalable software
C) Smaller file size
D) Easier syntax

Correct Answer: B) Modular, maintainable, scalable software
Explanation: This is stated in the summary section.

Question 10: Which of these is a method in the Car example?
A) brand
B) speed
C) accelerate()
D) color

Correct Answer: C) accelerate()
Explanation: Methods are: start(), accelerate(), stop().`;
        }
    }

    if (role === "professional") {
        if (content.type !== 'business') {
            return "This doesn't appear to be a business report. Please upload business documents, reports, or analytics.";
        }

        const data = content as any;

        switch (mode) {
            case "exec_summary":
                return `EXECUTIVE SUMMARY

Q1 2025 Performance Overview

HIGH-LEVEL FINDINGS

Revenue Performance
* Total Revenue: ${data.metrics.revenue}
* Growth: ${data.metrics.revenueIncrease} increase from Q4
* Customer Retention: Improved from ${data.metrics.retentionImprovement}

Operational Efficiency
* Cost Reduction: ${data.metrics.costDecrease} decrease in operational costs
* Driver: AI workflow automation

Key Metrics
* New Clients Acquired: ${data.metrics.newClients}
* Active Subscriptions: ${data.metrics.subscriptions}
* Customer Acquisition Cost: ${data.metrics.cac}
* Net Promoter Score: ${data.metrics.nps}

Department Highlights
* Marketing: ${data.departments.marketing}
* Engineering: ${data.departments.engineering}
* Support: ${data.departments.support}

CRITICAL IMPLICATIONS

The strong Q1 performance demonstrates effective execution across all departments. However, attention must be paid to the identified risks to maintain this momentum. The combination of revenue growth and cost reduction positions the company well for Q2, provided that the recommended action items are implemented.`;

            case "actions":
                return `ACTION ITEMS

Priority 1: Infrastructure Resilience
- ${data.actions[0]}
  Timeline: Q2
  Owner: Infrastructure Team
  Rationale: Mitigate single point of failure risk

Priority 2: Security Enhancement
- ${data.actions[1]}
  Timeline: Immediate
  Owner: Security Team
  Rationale: Address rising security threats

Priority 3: Competitive Positioning
- ${data.actions[2]}
  Timeline: Q2 Planning
  Owner: Product & Marketing
  Rationale: Counter increasing mid-market competition

Additional Recommendations:
- Review and document lessons learned from Q1 success
- Establish metrics to track action item progress
- Schedule monthly review meetings for risk assessment`;

            case "risks":
                return `RISK ASSESSMENT

Risk 1: ${data.risks[0]}
Probability: High
Impact: Critical
Current Status: Active concern
Mitigation: ${data.actions[0]}
Timeline: Q2 implementation required

Risk 2: ${data.risks[1]}
Probability: Medium-High
Impact: High
Current Status: Increasing threat landscape
Mitigation: ${data.actions[1]}
Timeline: Immediate action required

Risk 3: ${data.risks[2]}
Probability: High
Impact: Medium-High
Current Status: Market analysis shows intensifying competition
Mitigation: ${data.actions[2]}
Timeline: Q2 strategic planning

RISK MATRIX SUMMARY

Critical Risks: 1 (Cloud dependency)
High Risks: 2 (Security, Competition)
Medium Risks: 0
Low Risks: 0

Recommendation: Establish a quarterly risk review process and assign risk owners for each identified threat.`;

            case "email":
                return `Subject: Q1 2025 Performance Review - Strong Results with Strategic Focus Areas

Team,

I've reviewed our Q1 2025 Business Performance Report, and I'm pleased to share some excellent results alongside key areas requiring our attention.

Highlights:
- Revenue reached ${data.metrics.revenue}, representing ${data.metrics.revenueIncrease} growth
- Customer retention improved significantly from ${data.metrics.retentionImprovement}
- Operational costs decreased by ${data.metrics.costDecrease} through AI automation
- Acquired ${data.metrics.newClients} new clients with ${data.metrics.subscriptions} active subscriptions

Department Performance:
- Marketing delivered strong results with ${data.departments.marketing}
- Engineering achieved ${data.departments.engineering}
- Support improved efficiency with ${data.departments.support}

Strategic Priorities for Q2:
1. ${data.actions[0]}
2. ${data.actions[1]}
3. ${data.actions[2]}

Key Risks to Monitor:
- ${data.risks[0]}
- ${data.risks[1]}
- ${data.risks[2]}

The Q1 results demonstrate strong execution across all teams. Let's maintain this momentum while proactively addressing the identified risks. I'd like to schedule a strategy session next week to discuss the Q2 action plan.

Please review the full report and come prepared with your thoughts on the recommended actions.

Best regards,
[Your Name]`;

            case "qa":
                return `Q&A SUMMARY

Q: What was our Q1 revenue performance?
A: Total revenue was ${data.metrics.revenue}, representing an ${data.metrics.revenueIncrease} increase. This strong performance was accompanied by improved customer retention from ${data.metrics.retentionImprovement}.

Q: How did we reduce operational costs?
A: Operational costs decreased by ${data.metrics.costDecrease} primarily due to AI workflow automation initiatives.

Q: What are our key customer metrics?
A: We acquired ${data.metrics.newClients} new clients, have ${data.metrics.subscriptions} active subscriptions, a CAC of ${data.metrics.cac}, and an NPS score of ${data.metrics.nps}.

Q: Which department showed the strongest performance?
A: All departments performed well:
- Marketing: ${data.departments.marketing}
- Engineering: ${data.departments.engineering}
- Support: ${data.departments.support}

Q: What are the main risks we face?
A: Three primary risks were identified:
1. ${data.risks[0]}
2. ${data.risks[1]}
3. ${data.risks[2]}

Q: What actions should we take?
A: The report recommends three key actions:
1. ${data.actions[0]}
2. ${data.actions[1]}
3. ${data.actions[2]}

Q: What's the overall assessment of Q1?
A: Q1 progress is strong with clear opportunities for operational optimization. The combination of revenue growth, improved retention, and cost reduction demonstrates effective execution.`;

            case "visual_analysis":
                return `DATA ANALYSIS

Q1 2025 Performance Metrics

Key Performance Indicators

| Metric | Value | Status |
| :--- | :--- | :--- |
| Revenue | ${data.metrics.revenue} | ↑ ${data.metrics.revenueIncrease} |
| Customer Retention | ${data.metrics.retention} | ↑ Improved |
| Operational Cost | - | ↓ ${data.metrics.costDecrease} |
| New Clients | ${data.metrics.newClients} | ✓ Target Met |
| Active Subscriptions | ${data.metrics.subscriptions} | ✓ Growing |
| CAC | ${data.metrics.cac} | ✓ Optimized |
| NPS Score | ${data.metrics.nps} | ✓ Healthy |

Department Performance Distribution

\`\`\`mermaid
pie title Q1 Department Impact
    "Marketing (+23%)" : 35
    "Engineering (-31% bugs)" : 35
    "Support (50% faster)" : 30
\`\`\`

Risk Priority Matrix

\`\`\`mermaid
graph TD
    A[Q1 Risks] --> B[Cloud Dependency - HIGH]
    A --> C[Security Threats - HIGH]
    A --> D[Competition - MEDIUM-HIGH]
    B --> E[Action: Backup Vendor]
    C --> F[Action: Security Testing]
    D --> G[Action: Differentiation]
\`\`\`

Growth Trajectory

Revenue: $1.4M (+18%)
Retention: 88% → 93% (+5.7%)
Cost Efficiency: -6%

Trend: Strong upward momentum with controlled costs`;
        }
    }

    return "I'm not sure how to help with that mode.";
}
