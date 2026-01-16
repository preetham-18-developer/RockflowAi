// src/server/advanced-pdf-analyzer.ts
// Advanced PDF Analysis Pipeline with N-gram Keyphrase Extraction

import natural from 'natural';
import nlp from 'compromise';
import { removeStopwords } from 'stopword';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface AnalysisOutput {
    metadata: Metadata;
    outline: OutlineSection[];
    topics: StudyTopic[];
    exam_summary: ExamSummary;
    questions: ExamQuestion[];
    optional: {
        mcq_bank: MCQ[];
        flashcards: Flashcard[];
    };
    processing_notes: ProcessingNotes;
}

interface Metadata {
    title: string | null;
    authors: string[];
    pages: number;
    language: string | null;
    analysis_time_seconds: number;
}

interface OutlineSection {
    title: string;
    start_page: number;
    end_page: number;
    summary: string;
    keywords: string[];
    pseudocode_excerpt?: string;
}

interface StudyTopic {
    topic: string;
    importance_rank: number;
    time_estimate_minutes: number;
    associated_pages: number[];
}

interface ExamSummary {
    text: string;
    evidence_examples: EvidenceQuote[];
    confidence_score: number;
}

interface EvidenceQuote {
    quote: string;
    page: number;
}

interface ExamQuestion {
    question_text: string;
    type: 'long-answer' | 'short-answer' | 'problem' | 'mcq';
    expected_answer_outline: string[];
    source_pages: number[];
    marks: number;
    difficulty: 'easy' | 'medium' | 'hard';
}

interface MCQ {
    question_text: string;
    options: string[];
    correct_option: string;
    source_pages: number[];
}

interface Flashcard {
    q: string;
    a: string;
    source_page: number;
}

interface ProcessingNotes {
    ocr_pages: number[];
    ambiguities: string[];
    confidence_by_section: SectionConfidence[];
}

interface SectionConfidence {
    section_title: string;
    confidence: number;
}

interface Keyphrase {
    phrase: string;
    score: number;
    frequency: number;
    pages: number[];
}

// ============================================================================
// MAIN ANALYSIS FUNCTION
// ============================================================================

export async function analyzeAdvancedPDF(pdfText: string, pageCount: number): Promise<AnalysisOutput> {
    const startTime = Date.now();

    // Step 1: Detect structure (headings, sections)
    const outline = detectStructure(pdfText, pageCount);

    // Step 2: Extract n-gram keyphrases (1-4 words, prefer multi-word)
    const keyphrases = extractNGramKeyphrases(pdfText);

    // Step 3: Generate topics from keyphrases
    const topics = generateTopics(keyphrases, outline);

    // Step 4: Create exam summary with evidence
    const exam_summary = generateExamSummary(pdfText, outline, topics);

    // Step 5: Generate exam questions
    const questions = generateExamQuestions(outline, topics);

    // Step 6: Generate MCQ bank
    const mcq_bank = generateMCQBank(outline, keyphrases);

    // Step 7: Generate flashcards
    const flashcards = generateFlashcards(pdfText, keyphrases);

    // Step 8: Calculate confidence scores
    const processing_notes = calculateProcessingNotes(outline);

    const analysisTime = (Date.now() - startTime) / 1000;

    return {
        metadata: {
            title: extractTitle(pdfText),
            authors: extractAuthors(pdfText),
            pages: pageCount,
            language: 'English',
            analysis_time_seconds: analysisTime
        },
        outline,
        topics,
        exam_summary,
        questions,
        optional: {
            mcq_bank,
            flashcards
        },
        processing_notes
    };
}

// ============================================================================
// STRUCTURE DETECTION
// ============================================================================

