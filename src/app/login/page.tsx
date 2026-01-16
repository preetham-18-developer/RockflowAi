// src/app/login/page.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (res?.error) {
            setError("Invalid email or password");
            setLoading(false);
        } else {
            router.push("/role");
            router.refresh();
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-gradient-to-br from-[var(--background)] via-[var(--background-elevated)] to-[var(--background)] relative overflow-hidden">
            {/* Premium background effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,_rgba(229,9,20,0.08),transparent_50%)]"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--netflix-red)] rounded-full blur-[150px] opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--gold-primary)] rounded-full blur-[150px] opacity-5 animate-pulse" style={{ animationDelay: '1s' }}></div>

            <div className="relative z-10 w-full max-w-md">
                <Card className="w-full shadow-[var(--shadow-2xl)] hover:shadow-[var(--glow-netflix)] transition-shadow duration-300">
                    <CardHeader className="text-center space-y-2 pb-4">
                        <div className="mx-auto mb-2 text-5xl gradient-text font-bold">RoleFlow AI</div>
                        <CardTitle className="text-3xl">Welcome back</CardTitle>
                        <p className="text-sm text-[var(--foreground-muted)]">Sign in to continue your journey</p>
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
                                Sign In
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="justify-center border-t border-[var(--glass-border)] pt-6">
                        <p className="text-sm text-[var(--foreground-muted)]">
                            Don't have an account?{' '}
                            <Link
                                href="/signup"
                                className="text-[var(--netflix-red)] hover:text-[var(--netflix-red-light)] hover:underline font-semibold transition-colors"
                            >
                                Sign up
                            </Link>
                        </p>
                    </CardFooter>
                </Card>

                {/* Trust indicators */}
                <div className="mt-8 text-center space-y-2 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                    <p className="text-xs text-[var(--foreground-subtle)]">
                        🔒 Secure login · ⚡ Instant access · ✨ Premium experience
                    </p>
                </div>
            </div>
        </div>
    );
}
