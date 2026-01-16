// src/components/ui/input.tsx
import React from 'react';
import clsx from 'clsx';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, label, error, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2 transition-colors duration-150">
                        {label}
                    </label>
                )}
                <input
                    type={type}
                    className={clsx(
                        "flex h-11 w-full rounded-lg glass-card border border-[var(--glass-border)] px-4 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)]",
                        "transition-all duration-150 will-change-transform",
                        "focus:outline-none focus:ring-2 focus:ring-[var(--netflix-red)] focus:ring-offset-2 focus:ring-offset-background focus:border-[var(--netflix-red)] focus:shadow-[var(--glow-netflix)] focus:scale-[1.01]",
                        "hover:border-[var(--netflix-red)] hover:shadow-[0_0_15px_rgba(229,9,20,0.2)] hover:scale-[1.005]",
                        "disabled:cursor-not-allowed disabled:opacity-50",
                        error && "border-red-500 focus:ring-red-500",
                        className
                    )}
                    ref={ref}
                    {...props}
                />
                {error && (
                    <p className="mt-2 text-sm text-red-400 animate-slideInDown">{error}</p>
                )}
            </div>
        );
    }
);
Input.displayName = "Input";
