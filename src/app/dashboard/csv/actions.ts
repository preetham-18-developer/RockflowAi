'use server';

import { auth } from '@/auth';
import { prisma } from '@/lib/db';
import { parseCSV, validateCSV } from '@/server/csv-parser';
import { redirect } from 'next/navigation';

export async function uploadCSVAction(formData: FormData) {
    const session = await auth();

    if (!session?.user?.id) {
        throw new Error('Not authenticated');
    }

    if (session.user.role !== 'PROFESSIONAL') {
        throw new Error('CSV upload is only available for professional users');
    }

    const file = formData.get('file') as File;

    if (!file) {
        throw new Error('No file provided');
    }

    if (!file.name.endsWith('.csv')) {
        throw new Error('Only CSV files are allowed');
    }

    const fileSize = file.size;
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (fileSize > maxSize) {
        throw new Error('File size exceeds 10MB limit');
    }

    // Read file content
    const content = await file.text();

    // Parse CSV
    const parseResult = await parseCSV(content);

    // Validate CSV
    const validation = validateCSV(parseResult);

    if (!validation.valid) {
        throw new Error(`CSV validation failed: ${validation.errors.join(', ')}`);
    }

    // Save to database
    const csvUpload = await prisma.csvUpload.create({
        data: {
            userId: session.user.id,
            filename: file.name,
            fileSize,
            rowCount: parseResult.rowCount,
            columnCount: parseResult.columnCount,
            previewData: JSON.stringify(parseResult.previewData),
            analyzed: false,
        },
    });

    return { success: true, id: csvUpload.id };
}

export async function getCSVUploads() {
    const session = await auth();

    if (!session?.user?.id) {
        return [];
    }

    const uploads = await prisma.csvUpload.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            filename: true,
            fileSize: true,
            rowCount: true,
            columnCount: true,
            analyzed: true,
            createdAt: true,
        },
    });

    return uploads;
}

export async function getCSVUploadDetail(id: string) {
    const session = await auth();

    if (!session?.user?.id) {
        redirect('/login');
    }

    const upload = await prisma.csvUpload.findUnique({
        where: { id, userId: session.user.id },
    });

    if (!upload) {
        throw new Error('CSV upload not found');
    }

    return {
        ...upload,
        previewData: upload.previewData ? JSON.parse(upload.previewData) : [],
    };
}

export async function deleteCSVUpload(id: string) {
    const session = await auth();

    if (!session?.user?.id) {
        throw new Error('Not authenticated');
    }

    await prisma.csvUpload.delete({
        where: { id, userId: session.user.id },
    });

    return { success: true };
}
