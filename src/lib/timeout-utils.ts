/**
 * Timeout Utilities for RoleFlow AI
 * Provides timeout protection for async operations to prevent infinite loading states
 */

export class TimeoutError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'TimeoutError';
    }
}

/**
 * Wraps a promise with a timeout. If the promise doesn't resolve within the timeout,
 * it rejects with a TimeoutError.
 * 
 * @param promise - The promise to wrap
 * @param timeoutMs - Timeout in milliseconds
 * @param errorMessage - Custom error message for timeout
 * @returns The result of the promise or throws TimeoutError
 */
export async function withTimeout<T>(
    promise: Promise<T>,
    timeoutMs: number,
    errorMessage?: string
): Promise<T> {
    let timeoutId: NodeJS.Timeout | undefined;

    const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutId = setTimeout(() => {
            reject(new TimeoutError(
                errorMessage || `Operation timed out after ${timeoutMs}ms`
            ));
        }, timeoutMs);
    });

    try {
        const result = await Promise.race([promise, timeoutPromise]);
        if (timeoutId) clearTimeout(timeoutId);
        return result;
    } catch (error) {
        if (timeoutId) clearTimeout(timeoutId);
        throw error;
    }
}

/**
 * Default timeout configurations for different operation types
 */
export const TIMEOUT_CONFIGS = {
    /** Quick operations like role selection, simple queries - 30 seconds */
    QUICK: 30_000,

    /** Standard operations like PDF parsing, document creation - 60 seconds */
    STANDARD: 60_000,

    /** Long operations like AI analysis, complex processing - 120 seconds */
    LONG: 120_000,

    /** Very long operations like bulk processing - 300 seconds (5 minutes) */
    VERY_LONG: 300_000,
} as const;

/**
 * Creates a timeout wrapper with progress callback support
 * 
 * @param promise - The promise to wrap
 * @param timeoutMs - Timeout in milliseconds
 * @param onProgress - Optional progress callback (elapsed time in ms)
 * @returns The result of the promise or throws TimeoutError
 */
export async function withTimeoutAndProgress<T>(
    promise: Promise<T>,
    timeoutMs: number,
    onProgress?: (elapsedMs: number) => void
): Promise<T> {
    const startTime = Date.now();
    let progressInterval: NodeJS.Timeout | null = null;

    if (onProgress) {
        progressInterval = setInterval(() => {
            onProgress(Date.now() - startTime);
        }, 1000); // Update progress every second
    }

    try {
        const result = await withTimeout(promise, timeoutMs);
        if (progressInterval) clearInterval(progressInterval);
        return result;
    } catch (error) {
        if (progressInterval) clearInterval(progressInterval);
        throw error;
    }
}

/**
 * Retry a promise with exponential backoff
 * 
 * @param fn - Function that returns a promise
 * @param maxRetries - Maximum number of retry attempts
 * @param baseDelayMs - Base delay between retries (doubles each time)
 * @returns The result of the promise
 */
export async function withRetry<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    baseDelayMs: number = 1000
): Promise<T> {
    let lastError: Error;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error as Error;

            if (attempt < maxRetries) {
                const delay = baseDelayMs * Math.pow(2, attempt);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }

    throw lastError!;
}

/**
 * Helper to check if an error is a TimeoutError
 */
export function isTimeoutError(error: unknown): error is TimeoutError {
    return error instanceof TimeoutError;
}
