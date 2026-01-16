"use client";

import { useState } from "react";
import { setRole } from "./actions";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const roles = [
    {
        id: "STUDENT",
        icon: "📚",
        title: "Student",
        description: "Learn faster with AI-powered notes, quizzes, and simple explanations tailored for academic success.",
        gradient: "from-blue-500/20 to-purple-500/20",
        iconBg: "bg-gradient-to-br from-blue-500 to-purple-600",
    },
    {
        id: "PROFESSIONAL",
        icon: "💼",
        title: "Working Professional",
        description: "Extract insights, risks, and action items from documents in minutes. Perfect for business intelligence.",
        gradient: "from-green-500/20 to-emerald-500/20",
        iconBg: "bg-gradient-to-br from-green-500 to-emerald-600",
    },
];

export function RoleSelection({ userId }: { userId?: string }) {
    const [loading, setLoading] = useState<string | null>(null);
    const [hoveredRole, setHoveredRole] = useState<string | null>(null);

    async function handleSelect(role: string) {
        setLoading(role);
        try {
            await setRole(role);
        } catch (err) {
            console.error(err);
            setLoading(null);
        }
    }

    return (
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {roles.map((role, index) => (
                <Card
                    key={role.id}
                    className="cursor-pointer group relative overflow-hidden will-change-transform"
                    onClick={() => handleSelect(role.id)}
                    onMouseEnter={() => setHoveredRole(role.id)}
                    onMouseLeave={() => setHoveredRole(null)}
                    style={{ animationDelay: `${index * 0.1}s` }}
                >
                    {/* Premium gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${role.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                    <CardHeader className="relative z-10">
                        <div className={`h-16 w-16 rounded-2xl ${role.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-200 shadow-lg`}>
                            <span className="text-3xl">{role.icon}</span>
                        </div>
                        <CardTitle className="text-2xl">{role.title}</CardTitle>
                    </CardHeader>

                    <CardContent className="relative z-10">
                        <p className="text-[var(--foreground-muted)] leading-relaxed">
                            {role.description}
                        </p>
                    </CardContent>

                    <CardFooter className="relative z-10">
                        <Button
                            className="w-full"
                            variant={hoveredRole === role.id ? "netflix" : "secondary"}
                            size="lg"
                            isLoading={loading === role.id}
                            disabled={!!loading}
                        >
                            {loading === role.id ? "Selecting..." : `Select ${role.title}`}
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
