"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { sendMessage } from "@/app/dashboard/[id]/ai-action";
import { AIMode } from "@/server/ai";

import dynamic from "next/dynamic";

const MermaidDiagram = dynamic(() => import("./mermaid-diagram"), {
    ssr: false,
    loading: () => <div className="text-xs text-gray-400">Loading chart...</div>
});

function MessageContent({ content }: { content: string }) {
    return (
        <div className="whitespace-pre-wrap">
            {content.split("```mermaid").map((part, index) => {
                if (index === 0) return part;
                const [graph, rest] = part.split("```");
                return (
                    <div key={index}>
                        <MermaidDiagram chart={graph} />
                        {rest}
                    </div>
                );
            })}
        </div>
    );
}

export function AITab({ document, role }: { document: any, role: "STUDENT" | "PROFESSIONAL" }) {
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [pageRange, setPageRange] = useState("1-5");

    async function handleSend(mode: AIMode = "chat", textOverride?: string) {
        const text = textOverride || input;
        if (!text && mode === "chat") return;

        setLoading(true);

        // Map technical mode names to user-friendly display names
        const toolNames: Record<AIMode, string> = {
            "chat": "Chat",
            "student_summary": "📝 Exam Summary",
            "explain_simple": "👶 Explain Like I'm 15",
            "notes": "📒 Structured Notes",
            "flashcards": "📇 Flashcards",
            "quiz_mcq": "❓ Quiz Builder",
            "exec_summary": "📊 Executive Summary",
            "actions": "✅ Action Items",
            "risks": "🚩 Risk Analysis",
            "email": "✉️ Email Draft",
            "qa": "💡 Deep Q&A",
            "visual_analysis": "📊 Visual & Tabular Analysis",
            "advanced_analysis": "🔬 Advanced Analysis",
            "multi_role_analysis": "🎯 Multi-Role Analysis"
        };

        // Use friendly name for tools, or the actual text for chat
        const displayText = text || toolNames[mode] || mode;

        // Optimistic update
        const newMessages = [...messages, { role: 'user' as const, content: displayText }];
        setMessages(newMessages);
        setInput("");

        try {
            const response = await sendMessage(document.id, text, mode, pageRange);
            setMessages([...newMessages, { role: 'assistant', content: response }]);
        } catch (err) {
            setMessages([...newMessages, { role: 'assistant', content: "Error: Failed to get response." }]);
        } finally {
            setLoading(false);
        }
    }

    const StudentTools = () => (
        <div className="space-y-3">
            <h3 className="font-semibold text-gray-700 text-sm uppercase">Student Tools</h3>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("student_summary")} isLoading={loading}>📝 Exam Summary</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("explain_simple", "Explain this simply")} isLoading={loading}>👶 Explain Like I'm 15</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("notes")} isLoading={loading}>📒 Structured Notes</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("flashcards")} isLoading={loading}>📇 Flashcards</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("quiz_mcq")} isLoading={loading}>❓ Quiz Builder</Button>
            <Button variant="outline" className="w-full justify-start bg-gradient-to-r from-purple-50 to-blue-50 border-purple-300" onClick={() => handleSend("multi_role_analysis")} isLoading={loading}>🎯 Multi-Role Analysis (JSON)</Button>
        </div>
    );

    const ProfessionalTools = () => (
        <div className="space-y-3">
            <h3 className="font-semibold text-gray-700 text-sm uppercase">Pro Tools</h3>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("exec_summary")} isLoading={loading}>📊 Executive Summary</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("actions")} isLoading={loading}>✅ Action Items</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("risks")} isLoading={loading}>🚩 Risk Analysis</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("email", "Draft an email about this")} isLoading={loading}>✉️ Email Draft</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("qa", "Key insights?")} isLoading={loading}>💡 Deep Q&A</Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => handleSend("visual_analysis", "Analyze data visualization")} isLoading={loading}>📊 Visual & Tabular Analysis</Button>
        </div>
    );

    return (
        <div className="flex h-full gap-6">
            {/* Left Sidebar: Tools */}
            <div className="w-64 shrink-0 flex flex-col gap-6">
                <Card className="p-4 bg-white">
                    <label className="text-xs font-semibold text-gray-500 mb-2 block">CONTEXT (PAGES)</label>
                    <Input
                        value={pageRange}
                        onChange={(e) => setPageRange(e.target.value)}
                        placeholder="e.g. 1-5"
                        className="h-8 text-sm"
                    />
                </Card>

                <Card className="p-4 bg-white flex-1 overflow-y-auto">
                    {role === "STUDENT" ? <StudentTools /> : <ProfessionalTools />}
                </Card>
            </div>

            {/* Right: Chat */}
            <Card className="flex-1 flex flex-col bg-white overflow-hidden shadow-sm border border-gray-200">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center text-gray-400 mt-20">
                            <p>Ask a question or use a tool to start.</p>
                        </div>
                    )}
                    {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-lg p-3 text-sm whitespace-pre-wrap ${m.role === 'user'
                                ? 'bg-indigo-600 text-white rounded-br-none'
                                : 'bg-gray-100 text-gray-800 rounded-bl-none'
                                }`}>
                                <MessageContent content={m.content} />
                            </div>
                        </div>
                    ))}
                    {loading && <div className="text-xs text-gray-400 animate-pulse">AI is thinking...</div>}
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50 flex gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={role === "STUDENT" ? "Ask about this PDF..." : "Ask for insights..."}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend("chat")}
                        disabled={loading}
                    />
                    <Button onClick={() => handleSend("chat")} isLoading={loading}>Send</Button>
                </div>
            </Card>
        </div>
    );
}
