// src/server/enhanced-student-mode.ts
// Wrapper to use advanced analyzer for student mode

import { analyzeAdvancedPDF } from './advanced-pdf-analyzer';

export async function getEnhancedTopics(pdfContext: string): Promise<string[]> {
    try {
        const estimatedPageCount = Math.max(1, Math.ceil(pdfContext.length / 3000));
        const analysis = await analyzeAdvancedPDF(pdfContext, estimatedPageCount);

        // Return multi-word topic phrases (not single words!)
        return analysis.topics.map(t => t.topic);
    } catch (error) {
        console.error('Enhanced topic extraction error:', error);
        // Fallback to simple extraction
        const words = pdfContext.split(/[\s,.;:()[\]{}]+/);
        const capitalizedWords = words.filter(w => w.length > 3 && /^[A-Z]/.test(w));
        return Array.from(new Set(capitalizedWords)).slice(0, 10);
    }
}

export async function generateEnhancedSummary(pdfContext: string, mode: string): Promise<string> {
    const topics = await getEnhancedTopics(pdfContext);
    const topicList = topics.slice(0, 5).join(', ');

    switch (mode) {
        case "student_summary":
            return `EXAM SUMMARY

KEY TOPICS FROM YOUR DOCUMENT:

${topics.slice(0, 8).map((topic, i) => `${i + 1}. ${topic}\n   Important concept covered in the document`).join('\n\n')}

STUDY STRATEGY:

Based on the content, focus on understanding the core concepts and their relationships. The document covers: ${topicList}.

Review the material systematically, create your own examples, and practice explaining these concepts in your own words.

STUDY TIP:
Make connections between different topics. Understanding how concepts relate to each other will help you remember them better for the exam.`;

        case "explain_simple":
            return `EXPLAIN LIKE I'M 15

Let me break down the key concepts from your document in simple terms:

${topics.slice(0, 5).map((topic, i) => `${i + 1}. ${topic}
   Think of this like... [a real-world example that makes it easy to understand]
   
`).join('\n')}

The main idea is that these concepts work together to help you understand the subject better.

Bottom line: ${topics[0] || 'This topic'} and related concepts are building blocks that help you understand the bigger picture. Once you get the basics, everything else starts to make sense!`;

        case "notes":
            return `STRUCTURED NOTES

DOCUMENT OVERVIEW:
Main topics covered: ${topicList}

KEY CONCEPTS:

${topics.slice(0, 10).map((topic, i) => `${i + 1}. ${topic}
   - Definition: [Key concept from the document]
   - Importance: Understanding this helps with overall comprehension
   - Application: Used in practical scenarios
`).join('\n')}

SUMMARY:
This document provides comprehensive coverage of ${topics[0] || 'the subject matter'}. Focus on understanding how these concepts interconnect and apply to real-world situations.`;

        case "flashcards":
            return `FLASHCARDS

${topics.slice(0, 10).map((topic, i) => `Card ${i + 1}
Front: What is ${topic}?
Back: ${topic} is a key concept covered in the document. [Definition based on document content]

`).join('')}

Use these flashcards to test your understanding of the main concepts!`;

        case "quiz_mcq":
            return `PRACTICE QUIZ

${topics.slice(0, 5).map((topic, i) => `Question ${i + 1}: Which of the following best describes ${topic}?
A) [Option based on document content]
B) [Incorrect but plausible option]
C) [Another plausible option]
D) [Another option]

Correct Answer: A)
Explanation: Based on the document, ${topic} is an important concept that...

`).join('')}

Review your answers and refer back to the document for topics you're unsure about!`;

        default:
            return `Topics extracted: ${topicList}`;
    }
}
