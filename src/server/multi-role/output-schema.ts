// src/server/multi-role/output-schema.ts
// Structured JSON Output Schema for Multi-Role Analysis

export interface MultiRoleAnalysisOutput {
    // Self-test results
    self_test_result: 'PASS' | 'FAIL';

    // Processing metadata
    processing_notes: {
        role_chain: RoleChainEntry[];
        self_test_errors: SelfTestError[];
        ocr_pages: number[];
        ambiguities: string[];
        confidence_by_section: SectionConfidence[];
    };

    // Detection results
    mode_detected: 'Student' | 'WorkingProfessional' | 'System';
    action_selected: string;

    // Document metadata
    metadata: {
        title: string | null;
        authors: string[];
        pages: number;
        language: string | null;
        detected_domain: string;
        analysis_time_seconds: number;
    };

    // Document structure
    document_tree: DocumentSection[];

    // Core analysis results
    topics: Topic[];
    summary: Summary;
    questions?: ExamQuestion[];

    // Professional mode specific
    structured_data?: {
        tables: Table[];
        kpis: KPI[];
    };
    visualizations?: Visualization[];

    // Export paths
    export_paths: {
        pptx: string | null;
        csv: string | null;
        json: string;
    };
}

export interface RoleChainEntry {
    role: string;
    confidence: number;
    rationale: string;
}

export interface SelfTestError {
    test_name: string;
    error_message: string;
    remediation_steps: string[];
}

export interface SectionConfidence {
    section_title: string;
    confidence: number;
}

export interface DocumentSection {
    title: string;
    start_page: number;
    end_page: number;
    summary: string;
    keywords: string[];
    pseudocode_excerpt?: string;
}

export interface Topic {
    topic: string;
    importance_rank: number;
    time_estimate_minutes: number;
    associated_pages: number[];
    confidence: number;
}

export interface Summary {
    exam_summary?: string;
    executive_brief?: string;
    evidence_examples: EvidenceQuote[];
    confidence_score: number;
}

export interface EvidenceQuote {
    quote: string; // ≤25 words
    page: number;
}

export interface ExamQuestion {
    question_text: string;
    type: 'long-answer' | 'short-answer' | 'problem' | 'mcq';
    expected_answer_outline: string[];
    source_pages: number[];
    marks: number;
    difficulty: 'easy' | 'medium' | 'hard';
}

export interface Table {
    title: string;
    headers: string[];
    rows: string[][];
    source_pages: number[];
}

export interface KPI {
    name: string;
    value: string;
    change?: string;
    source_page: number;
}

export interface Visualization {
    type: 'pie' | 'bar' | 'line' | 'table' | 'flowchart';
    title: string;
    data: any;
    source_pages: number[];
}

/**
 * Validate output against schema
 */
export function validateOutput(output: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Required fields
    if (!output.self_test_result) errors.push('Missing self_test_result');
    if (!output.processing_notes) errors.push('Missing processing_notes');
    if (!output.mode_detected) errors.push('Missing mode_detected');
    if (!output.metadata) errors.push('Missing metadata');
    if (!output.topics) errors.push('Missing topics');

    // Topics validation
    if (output.topics) {
        output.topics.forEach((topic: Topic, i: number) => {
            // Check for single-word topics (unless acronym)
            const words = topic.topic.split(' ');
            if (words.length === 1 && topic.topic.length > 3 && !/^[A-Z]{2,5}$/.test(topic.topic)) {
                errors.push(`Topic ${i + 1} is a single word: "${topic.topic}" - should be multi-word phrase`);
            }

            // Check for source pages
            if (!topic.associated_pages || topic.associated_pages.length === 0) {
                errors.push(`Topic ${i + 1} missing associated_pages`);
            }
        });
    }

    // Evidence quotes validation
    if (output.summary?.evidence_examples) {
        output.summary.evidence_examples.forEach((ev: EvidenceQuote, i: number) => {
            const wordCount = ev.quote.split(' ').length;
            if (wordCount > 25) {
                errors.push(`Evidence quote ${i + 1} exceeds 25 words (${wordCount} words)`);
            }
        });
    }

    return {
        valid: errors.length === 0,
        errors
    };
}
