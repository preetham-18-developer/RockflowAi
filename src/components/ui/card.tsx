// src/components/ui/card.tsx
import React from 'react';
import clsx from 'clsx';

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={clsx(
                "rounded-xl glass-card border border-[var(--glass-border)] shadow-[var(--shadow-lg)]",
                "hover:shadow-[var(--shadow-xl)] hover:border-[var(--netflix-red)] hover:scale-[1.02]",
                "transition-all duration-200 animate-scaleIn will-change-transform gpu-accelerated",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={clsx("flex flex-col space-y-1.5 p-6", className)} {...props}>{children}</div>;
}

export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return <h3 className={clsx("text-2xl font-bold leading-none tracking-tight text-[var(--foreground)] gradient-text", className)} {...props}>{children}</h3>;
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={clsx("p-6 pt-0", className)} {...props}>{children}</div>;
}

export function CardFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={clsx("flex items-center p-6 pt-0", className)} {...props}>{children}</div>;
}
