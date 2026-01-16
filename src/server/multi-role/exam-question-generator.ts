// src/server/multi-role/exam-question-generator.ts
// Exam Question Generation for Student Mode

import type { ExamQuestion, Topic, DocumentSection } from './output-schema';

/**
 * Generate 5 exam questions from document analysis
 */
export function generateExamQuestions(
    topics: Topic[],
    sections: DocumentSection[],
    pdfText: string
): ExamQuestion[] {
    const questions: ExamQuestion[] = [];

    // QUESTION 1: Long Answer (10-12 marks) - Most important topic
    if (topics.length > 0) {
        const mainTopic = topics[0];
        questions.push({
            question_text: `Explain ${mainTopic.topic} in detail with examples.`,
            type: 'long-answer',
            expected_answer_outline: [
                `Definition of ${mainTopic.topic}`,
                'Key characteristics and properties',
                'Real-world examples and applications',
                'Advantages and limitations',
                'Relationship to other concepts'
            ],
            source_pages: mainTopic.associated_pages,
            marks: 10,
            difficulty: 'medium'
        });
    }

    // QUESTION 2: Short Answer (4-6 marks) - Second topic
    if (topics.length > 1) {
        const secondTopic = topics[1];
        questions.push({
            question_text: `What is ${secondTopic.topic}? Explain briefly.`,
            type: 'short-answer',
            expected_answer_outline: [
                `Definition of ${secondTopic.topic}`,
                'Key points',
                'Simple example'
            ],
            source_pages: secondTopic.associated_pages,
            marks: 5,
            difficulty: 'easy'
        });
    }

    // QUESTION 3: Short Answer (4-6 marks) - Third topic
    if (topics.length > 2) {
        const thirdTopic = topics[2];
        questions.push({
            question_text: `Describe the main features of ${thirdTopic.topic}.`,
            type: 'short-answer',
            expected_answer_outline: [
                'Feature 1',
                'Feature 2',
                'Feature 3',
                'Practical application'
            ],
            source_pages: thirdTopic.associated_pages,
            marks: 6,
            difficulty: 'medium'
        });
    }

    // QUESTION 4: Problem Solving (8-10 marks)
    if (topics.length > 0) {
        questions.push({
            question_text: `Write a program/solution to demonstrate ${topics[0].topic}.`,
            type: 'problem',
            expected_answer_outline: [
                'Problem analysis',
                'Algorithm/approach',
                'Step-by-step implementation',
                'Test cases and verification',
                'Time/space complexity analysis'
            ],
            source_pages: topics[0].associated_pages,
            marks: 8,
            difficulty: 'hard'
        });
    }

    // QUESTION 5: MCQ (2-4 marks)
    if (topics.length > 1) {
        questions.push({
            question_text: `Which of the following best describes ${topics[1].topic}?`,
            type: 'mcq',
            expected_answer_outline: [
                'Option A: Correct definition',
                'Option B: Incorrect but plausible',
                'Option C: Related but different concept',
                'Option D: Clearly incorrect',
                'Correct Answer: A'
            ],
            source_pages: topics[1].associated_pages,
            marks: 2,
            difficulty: 'easy'
        });
    }

    return questions;
}

/**
 * Generate MCQ bank (10 questions)
 */
export function generateMCQBank(topics: Topic[]): Array<{
    question_text: string;
    options: string[];
    correct_option: string;
    source_pages: number[];
}> {
    const mcqs = [];

    for (let i = 0; i < Math.min(10, topics.length); i++) {
        const topic = topics[i];
        mcqs.push({
            question_text: `What is the primary purpose of ${topic.topic}?`,
            options: [
                `To implement ${topic.topic} functionality`,
                'To provide backward compatibility',
                'To optimize performance',
                'To simplify syntax'
            ],
            correct_option: 'A',
            source_pages: topic.associated_pages
        });
    }

    return mcqs;
}

/**
 * Generate flashcards (10 cards)
 */
export function generateFlashcards(topics: Topic[]): Array<{
    q: string;
    a: string;
    source_page: number;
}> {
    const flashcards = [];

    for (let i = 0; i < Math.min(10, topics.length); i++) {
        const topic = topics[i];
        flashcards.push({
            q: `What is ${topic.topic}?`,
            a: `${topic.topic} is a fundamental concept in the subject. It involves [key definition from document].`,
            source_page: topic.associated_pages[0] || 1
        });
    }

    return flashcards;
}
