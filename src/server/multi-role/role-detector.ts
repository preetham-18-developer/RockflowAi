// src/server/multi-role/role-detector.ts
// Role Detection Engine for Multi-Role Expert Agent System

export enum SpecialistRole {
    NLP_PIPELINE_ENGINEER = 'NLP & Pipeline Engineer',
    FULL_STACK_DEVELOPER = 'Full-Stack Developer',
    DATA_VIZ_UX_SPECIALIST = 'Data Viz/UX Specialist',
    FRONTEND_JS_ENGINEER = 'Frontend JS Engineer',
    BACKEND_DB_ENGINEER = 'Backend/DB Engineer',
    QA_TEST_ENGINEER = 'QA/Test Engineer',
    DEVOPS_INFRA_ENGINEER = 'DevOps/Infra Engineer',
    DOCUMENTATION_PRODUCT_OWNER = 'Documentation/Product Owner'
}

export interface RoleDetectionResult {
    primaryRole: SpecialistRole;
    auxiliaryRoles: SpecialistRole[];
    confidence: number;
    rationale: string;
    mode_detected: 'Student' | 'WorkingProfessional' | 'System';
    action_selected: string;
}

/**
 * Detect which specialist role(s) to use based on user action and PDF content
 */
export function detectRole(
    userAction: string,
    userRole: string,
    pdfContent: string
): RoleDetectionResult {
    const lowerAction = userAction.toLowerCase();
    const lowerContent = pdfContent.toLowerCase();

    // Student/Teaching Actions
    const studentActions = ['exam summary', 'quiz', 'topics', 'explain code', 'student_summary',
        'explain_simple', 'notes', 'flashcards', 'quiz_mcq'];

    // Professional Actions
    const professionalActions = ['executive brief', 'table view', 'chart view', 'insights',
        'export pptx', 'exec_summary', 'actions', 'risks', 'visual_analysis'];

    // System Actions
    const systemActions = ['build backend', 'api', 'deployment', 'database', 'ci/cd'];

    // Academic keywords
    const academicKeywords = ['class', 'method', 'algorithm', 'lecture', 'exam', 'study',
        'programming', 'java', 'python', 'tutorial'];

    // Business keywords
    const businessKeywords = ['revenue', 'profit', 'business', 'report', 'quarter', 'metrics',
        'kpi', 'performance', 'client', 'executive'];

    const hasAcademicContent = academicKeywords.some(kw => lowerContent.includes(kw));
    const hasBusinessContent = businessKeywords.some(kw => lowerContent.includes(kw));

    // RULE 1: Student/Teaching subflow
    if (studentActions.some(action => lowerAction.includes(action)) ||
        (hasAcademicContent && userRole === 'student')) {
        return {
            primaryRole: SpecialistRole.NLP_PIPELINE_ENGINEER,
            auxiliaryRoles: [],
            confidence: 0.95,
            rationale: 'Academic PDF with student-oriented action detected',
            mode_detected: 'Student',
            action_selected: userAction
        };
    }

    // RULE 2: Working Professional subflow
    if (professionalActions.some(action => lowerAction.includes(action)) ||
        (hasBusinessContent && userRole === 'professional')) {
        return {
            primaryRole: SpecialistRole.DATA_VIZ_UX_SPECIALIST,
            auxiliaryRoles: [SpecialistRole.NLP_PIPELINE_ENGINEER],
            confidence: 0.92,
            rationale: 'Business PDF with professional-oriented action detected',
            mode_detected: 'WorkingProfessional',
            action_selected: userAction
        };
    }

    // RULE 3: System building
    if (systemActions.some(action => lowerAction.includes(action))) {
        return {
            primaryRole: SpecialistRole.FULL_STACK_DEVELOPER,
            auxiliaryRoles: [SpecialistRole.BACKEND_DB_ENGINEER, SpecialistRole.DEVOPS_INFRA_ENGINEER],
            confidence: 0.90,
            rationale: 'System-level building request detected',
            mode_detected: 'System',
            action_selected: userAction
        };
    }

    // RULE 4: Code explanation
    if (lowerAction.includes('explain code') || lowerAction.includes('code analysis')) {
        return {
            primaryRole: SpecialistRole.NLP_PIPELINE_ENGINEER,
            auxiliaryRoles: [SpecialistRole.FRONTEND_JS_ENGINEER],
            confidence: 0.88,
            rationale: 'Code explanation request detected',
            mode_detected: 'Student',
            action_selected: userAction
        };
    }

    // RULE 5: Testing/QA
    if (lowerAction.includes('test') || lowerAction.includes('reliability') ||
        lowerAction.includes('release')) {
        return {
            primaryRole: SpecialistRole.QA_TEST_ENGINEER,
            auxiliaryRoles: [],
            confidence: 0.85,
            rationale: 'Testing/QA request detected',
            mode_detected: 'System',
            action_selected: userAction
        };
    }

    // RULE 6: Visualization
    if (lowerAction.includes('chart') || lowerAction.includes('visualization') ||
        lowerAction.includes('slides') || lowerAction.includes('ux')) {
        return {
            primaryRole: SpecialistRole.DATA_VIZ_UX_SPECIALIST,
            auxiliaryRoles: [],
            confidence: 0.87,
            rationale: 'Visualization request detected',
            mode_detected: 'WorkingProfessional',
            action_selected: userAction
        };
    }

    // DEFAULT: NLP Pipeline Engineer for general analysis
    return {
        primaryRole: SpecialistRole.NLP_PIPELINE_ENGINEER,
        auxiliaryRoles: [],
        confidence: 0.70,
        rationale: 'Default to NLP analysis for general content processing',
        mode_detected: hasBusinessContent ? 'WorkingProfessional' : 'Student',
        action_selected: userAction
    };
}
