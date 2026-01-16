// Loading Spinner Component
interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    color?: 'white' | 'gold' | 'maroon';
}

export function LoadingSpinner({ size = 'md', color = 'white' }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: 'w-4 h-4 border-2',
        md: 'w-6 h-6 border-2',
        lg: 'w-8 h-8 border-3'
    };

    const colorClasses = {
        white: 'border-white/30 border-t-white',
        gold: 'border-[var(--gold-primary)]/30 border-t-[var(--gold-primary)]',
        maroon: 'border-[var(--maroon-accent)]/30 border-t-[var(--maroon-accent)]'
    };

    return (
        <div
            className={`inline-block ${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-spin`}
            role="status"
            aria-label="Loading"
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}

// Loading Button Component
interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
    loadingText?: string;
    children: React.ReactNode;
}

export function LoadingButton({
    isLoading = false,
    loadingText,
    children,
    disabled,
    className = '',
    ...props
}: LoadingButtonProps) {
    return (
        <button
            disabled={disabled || isLoading}
            className={`relative ${className} ${isLoading ? 'cursor-wait' : ''}`}
            {...props}
        >
            {isLoading && (
                <span className="absolute inset-0 flex items-center justify-center">
                    <LoadingSpinner size="sm" />
                </span>
            )}
            <span className={isLoading ? 'invisible' : ''}>
                {isLoading && loadingText ? loadingText : children}
            </span>
        </button>
    );
}

// Full Page Loading Component
interface FullPageLoadingProps {
    message?: string;
}

export function FullPageLoading({ message = 'Loading...' }: FullPageLoadingProps) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--background)]/95 backdrop-blur-sm">
            <LoadingSpinner size="lg" color="gold" />
            <p className="mt-4 text-lg text-[var(--foreground-muted)] animate-pulse">
                {message}
            </p>
        </div>
    );
}

// Skeleton Loader Component
interface SkeletonProps {
    className?: string;
    variant?: 'text' | 'circular' | 'rectangular';
    width?: string;
    height?: string;
}

export function Skeleton({
    className = '',
    variant = 'rectangular',
    width,
    height
}: SkeletonProps) {
    const variantClasses = {
        text: 'h-4 rounded',
        circular: 'rounded-full',
        rectangular: 'rounded-lg'
    };

    const style = {
        width: width || undefined,
        height: height || undefined
    };

    return (
        <div
            className={`skeleton ${variantClasses[variant]} ${className}`}
            style={style}
            role="status"
            aria-label="Loading content"
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}

// Card Skeleton for loading states
export function CardSkeleton() {
    return (
        <div className="glass-card p-6 space-y-4">
            <div className="flex items-center space-x-4">
                <Skeleton variant="circular" width="48px" height="48px" />
                <div className="flex-1 space-y-2">
                    <Skeleton width="60%" height="20px" />
                    <Skeleton width="40%" height="16px" />
                </div>
            </div>
            <Skeleton height="100px" />
            <div className="flex gap-2">
                <Skeleton width="80px" height="36px" />
                <Skeleton width="80px" height="36px" />
            </div>
        </div>
    );
}

// Progress Indicator Component
interface ProgressIndicatorProps {
    progress?: number; // 0-100
    message?: string;
    showElapsedTime?: boolean;
    elapsedMs?: number;
}

export function ProgressIndicator({
    progress,
    message = 'Processing...',
    showElapsedTime = false,
    elapsedMs = 0
}: ProgressIndicatorProps) {
    const formatTime = (ms: number) => {
        const seconds = Math.floor(ms / 1000);
        if (seconds < 60) return `${seconds}s`;
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}m ${remainingSeconds}s`;
    };

    return (
        <div className="flex flex-col items-center space-y-3">
            <LoadingSpinner size="md" color="gold" />
            <div className="text-center">
                <p className="text-sm text-[var(--foreground)] font-medium">{message}</p>
                {showElapsedTime && (
                    <p className="text-xs text-[var(--foreground-muted)] mt-1">
                        {formatTime(elapsedMs)}
                    </p>
                )}
                {progress !== undefined && (
                    <div className="mt-2 w-48 h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[var(--maroon-accent)] to-[var(--netflix-red)] transition-all duration-300"
                            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

// Inline Loading Component (for small inline actions)
export function InlineLoader({ className = '' }: { className?: string }) {
    return (
        <div className={`inline-flex items-center ${className}`}>
            <LoadingSpinner size="sm" color="gold" />
            <span className="ml-2 text-sm text-[var(--foreground-muted)]">Loading...</span>
        </div>
    );
}
