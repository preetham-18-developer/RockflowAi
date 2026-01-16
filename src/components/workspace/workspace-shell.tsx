"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { OverviewTab } from "./overview-tab";
import { AITab } from "./ai-tab";

interface WorkspaceShellProps {
    document: any; // Type strictly in real app
    role: "STUDENT" | "PROFESSIONAL";
}

export function WorkspaceShell({ document, role }: WorkspaceShellProps) {
    const [activeTab, setActiveTab] = useState<"overview" | "ai">("overview");

    return (
        <div className="flex flex-col h-full bg-white">
            <div className="flex border-b border-gray-200 px-4">
                <button
                    onClick={() => setActiveTab("overview")}
                    className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "overview"
                            ? "border-indigo-600 text-indigo-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    Overview
                </button>
                <button
                    onClick={() => setActiveTab("ai")}
                    className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "ai"
                            ? "border-indigo-600 text-indigo-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    AI Workspace
                </button>
            </div>

            <div className="flex-1 overflow-hidden p-6 bg-gray-50">
                {activeTab === "overview" && <OverviewTab document={document} />}
                {activeTab === "ai" && <AITab document={document} role={role} />}
            </div>
        </div>
    );
}
