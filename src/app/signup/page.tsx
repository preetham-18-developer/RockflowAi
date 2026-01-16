// src/app/signup/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { getAnalyticsInstance } from "@/lib/firebase";
import { logEvent } from "firebase/analytics";

export default function SignupPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Initialize Firebase Analytics
    useEffect(() => {
        getAnalyticsInstance().then((analytics) => {
            if (analytics) {
                logEvent(analytics, 'page_view', {
                    page_title: 'Signup Page',
                    page_location: window.location.href,
                });
            }
        });
    }, []);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                body: JSON.stringify({ email, password }),
                headers: { "Content-Type": "application/json" },
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Signup failed");
            }

            // Log successful signup to Firebase Analytics
            const analytics = await getAnalyticsInstance();
            if (analytics) {
                logEvent(analytics, 'sign_up', {
                    method: 'email',
                });
            }

            // Auto login
            await signIn("credentials", {
                email,
                password,
                callbackUrl: "/role",
            });

        } catch (err: any) {
            setError(err.message);
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-gradient-to-br from-[var(--background)] via-[var(--background-elevated)] to-[var(--background)] relative overflow-hidden">
            {/* Premium background effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(229,9,20,0.08),transparent_50%)]"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--netflix-red)] rounded-full blur-[150px] opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--gold-primary)] rounded-full blur-[150px] opacity-5 animate-pulse" style={{ animationDelay: '1s' }}></div>

            <div className="relative z-10 w-full max-w-md">
                <Card className="w-full shadow-[var(--shadow-2xl)] hover:shadow-[var(--glow-netflix)] transition-shadow duration-300">
                    <CardHeader className="text-center space-y-2 pb-4">
                        <div className="mx-auto mb-2 text-5xl gradient-text font-bold">RoleFlow AI</div>
                        <CardTitle className="text-3xl">Create your account</CardTitle>
                        <p className="text-sm text-[var(--foreground-muted)]">Start your premium PDF intelligence journey</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <Input
                                name="email"
                                type="email"
                                label="Email"
                                placeholder="you@example.com"
                                required
                            />
                            <Input
                                name="password"
                                type="password"
                                label="Password"
                                placeholder="••••••••"
                                required
                                minLength={6}
                            />
                            <Input
                                name="confirmPassword"
                                type="password"
                                label="Confirm Password"
                                placeholder="••••••••"
                                required
                                minLength={6}
                            />
                            {error && (
                                <div className="glass-card border border-red-500/50 bg-red-500/10 p-3 rounded-lg animate-slideInDown">
                                    <p className="text-sm text-red-400">{error}</p>
                                </div>
                            )}
                            <Button
                                type="submit"
                                variant="netflix"
                                className="w-full mt-6 h-12 text-base font-bold"
                                isLoading={loading}
                            >
                                Create Account
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="justify-center border-t border-[var(--glass-border)] pt-6">
                        <p className="text-sm text-[var(--foreground-muted)]">
                            Already have an account?{' '}
                            <Link
                                href="/login"
                                className="text-[var(--netflix-red)] hover:text-[var(--netflix-red-light)] hover:underline font-semibold transition-colors"
                            >
                                Sign in
                            </Link>
                        </p>
                    </CardFooter>
                </Card>

                {/* Trust indicators */}
                <div className="mt-8 text-center space-y-2 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                    <p className="text-xs text-[var(--foreground-subtle)]">
                        🔒 Enterprise-grade security · 🚀 Lightning fast · ✨ Premium experience
                    </p>
                </div>
            </div>
        </div>
    );
}
