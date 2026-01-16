// src/server/multi-role/strict-workflow.ts
// STRICT WORKFLOW - ALWAYS START FROM THE BEGINNING

import { runSelfTest } from './self-test';
import { analyzeWithMultiRole } from './multi-role-analyzer';
import type { MultiRoleAnalysisOutput } from './output-schema';

/**
 * STEP 1: RESET - Start from the beginning
 * STEP 2: SELF-TESTS - Run internal validation
 * STEP 3-7: Only proceed if self-tests PASS
 */
export async function strictAnalysisWorkflow(
    userAction: string,
    userRole: string,
    pdfContext: string
): Promise<MultiRoleAnalysisOutput> {

    // ============================================
    // STEP 1: RESET (Start From the Beginning)
    // ============================================
    console.log('🔄 STEP 1: RESET - Starting from the beginning...');

    // Reset internal state
    let internalState = {
        selfTestPassed: false,
        modeDetected: null,
        roleChain: []
    };

    // Repeat internally: "I must start from the beginning."
    console.log('📝 Internal reminder: I must start from the beginning.');

    // ============================================
    // STEP 2: INTERNAL SELF-TESTS (REQUIRED)
    // ============================================
    console.log('🧪 STEP 2: Running internal self-tests...');

    const selfTestResult = await runSelfTest();

    if (selfTestResult.status === 'FAIL') {
        console.error('❌ SELF-TEST FAILED - STOPPING');

        return {
            self_test_result: 'FAIL',
            processing_notes: {
                role_chain: [],
                self_test_errors: selfTestResult.errors,
                ocr_pages: [],
                ambiguities: ['Self-test failed. System not ready for production.'],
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
                analysis_time_seconds: 0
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

    console.log('✅ SELF-TEST PASSED - Proceeding...');
    internalState.selfTestPassed = true;

    // ============================================
    // STEP 3-7: MULTI-ROLE EXPERT ENGINE
    // ============================================
    console.log('🎯 STEP 3-7: Running multi-role expert engine...');

    try {
        const result = await analyzeWithMultiRole(userAction, userRole, pdfContext);

        // Add self-test confirmation to processing notes
        result.processing_notes.self_test_errors = [];
        result.self_test_result = 'PASS';

        console.log('✅ Analysis complete!');
        console.log(`📊 Mode: ${result.mode_detected}`);
        console.log(`🎯 Action: ${result.action_selected}`);
        console.log(`📝 Topics: ${result.topics.length}`);
        console.log(`💯 Confidence: ${result.summary.confidence_score}`);

        return result;

    } catch (error) {
        console.error('❌ Analysis failed:', error);

        return {
            self_test_result: 'FAIL',
            processing_notes: {
                role_chain: [],
                self_test_errors: [{
                    test_name: 'Analysis Execution',
                    error_message: error instanceof Error ? error.message : 'Unknown error',
                    remediation_steps: [
                        'Check PDF format and encoding',
                        'Verify PDF is not corrupted',
                        'Try with a different PDF',
                        'Check system logs for details'
                    ]
                }],
                ocr_pages: [],
                ambiguities: ['Analysis failed during execution'],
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
                analysis_time_seconds: 0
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
}

/**
 * Quality rules enforcer
 */
export function enforceQualityRules(output: MultiRoleAnalysisOutput): string[] {
    const violations: string[] = [];

    // Rule 1: Always provide source_pages
    output.topics.forEach((topic, i) => {
        if (!topic.associated_pages || topic.associated_pages.length === 0) {
            violations.push(`Topic ${i + 1} missing source_pages`);
        }
    });

    // Rule 2: Always include confidence_score
    if (output.summary.confidence_score === undefined || output.summary.confidence_score === null) {
        violations.push('Missing summary confidence_score');
    }

    // Rule 3: Multi-word topics only (except acronyms)
    output.topics.forEach((topic, i) => {
        const words = topic.topic.split(' ');
        if (words.length === 1 && topic.topic.length > 3 && !/^[A-Z]{2,5}$/.test(topic.topic)) {
            violations.push(`Topic ${i + 1} is single-word: "${topic.topic}"`);
        }
    });

    // Rule 4: Evidence quotes ≤25 words
    output.summary.evidence_examples?.forEach((ev, i) => {
        const wordCount = ev.quote.split(' ').length;
        if (wordCount > 25) {
            violations.push(`Evidence quote ${i + 1} exceeds 25 words (${wordCount} words)`);
        }
    });

    return violations;
}
