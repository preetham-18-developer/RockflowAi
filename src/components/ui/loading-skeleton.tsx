// src/components/ui/loading-skeleton.tsx
import React from 'react';
import clsx from 'clsx';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
    width?: string | number;
    height?: string | number;
}

export function Skeleton({
    className,
    variant = 'rectangular',
    width,
    height,
    style,
    ...props
}: SkeletonProps) {
    const variants = {
        text: 'rounded h-4',
        circular: 'rounded-full',
        rectangular: 'rounded-none',
        rounded: 'rounded-lg',
    };

    return (
        <div
            className={clsx(
                'skeleton bg-[var(--surface)] animate-shimmer',
                variants[variant],
                className
            )}
            style={{
                width,
                height,
                ...style,
            }}
            {...props}
        />
    );
}

export function CardSkeleton() {
    return (
        <div className="rounded-xl glass-card border border-[var(--glass-border)] p-6 space-y-4 animate-fadeIn">
            <Skeleton variant="rounded" height={24} width="60%" />
            <Skeleton variant="text" height={16} width="100%" />
            <Skeleton variant="text" height={16} width="90%" />
            <Skeleton variant="text" height={16} width="95%" />
            <div className="flex gap-4 mt-6">
                <Skeleton variant="rounded" height={44} width={120} />
                <Skeleton variant="rounded" height={44} width={120} />
            </div>
        </div>
    );
}

export function PageSkeleton() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[var(--background)] via-[var(--background-elevated)] to-[var(--background)] p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                <Skeleton variant="rounded" height={60} width={300} />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                </div>
            </div>
        </div>
    );
}
