'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { deleteCSVUpload } from '../actions';
import { useRouter } from 'next/navigation';

interface Upload {
    id: string;
    filename: string;
    fileSize: number;
    rowCount: number | null;
    columnCount: number | null;
    analyzed: boolean;
    createdAt: Date;
}

interface Props {
    uploads: Upload[];
}

export function CSVAnalyticsClient({ uploads: initialUploads }: Props) {
    const [uploads, setUploads] = useState(initialUploads);
    const [deleting, setDeleting] = useState<string | null>(null);
    const router = useRouter();

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this CSV file?')) return;

        setDeleting(id);
        try {
            await deleteCSVUpload(id);
            setUploads(uploads.filter(u => u.id !== id));
        } catch (error) {
            alert('Failed to delete file');
        } finally {
            setDeleting(null);
        }
    };

    const totalFiles = uploads.length;
    const totalRows = uploads.reduce((sum, u) => sum + (u.rowCount || 0), 0);
    const totalSize = uploads.reduce((sum, u) => sum + u.fileSize, 0);
    const analyzedCount = uploads.filter(u => u.analyzed).length;

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div
            className="min-h-screen p-8"
            style={{
                background: 'var(--professional-gradient-primary)',
                color: 'var(--professional-text-primary)',
            }}
        >
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1
                            className="text-4xl font-bold mb-2"
                            style={{ color: 'var(--professional-text-primary)' }}
                        >
                            📊 CSV Analytics Dashboard
                        </h1>
                        <p style={{ color: 'var(--professional-text-muted)' }}>
                            Track and manage your uploaded CSV data files
                        </p>
                    </div>
                    <Link href="/dashboard/csv/upload">
                        <Button
                            className="font-semibold transition-all duration-200"
                            style={{
                                background: 'var(--professional-gradient-green)',
                                color: 'white',
                                boxShadow: 'var(--professional-glow)',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = 'var(--professional-glow-strong)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = 'var(--professional-glow)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            + Upload New CSV
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Card
                        style={{
                            backgroundColor: 'var(--professional-surface)',
                            borderColor: 'var(--professional-green-dark)',
                            boxShadow: 'var(--professional-shadow-md)',
                        }}
                    >
                        <CardHeader className="pb-3">
                            <CardTitle
                                className="text-sm font-medium"
                                style={{ color: 'var(--professional-text-muted)' }}
                            >
                                Total Files
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className="text-3xl font-bold"
                                style={{ color: 'var(--professional-green-light)' }}
                            >
                                {totalFiles}
                            </div>
                            <p
                                className="text-xs mt-1"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                CSV uploads
                            </p>
                        </CardContent>
                    </Card>

                    <Card
                        style={{
                            backgroundColor: 'var(--professional-surface)',
                            borderColor: 'var(--professional-green-dark)',
                            boxShadow: 'var(--professional-shadow-md)',
                        }}
                    >
                        <CardHeader className="pb-3">
                            <CardTitle
                                className="text-sm font-medium"
                                style={{ color: 'var(--professional-text-muted)' }}
                            >
                                Total Rows
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className="text-3xl font-bold"
                                style={{ color: 'var(--professional-green-light)' }}
                            >
                                {totalRows.toLocaleString()}
                            </div>
                            <p
                                className="text-xs mt-1"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                Data records
                            </p>
                        </CardContent>
                    </Card>

                    <Card
                        style={{
                            backgroundColor: 'var(--professional-surface)',
                            borderColor: 'var(--professional-green-dark)',
                            boxShadow: 'var(--professional-shadow-md)',
                        }}
                    >
                        <CardHeader className="pb-3">
                            <CardTitle
                                className="text-sm font-medium"
                                style={{ color: 'var(--professional-text-muted)' }}
                            >
                                Storage Used
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className="text-3xl font-bold"
                                style={{ color: 'var(--professional-green-light)' }}
                            >
                                {formatFileSize(totalSize)}
                            </div>
                            <p
                                className="text-xs mt-1"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                Total size
                            </p>
                        </CardContent>
                    </Card>

                    <Card
                        style={{
                            backgroundColor: 'var(--professional-surface)',
                            borderColor: 'var(--professional-green-dark)',
                            boxShadow: 'var(--professional-shadow-md)',
                        }}
                    >
                        <CardHeader className="pb-3">
                            <CardTitle
                                className="text-sm font-medium"
                                style={{ color: 'var(--professional-text-muted)' }}
                            >
                                Analyzed
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className="text-3xl font-bold"
                                style={{ color: 'var(--professional-green-light)' }}
                            >
                                {analyzedCount}/{totalFiles}
                            </div>
                            <p
                                className="text-xs mt-1"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                {totalFiles > 0 ? Math.round((analyzedCount / totalFiles) * 100) : 0}% processed
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Upload History Table */}
                <Card
                    style={{
                        backgroundColor: 'var(--professional-surface)',
                        borderColor: 'var(--professional-green-dark)',
                        boxShadow: 'var(--professional-shadow-lg)',
                    }}
                >
                    <CardHeader>
                        <CardTitle
                            className="text-xl font-bold"
                            style={{ color: 'var(--professional-text-primary)' }}
                        >
                            Upload History
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {uploads.length === 0 ? (
                            <div className="text-center py-12">
                                <div
                                    className="text-6xl mb-4"
                                    style={{ filter: 'drop-shadow(0 0 10px var(--professional-green-accent))' }}
                                >
                                    📁
                                </div>
                                <p
                                    className="text-lg mb-2"
                                    style={{ color: 'var(--professional-text-primary)' }}
                                >
                                    No CSV files uploaded yet
                                </p>
                                <p
                                    className="mb-6"
                                    style={{ color: 'var(--professional-text-muted)' }}
                                >
                                    Upload your first CSV file to get started
                                </p>
                                <Link href="/dashboard/csv/upload">
                                    <Button
                                        style={{
                                            background: 'var(--professional-gradient-green)',
                                            color: 'white',
                                        }}
                                    >
                                        Upload CSV File
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr
                                            className="border-b"
                                            style={{ borderColor: 'var(--professional-green-dark)' }}
                                        >
                                            <th
                                                className="text-left p-4 font-semibold"
                                                style={{ color: 'var(--professional-text-muted)' }}
                                            >
                                                Filename
                                            </th>
                                            <th
                                                className="text-left p-4 font-semibold"
                                                style={{ color: 'var(--professional-text-muted)' }}
                                            >
                                                Size
                                            </th>
                                            <th
                                                className="text-left p-4 font-semibold"
                                                style={{ color: 'var(--professional-text-muted)' }}
                                            >
                                                Rows
                                            </th>
                                            <th
                                                className="text-left p-4 font-semibold"
                                                style={{ color: 'var(--professional-text-muted)' }}
                                            >
                                                Columns
                                            </th>
                                            <th
                                                className="text-left p-4 font-semibold"
                                                style={{ color: 'var(--professional-text-muted)' }}
                                            >
                                                Uploaded
                                            </th>
                                            <th
                                                className="text-left p-4 font-semibold"
                                                style={{ color: 'var(--professional-text-muted)' }}
                                            >
                                                Status
                                            </th>
                                            <th
                                                className="text-right p-4 font-semibold"
                                                style={{ color: 'var(--professional-text-muted)' }}
                                            >
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {uploads.map((upload) => (
                                            <tr
                                                key={upload.id}
                                                className="border-b transition-all duration-150"
                                                style={{
                                                    borderColor: 'var(--professional-green-dark)',
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'var(--professional-surface-hover)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'transparent';
                                                }}
                                            >
                                                <td
                                                    className="p-4 font-medium"
                                                    style={{ color: 'var(--professional-text-primary)' }}
                                                >
                                                    📄 {upload.filename}
                                                </td>
                                                <td
                                                    className="p-4"
                                                    style={{ color: 'var(--professional-text-secondary)' }}
                                                >
                                                    {formatFileSize(upload.fileSize)}
                                                </td>
                                                <td
                                                    className="p-4"
                                                    style={{ color: 'var(--professional-text-secondary)' }}
                                                >
                                                    {upload.rowCount?.toLocaleString() || '-'}
                                                </td>
                                                <td
                                                    className="p-4"
                                                    style={{ color: 'var(--professional-text-secondary)' }}
                                                >
                                                    {upload.columnCount || '-'}
                                                </td>
                                                <td
                                                    className="p-4 text-sm"
                                                    style={{ color: 'var(--professional-text-subtle)' }}
                                                >
                                                    {formatDate(upload.createdAt)}
                                                </td>
                                                <td className="p-4">
                                                    <span
                                                        className="px-3 py-1 rounded-full text-xs font-semibold"
                                                        style={{
                                                            backgroundColor: upload.analyzed
                                                                ? 'var(--professional-green-glow)'
                                                                : 'rgba(255, 255, 255, 0.05)',
                                                            color: upload.analyzed
                                                                ? 'var(--professional-green-light)'
                                                                : 'var(--professional-text-subtle)',
                                                            border: `1px solid ${upload.analyzed
                                                                ? 'var(--professional-green-dark)'
                                                                : 'rgba(255, 255, 255, 0.1)'}`,
                                                        }}
                                                    >
                                                        {upload.analyzed ? '✓ Analyzed' : 'Pending'}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-right">
                                                    <Button
                                                        onClick={() => handleDelete(upload.id)}
                                                        disabled={deleting === upload.id}
                                                        variant="outline"
                                                        size="sm"
                                                        isLoading={deleting === upload.id}
                                                        className="transition-all duration-150"
                                                        style={{
                                                            borderColor: 'rgba(239, 68, 68, 0.5)',
                                                            color: 'rgb(252, 165, 165)',
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                                                            e.currentTarget.style.borderColor = 'rgb(239, 68, 68)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.backgroundColor = 'transparent';
                                                            e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)';
                                                        }}
                                                    >
                                                        Delete
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
