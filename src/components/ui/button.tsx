// src/components/ui/button.tsx
import React from 'react';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'netflix';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export function Button({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    disabled,
    ...props
}: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] will-change-transform gpu-accelerated";

    const variants = {
        primary: "bg-gradient-to-r from-[var(--maroon-primary)] to-[var(--maroon-accent)] text-[var(--gold-accent)] hover:shadow-[0_0_25px_rgba(139,0,0,0.6)] hover:scale-[1.05] focus-visible:ring-[var(--maroon-accent)] hover:from-[var(--maroon-accent)] hover:to-[var(--maroon-light)]",
        netflix: "bg-[var(--netflix-red)] text-white hover:bg-[var(--netflix-red-light)] hover:shadow-[var(--glow-netflix)] hover:scale-[1.05] focus-visible:ring-[var(--netflix-red)] font-bold",
        secondary: "glass-card text-[var(--foreground)] border border-[var(--glass-border)] hover:bg-[var(--surface-hover)] hover:border-[var(--netflix-red)] hover:scale-[1.05] focus-visible:ring-[var(--surface-elevated)]",
        outline: "border-2 border-[var(--netflix-red)] bg-transparent text-[var(--foreground)] hover:bg-[var(--netflix-red)] hover:text-white hover:shadow-[var(--glow-netflix)] hover:scale-[1.05]",
        ghost: "hover:bg-[var(--surface-elevated)] text-[var(--foreground)] hover:text-[var(--gold-accent)] hover:scale-[1.05]",
        danger: "bg-gradient-to-r from-red-600 to-red-700 text-white hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] hover:scale-[1.05] hover:from-red-700 hover:to-red-800",
    };

    const sizes = {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 py-2 text-base",
        lg: "h-14 px-8 text-lg",
    };

    return (
        <button
            className={clsx(baseStyles, variants[variant], sizes[size], className)}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            )}
            {children}
        </button>
    );
}