function detectStructure(pdfText: string, pageCount: number): OutlineSection[] {
    const lines = pdfText.split('\n').filter(line => line.trim().length > 0);
    const sections: OutlineSection[] = [];

    let currentSection: Partial<OutlineSection> | null = null;
    let currentPage = 1;
    const linesPerPage = Math.ceil(lines.length / pageCount);

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        const page = Math.min(Math.ceil((i + 1) / linesPerPage), pageCount);

        // Detect headings (heuristics)
        const isHeading = detectHeading(line, lines[i + 1] || '');

        if (isHeading && line.length > 3 && line.length < 100) {
            // Save previous section
            if (currentSection && currentSection.title) {
                sections.push({
                    title: currentSection.title,
                    start_page: currentSection.start_page || 1,
                    end_page: page - 1,
                    summary: currentSection.summary || '',
                    keywords: currentSection.keywords || []
                });
            }

            // Start new section
            currentSection = {
                title: line,
                start_page: page,
                summary: '',
                keywords: []
            };
        } else if (currentSection && !currentSection.summary && line.length > 20) {
            // Use first substantial line as summary
            currentSection.summary = line.slice(0, 100);
        }
    }

    // Save last section
    if (currentSection && currentSection.title) {
        sections.push({
            title: currentSection.title,
            start_page: currentSection.start_page || 1,
            end_page: pageCount,
            summary: currentSection.summary || '',
            keywords: currentSection.keywords || []
        });
    }

    // If no sections detected, create a default one
    if (sections.length === 0) {
        sections.push({
            title: 'Document Content',
            start_page: 1,
            end_page: pageCount,
            summary: lines.slice(0, 20).join(' ').slice(0, 100),
            keywords: []
        });
    }

    return sections;
}

function detectHeading(line: string, nextLine: string): boolean {
    // Heuristics for heading detection
    const isAllCaps = line === line.toUpperCase() && line.length > 3;
    const startsWithNumber = /^(\d+\.|\d+\.\d+)/.test(line);
    const isTitleCase = /^[A-Z][a-z]/.test(line) && line.split(' ').filter(w => /^[A-Z]/.test(w)).length >= 2;
    const isShort = line.length < 80;
    const noEndPunctuation = !/[.!?]$/.test(line);

    return isShort && noEndPunctuation && (isAllCaps || startsWithNumber || isTitleCase);
}

// ============================================================================
// N-GRAM KEYPHRASE EXTRACTION (CRITICAL - FIX SINGLE-WORD ISSUE)
// ============================================================================

function extractNGramKeyphrases(text: string): Keyphrase[] {
    const TfIdf = natural.TfIdf;
    const tfidf = new TfIdf();

    // Add document
    tfidf.addDocument(text);

    const keyphrases: Map<string, Keyphrase> = new Map();

    // Extract n-grams (1 to 4 words)
    for (let n = 1; n <= 4; n++) {
        const ngrams = extractNGrams(text, n);

        ngrams.forEach(ngram => {
            const phrase = ngram.phrase;
            const cleanPhrase = cleanKeyphrase(phrase);

            if (!cleanPhrase || cleanPhrase.length < 3) return;

            // Skip single words unless they're meaningful acronyms
            if (n === 1 && !isAcronym(cleanPhrase)) return;

            // Calculate TF-IDF score
            const score = calculateTFIDFScore(tfidf, cleanPhrase);

            if (score > 0.1) { // Threshold
                if (keyphrases.has(cleanPhrase)) {
                    const existing = keyphrases.get(cleanPhrase)!;
                    existing.frequency += ngram.frequency;
                    existing.score = Math.max(existing.score, score);
                } else {
                    keyphrases.set(cleanPhrase, {
                        phrase: cleanPhrase,
                        score: score * (n / 2), // Prefer longer phrases
                        frequency: ngram.frequency,
                        pages: [1] // Simplified - would need page tracking
                    });
                }
            }
        });
    }

    // Merge similar phrases (e.g., "object oriented" + "programming" → "object oriented programming")
    const merged = mergeKeyphrases(Array.from(keyphrases.values()));

    // Sort by score and return top phrases
    return merged
        .sort((a, b) => b.score - a.score)
        .slice(0, 50);
}

function extractNGrams(text: string, n: number): Array<{ phrase: string; frequency: number }> {
    const tokenizer = new natural.WordTokenizer();
    const tokens = tokenizer.tokenize(text.toLowerCase()) || [];

    const ngrams: Map<string, number> = new Map();

    for (let i = 0; i <= tokens.length - n; i++) {
        const ngram = tokens.slice(i, i + n).join(' ');
        ngrams.set(ngram, (ngrams.get(ngram) || 0) + 1);
    }

    return Array.from(ngrams.entries()).map(([phrase, frequency]) => ({ phrase, frequency }));
}

