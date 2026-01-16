// src/server/multi-role/multi-role-analyzer.ts
// Main Multi-Role Analysis Orchestrator

import { detectRole, type RoleDetectionResult } from './role-detector';
import { runSelfTest, type SelfTestResult } from './self-test';
import { generateExamQuestions, generateMCQBank, generateFlashcards } from './exam-question-generator';
import { validateOutput, type MultiRoleAnalysisOutput } from './output-schema';
import { analyzeAdvancedPDF } from '../advanced-pdf-analyzer';

/**
 * Main entry point for multi-role analysis
 */
export async function analyzeWithMultiRole(
    userAction: string,
    userRole: string,
    pdfContext: string
): Promise<MultiRoleAnalysisOutput> {
    const startTime = Date.now();

    // Step 1: Run self-test
    const selfTest = await runSelfTest();
    if (selfTest.status === 'FAIL') {
        return {
            self_test_result: 'FAIL',
            processing_notes: {
                role_chain: [],
                self_test_errors: selfTest.errors,
                ocr_pages: [],
                ambiguities: ['Self-test failed - system not ready for production'],
                confidence_by_section: []
            },
            mode_detected: 'Student',
            action_selected: userAction,
            metadata: {
                title: null,
                authors: [],
                pages: 0,
                language: null,
                detected_domain: 'unknown',
                analysis_time_seconds: (Date.now() - startTime) / 1000
            },
            document_tree: [],
            topics: [],
            summary: {
                evidence_examples: [],
                confidence_score: 0
            },
            export_paths: {
                pptx: null,
                csv: null,
                json: ''
            }
        };
    }

    // Step 2: Detect role
    const roleDetection = detectRole(userAction, userRole, pdfContext);

    // Step 3: Run advanced PDF analysis
    const estimatedPageCount = Math.max(1, Math.ceil(pdfContext.length / 3000));
    const analysis = await analyzeAdvancedPDF(pdfContext, estimatedPageCount);

    // Step 4: Generate exam questions (if student mode)
    let questions = undefined;
    let mcq_bank = undefined;
    let flashcards = undefined;

    if (roleDetection.mode_detected === 'Student') {
        // Convert StudyTopic to Topic format
        const topicsWithConfidence = analysis.topics.map(t => ({
            ...t,
            confidence: 0.9 // Add confidence field
        }));

        questions = generateExamQuestions(topicsWithConfidence, analysis.outline, pdfContext);
        mcq_bank = generateMCQBank(topicsWithConfidence);
        flashcards = generateFlashcards(topicsWithConfidence);
    }

    // Step 5: Build output
    const output: MultiRoleAnalysisOutput = {
        self_test_result: 'PASS',
        processing_notes: {
            role_chain: [{
                role: roleDetection.primaryRole,
                confidence: roleDetection.confidence,
                rationale: roleDetection.rationale
            }],
            self_test_errors: [],
            ocr_pages: [],
            ambiguities: [],
            confidence_by_section: analysis.outline.map(section => ({
                section_title: section.title,
                confidence: 0.9
            }))
        },
        mode_detected: roleDetection.mode_detected,
        action_selected: roleDetection.action_selected,
        metadata: {
            ...analysis.metadata,
            detected_domain: roleDetection.mode_detected === 'Student' ? 'academic' : 'business'
        },
        document_tree: analysis.outline,
        topics: analysis.topics.map(t => ({
            ...t,
            confidence: 0.9
        })),
        summary: {
            exam_summary: analysis.exam_summary.text,
            evidence_examples: analysis.exam_summary.evidence_examples,
            confidence_score: analysis.exam_summary.confidence_score
        },
        questions,
        export_paths: {
            pptx: null,
            csv: null,
            json: `analysis_${Date.now()}.json`
        }
    };

    // Add optional fields for student mode
    if (mcq_bank && flashcards) {
        (output as any).optional = {
            mcq_bank,
            flashcards
        };
    }

    // Step 6: Validate output
    const validation = validateOutput(output);
    if (!validation.valid) {
        output.processing_notes.ambiguities.push(...validation.errors);
    }

    return output;
}
