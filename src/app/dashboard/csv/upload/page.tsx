'use client';

import { useState } from 'react';
import { uploadCSVAction } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';

export default function CSVUploadPage() {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const router = useRouter();

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            if (droppedFile.name.endsWith('.csv')) {
                setFile(droppedFile);
                setError(null);
            } else {
                setError('Please upload a CSV file');
            }
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setError(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('file', file);

            const result = await uploadCSVAction(formData);

            if (result.success) {
                router.push(`/dashboard/csv/analytics`);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center p-8"
            style={{
                background: 'var(--professional-gradient-primary)',
                color: 'var(--professional-text-primary)',
            }}
        >
            <Card
                className="w-full max-w-2xl border-2"
                style={{
                    backgroundColor: 'var(--professional-surface)',
                    borderColor: 'var(--professional-green-dark)',
                    boxShadow: 'var(--professional-shadow-lg)',
                }}
            >
                <CardHeader>
                    <CardTitle
                        className="text-3xl font-bold text-center"
                        style={{ color: 'var(--professional-text-primary)' }}
                    >
                        📊 Upload CSV Data
                    </CardTitle>
                    <p
                        className="text-center mt-2"
                        style={{ color: 'var(--professional-text-muted)' }}
                    >
                        Upload business reports, analytics, or metrics in CSV format
                    </p>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* Drag and Drop Zone */}
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className="relative rounded-xl p-12 text-center cursor-pointer transition-all duration-200 border-2 border-dashed"
                        style={{
                            backgroundColor: dragActive
                                ? 'var(--professional-green-glow)'
                                : 'var(--professional-surface-elevated)',
                            borderColor: dragActive
                                ? 'var(--professional-green-light)'
                                : 'var(--professional-green-dark)',
                        }}
                    >
                        <input
                            type="file"
                            accept=".csv"
                            onChange={handleFileInput}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />

                        <div className="space-y-4">
                            <div
                                className="text-6xl"
                                style={{ filter: 'drop-shadow(0 0 10px var(--professional-green-accent))' }}
                            >
                                📁
                            </div>

                            {file ? (
                                <div>
                                    <p
                                        className="text-lg font-semibold"
                                        style={{ color: 'var(--professional-green-light)' }}
                                    >
                                        ✓ {file.name}
                                    </p>
                                    <p
                                        className="text-sm mt-1"
                                        style={{ color: 'var(--professional-text-muted)' }}
                                    >
                                        {(file.size / 1024).toFixed(2)} KB
                                    </p>
                                </div>
                            ) : (
                                <div>
                                    <p
                                        className="text-lg font-semibold mb-2"
                                        style={{ color: 'var(--professional-text-primary)' }}
                                    >
                                        Drag & drop your CSV file here
                                    </p>
                                    <p
                                        className="text-sm"
                                        style={{ color: 'var(--professional-text-muted)' }}
                                    >
                                        or click to browse
                                    </p>
                                </div>
                            )}

                            <p
                                className="text-xs"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                Max file size: 10MB
                            </p>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div
                            className="p-4 rounded-lg"
                            style={{
                                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                            }}
                        >
                            <p className="text-red-400 text-sm">⚠️ {error}</p>
                        </div>
                    )}

                    {/* Upload Button */}
                    <Button
                        onClick={handleUpload}
                        disabled={!file || uploading}
                        isLoading={uploading}
                        className="w-full text-lg py-6 font-semibold transition-all duration-200"
                        style={{
                            background: file && !uploading
                                ? 'var(--professional-gradient-green)'
                                : 'var(--professional-surface-elevated)',
                            color: file && !uploading
                                ? 'white'
                                : 'var(--professional-text-subtle)',
                            boxShadow: file && !uploading
                                ? 'var(--professional-glow)'
                                : 'none',
                        }}
                        onMouseEnter={(e) => {
                            if (file && !uploading) {
                                e.currentTarget.style.boxShadow = 'var(--professional-glow-strong)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (file && !uploading) {
                                e.currentTarget.style.boxShadow = 'var(--professional-glow)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }
                        }}
                    >
                        {uploading ? 'Uploading...' : 'Upload CSV File'}
                    </Button>

                    {/* Info Cards */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div
                            className="p-4 rounded-lg"
                            style={{
                                backgroundColor: 'var(--professional-surface-elevated)',
                                border: '1px solid var(--professional-green-dark)',
                            }}
                        >
                            <p
                                className="text-xs mb-1"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                Supported Format
                            </p>
                            <p
                                className="font-semibold"
                                style={{ color: 'var(--professional-green-light)' }}
                            >
                                .CSV Files
                            </p>
                        </div>

                        <div
                            className="p-4 rounded-lg"
                            style={{
                                backgroundColor: 'var(--professional-surface-elevated)',
                                border: '1px solid var(--professional-green-dark)',
                            }}
                        >
                            <p
                                className="text-xs mb-1"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                Max Rows
                            </p>
                            <p
                                className="font-semibold"
                                style={{ color: 'var(--professional-green-light)' }}
                            >
                                10,000 rows
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