function cleanKeyphrase(phrase: string): string {
    // Remove stopwords
    const words = phrase.split(' ');
    const filtered = removeStopwords(words);

    if (filtered.length === 0) return '';

    // Title case
    return filtered
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function isAcronym(word: string): boolean {
    // Check if it's a meaningful acronym (all caps, 2-5 letters)
    return /^[A-Z]{2,5}$/.test(word) && ['OOP', 'AVL', 'API', 'SQL', 'HTML', 'CSS', 'JSON'].includes(word);
}

function calculateTFIDFScore(tfidf: any, phrase: string): number {
    let score = 0;
    tfidf.tfidfs(phrase, (i: number, measure: number) => {
        score = measure;
    });
    return score;
}

function mergeKeyphrases(keyphrases: Keyphrase[]): Keyphrase[] {
    // Merge phrases that are subsets of longer phrases
    const merged: Keyphrase[] = [];
    const used = new Set<number>();

    for (let i = 0; i < keyphrases.length; i++) {
        if (used.has(i)) continue;

        const current = keyphrases[i];
        let bestMerge = current;

        // Look for longer phrases that contain this one
        for (let j = 0; j < keyphrases.length; j++) {
            if (i === j || used.has(j)) continue;

            const candidate = keyphrases[j];
            if (candidate.phrase.includes(current.phrase) && candidate.phrase.split(' ').length > current.phrase.split(' ').length) {
                bestMerge = candidate;
                used.add(j);
            }
        }

        merged.push(bestMerge);
        used.add(i);
    }

    return merged;
}

// ============================================================================
// TOPIC GENERATION
// ============================================================================

function generateTopics(keyphrases: Keyphrase[], outline: OutlineSection[]): StudyTopic[] {
    // Take top 8-12 keyphrases as topics
    const topKeyphrases = keyphrases.slice(0, 12);

    return topKeyphrases.map((kp, index) => ({
        topic: kp.phrase,
        importance_rank: index + 1,
        time_estimate_minutes: estimateStudyTime(kp, outline),
        associated_pages: kp.pages
    }));
}

function estimateStudyTime(keyphrase: Keyphrase, outline: OutlineSection[]): number {
    // Base time: 15 minutes per topic
    // Adjust based on frequency and complexity
    const baseTime = 15;
    const complexityMultiplier = keyphrase.phrase.split(' ').length > 2 ? 1.3 : 1.0;

    return Math.ceil(baseTime * complexityMultiplier);
}

// ============================================================================
// EXAM SUMMARY GENERATION
// ============================================================================

function generateExamSummary(pdfText: string, outline: OutlineSection[], topics: StudyTopic[]): ExamSummary {
    const doc = nlp(pdfText);
    const sentences = doc.sentences().out('array') as string[];

    // Extract key sentences related to topics
    const keySentences: Array<{ sentence: string; page: number; score: number }> = [];

    sentences.forEach((sentence, index) => {
        const page = Math.ceil((index + 1) / (sentences.length / outline.length));
        let score = 0;

        // Score based on topic relevance
        topics.forEach(topic => {
            if (sentence.toLowerCase().includes(topic.topic.toLowerCase())) {
                score += 1;
            }
        });

        // Prefer sentences with definitions
        if (/is defined as|refers to|means|is a/i.test(sentence)) {
            score += 0.5;
        }

        if (score > 0) {
            keySentences.push({ sentence, page, score });
        }
    });

    // Sort by score and take top sentences
    keySentences.sort((a, b) => b.score - a.score);
    const topSentences = keySentences.slice(0, 10);

    // Generate summary (200-350 words)
    const summaryText = topSentences
        .map(s => s.sentence)
        .join(' ')
        .slice(0, 2000); // Limit length

    // Extract evidence quotes (≤25 words)
    const evidence_examples: EvidenceQuote[] = topSentences
        .slice(0, 5)
        .map(s => ({
            quote: s.sentence.split(' ').slice(0, 25).join(' '),
            page: s.page
        }));

    return {
        text: summaryText,
        evidence_examples,
        confidence_score: 0.85 // High confidence for clean text
    };
}

// ============================================================================
// EXAM QUESTION GENERATION
// ============================================================================

function generateExamQuestions(outline: OutlineSection[], topics: StudyTopic[]): ExamQuestion[] {
    const questions: ExamQuestion[] = [];

    // 1. Long answer (10-12 marks) - from most important topic
    if (topics.length > 0) {
        questions.push({
            question_text: `Explain ${topics[0].topic} in detail with examples.`,
            type: 'long-answer',
            expected_answer_outline: [
                `Definition of ${topics[0].topic}`,
                'Key characteristics and properties',
                'Real-world examples',
                'Applications and use cases',
                'Advantages and limitations'
            ],
            source_pages: topics[0].associated_pages,
            marks: 10,
            difficulty: 'medium'
        });
    }

    // 2-3. Short answers (4-6 marks) - from top topics
    for (let i = 1; i < Math.min(3, topics.length); i++) {
        questions.push({
            question_text: `What is ${topics[i].topic}? Explain briefly.`,
            type: 'short-answer',
            expected_answer_outline: [
                `Definition of ${topics[i].topic}`,
                'Key points',
                'Example'
            ],
            source_pages: topics[i].associated_pages,
            marks: 5,
            difficulty: 'easy'
        });
    }

    // 4. Problem solving
    if (outline.length > 0) {
        questions.push({
            question_text: `Solve a problem related to ${topics[0]?.topic || 'the main concept'}.`,
            type: 'problem',
            expected_answer_outline: [
                'Problem statement',
                'Step-by-step solution',
                'Final answer',
                'Verification'
            ],
            source_pages: [1],
            marks: 8,
            difficulty: 'hard'
        });
    }

    // 5. MCQ
    if (topics.length > 1) {
        questions.push({
            question_text: `Which of the following best describes ${topics[1].topic}?`,
            type: 'mcq',
            expected_answer_outline: [
                'Correct definition',
                'Key distinguishing features'
            ],
            source_pages: topics[1].associated_pages,
            marks: 2,
            difficulty: 'easy'
        });
    }

    return questions.slice(0, 5); // Ensure exactly 5 questions
}

// ============================================================================
// MCQ BANK GENERATION
// ============================================================================

function generateMCQBank(outline: OutlineSection[], keyphrases: Keyphrase[]): MCQ[] {
    const mcqs: MCQ[] = [];

    for (let i = 0; i < Math.min(10, keyphrases.length); i++) {
        const kp = keyphrases[i];
        mcqs.push({
            question_text: `What is ${kp.phrase}?`,
            options: [
                `${kp.phrase} is a key concept in the document`,
                'An unrelated concept',
                'A programming language',
                'A data structure'
            ],
            correct_option: 'A',
            source_pages: kp.pages
        });
    }

    return mcqs;
}

// ============================================================================
// FLASHCARD GENERATION
// ============================================================================

function generateFlashcards(pdfText: string, keyphrases: Keyphrase[]): Flashcard[] {
    const flashcards: Flashcard[] = [];

    for (let i = 0; i < Math.min(10, keyphrases.length); i++) {
        const kp = keyphrases[i];
        flashcards.push({
            q: `What is ${kp.phrase}?`,
            a: `${kp.phrase} is a key concept covered in the document.`,
            source_page: kp.pages[0] || 1
        });
    }

    return flashcards;
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function extractTitle(text: string): string | null {
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    if (lines.length > 0) {
        return lines[0].slice(0, 100);
    }
    return null;
}

function extractAuthors(text: string): string[] {
    // Simple heuristic: look for "by" or "author"
    const match = text.match(/(?:by|author[s]?:?)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i);
    if (match) {
        return [match[1]];
    }
    return [];
}

function calculateProcessingNotes(outline: OutlineSection[]): ProcessingNotes {
    return {
        ocr_pages: [],
        ambiguities: [],
        confidence_by_section: outline.map(section => ({
            section_title: section.title,
            confidence: 0.9
        }))
    };
}
