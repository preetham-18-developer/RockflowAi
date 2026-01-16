import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { getCSVUploads } from '../actions';
import { CSVAnalyticsClient } from './client';

export default async function CSVAnalyticsPage() {
    const session = await auth();

    if (!session?.user?.id) {
        redirect('/login');
    }

    if (session.user.role !== 'PROFESSIONAL') {
        redirect('/dashboard');
    }

    const uploads = await getCSVUploads();

    return <CSVAnalyticsClient uploads={uploads} />;
}
