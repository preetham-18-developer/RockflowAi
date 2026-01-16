"use client";

import { useState, useEffect } from "react";
import { uploadPDF } from "./actions"; // Server action
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ProgressIndicator } from "@/components/ui/loading";

export default function UploadPage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [elapsedTime, setElapsedTime] = useState(0);

    // Track elapsed time during upload
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (loading) {
            const startTime = Date.now();
            interval = setInterval(() => {
                setElapsedTime(Date.now() - startTime);
            }, 100);
        } else {
            setElapsedTime(0);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [loading]);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);

        try {
            const result = await uploadPDF(formData);
            if (result?.error) {
                setError(result.error);
                setLoading(false);
            }
        } catch (err: any) {
            setError(err.message || "Upload failed");
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center h-full p-4">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle>Upload PDF</CardTitle>
                    <p className="text-sm text-gray-500">Select a PDF document to analyze.</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:bg-gray-50 transition-colors">
                            <input
                                type="file"
                                name="file"
                                accept="application/pdf"
                                required
                                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-indigo-50 file:text-indigo-700
                  hover:file:bg-indigo-100
                  cursor-pointer
                "
                            />
                            <p className="mt-2 text-xs text-gray-400">Max size 10MB</p>
                        </div>

                        {error && <div className="text-red-500 text-sm">{error}</div>}

                        {loading && (
                            <ProgressIndicator
                                message="Uploading and analyzing PDF..."
                                showElapsedTime={true}
                                elapsedMs={elapsedTime}
                            />
                        )}

                        <Button type="submit" className="w-full" isLoading={loading}>
                            {loading ? "Processing..." : "Upload and Analyze"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
