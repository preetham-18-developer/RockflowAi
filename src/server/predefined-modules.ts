// Service for fetching predefined module content
import { prisma } from '@/lib/db';
import type { AIMode } from './ai';

// Map AI modes to database role types
const MODE_TO_ROLE_TYPE: Partial<Record<AIMode, string>> = {
    // Student modes
    'student_summary': 'EXAM_SUMMARY',
    'explain_simple': 'ELI5',
    'notes': 'NOTES',
    'flashcards': 'FLASHCARDS',
    'quiz_mcq': 'QUIZ',

    // Professional modes
    'exec_summary': 'EXEC_SUMMARY',
    'visual_analysis': 'VISUAL_ANALYSIS',
    'actions': 'ACTIONS',
    'risks': 'RISKS',
    'email': 'EMAIL',
    'qa': 'QA'
};

let cachedModule5Id: string | null = null;
let cachedBusinessModuleId: string | null = null;

/**
 * Get Module-5 ID (cached for performance)
 */
async function getModule5Id(): Promise<string | null> {
    if (cachedModule5Id) return cachedModule5Id;

    const module = await prisma.predefinedModule.findUnique({
        where: { code: 'MODULE-5' }
    });

    if (module) {
        cachedModule5Id = module.id;
    }

    return cachedModule5Id;
}

/**
 * Get Business Module ID (cached for performance)
 */
async function getBusinessModuleId(): Promise<string | null> {
    if (cachedBusinessModuleId) return cachedBusinessModuleId;

    const module = await prisma.predefinedModule.findUnique({
        where: { code: 'BUSINESS-2024' }
    });

    if (module) {
        cachedBusinessModuleId = module.id;
    }

    return cachedBusinessModuleId;
}

/**
 * Get predefined module content for a specific mode
 * Returns Module-5 content for student modes and Business content for professional modes
 */
export async function getPredefinedModuleContent(mode: AIMode): Promise<string | null> {
    const roleType = MODE_TO_ROLE_TYPE[mode];

    // Only return predefined content for mapped modes
    if (!roleType) {
        return null;
    }

    try {
        // Determine which module to use based on mode
        let moduleId: string | null = null;

        // Professional modes
        if (['exec_summary', 'visual_analysis', 'actions', 'risks', 'email', 'qa'].includes(mode)) {
            moduleId = await getBusinessModuleId();
            if (!moduleId) {
                console.warn('Business module not found in database. Run seed script.');
                return null;
            }
        }
        // Student modes
        else {
            moduleId = await getModule5Id();
            if (!moduleId) {
                console.warn('Module-5 not found in database. Run seed script.');
                return null;
            }
        }

        const content = await prisma.moduleContent.findUnique({
            where: {
                moduleId_roleType: {
                    moduleId,
                    roleType
                }
            }
        });

        return content?.content || null;
    } catch (error) {
        console.error('Error fetching predefined module content:', error);
        return null;
    }
}

/**
 * Check if a mode should use predefined content
 */
export function shouldUsePredefinedContent(mode: AIMode): boolean {
    return mode in MODE_TO_ROLE_TYPE;
}
