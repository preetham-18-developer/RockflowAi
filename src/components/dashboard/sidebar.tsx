import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";
import Link from "next/link";

export async function Sidebar() {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) return null;

    const documents = await prisma.document.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        select: { id: true, title: true, pageCount: true, createdAt: true }
    });

    return (
        <aside className="w-72 glass-card border-r border-[var(--glass-border)] flex flex-col h-full backdrop-blur-lg">
            {/* STUDENT: PDF Section Only */}
            {session.user?.role === 'STUDENT' && (
                <>
                    <div className="p-4 border-b border-[var(--glass-border)]">
                        <h2 className="text-sm font-semibold text-[var(--foreground-muted)] mb-4 uppercase tracking-wider flex items-center gap-2">
                            <span className="text-lg">📁</span>
                            Your PDFs
                        </h2>
                        <Link href="/dashboard/upload">
                            <Button
                                className="w-full shadow-[var(--shadow-md)] hover:shadow-[var(--glow-netflix)]"
                                size="md"
                                variant="netflix"
                            >
                                <span className="text-lg mr-2">+</span>
                                Upload PDF
                            </Button>
                        </Link>
                    </div>

                    <div className="flex-1 overflow-y-auto p-3 space-y-2">
                        {documents.length === 0 ? (
                            <div className="text-center py-12 px-4">
                                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[var(--netflix-red)] to-[var(--maroon-primary)] rounded-full flex items-center justify-center opacity-50">
                                    <span className="text-2xl">📄</span>
                                </div>
                                <p className="text-[var(--foreground-subtle)] text-sm">
                                    No PDFs yet.
                                </p>
                                <p className="text-[var(--foreground-subtle)] text-xs mt-1">
                                    Upload one to start learning
                                </p>
                            </div>
                        ) : (
                            documents.map(doc => (
                                <Link
                                    key={doc.id}
                                    href={`/dashboard/${doc.id}`}
                                    className="block p-3 rounded-lg hover:bg-[var(--surface-hover)] transition-all duration-150 group border border-transparent hover:border-[var(--netflix-red)] hover:scale-[1.02]"
                                >
                                    <div className="font-medium text-sm text-[var(--foreground)] truncate group-hover:text-[var(--netflix-red)] transition-colors">
                                        📄 {doc.title}
                                    </div>
                                    <div className="text-xs text-[var(--foreground-subtle)] mt-1.5 flex justify-between items-center">
                                        <span className="bg-[var(--surface-elevated)] px-2 py-0.5 rounded">
                                            {doc.pageCount} pages
                                        </span>
                                        <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </>
            )}

            {/* PROFESSIONAL: CSV Section Only */}
            {session.user?.role === 'PROFESSIONAL' && (
                <>
                    <div className="p-4 border-b border-[var(--glass-border)]">
                        <h2
                            className="text-sm font-semibold mb-4 uppercase tracking-wider flex items-center gap-2"
                            style={{ color: 'var(--professional-text-muted)' }}
                        >
                            <span className="text-lg">📊</span>
                            CSV Data Analytics
                        </h2>
                        <Link href="/dashboard/csv/upload">
                            <Button
                                className="w-full mb-3 transition-all duration-150 hover:scale-[1.02]"
                                size="md"
                                style={{
                                    background: 'var(--professional-gradient-green)',
                                    color: 'white',
                                    boxShadow: 'var(--professional-glow)',
                                }}
                            >
                                <span className="text-lg mr-2">+</span>
                                Upload CSV
                            </Button>
                        </Link>
                        <Link href="/dashboard/csv/analytics">
                            <Button
                                className="w-full transition-all duration-150 hover:scale-[1.02]"
                                size="md"
                                variant="outline"
                                style={{
                                    borderColor: 'var(--professional-green-dark)',
                                    color: 'var(--professional-green-light)',
                                }}
                            >
                                <span className="text-lg mr-2">📈</span>
                                Analytics Dashboard
                            </Button>
                        </Link>
                    </div>

                    <div className="flex-1 overflow-y-auto p-3">
                        <div className="text-center py-12 px-4">
                            <div
                                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center opacity-70"
                                style={{
                                    background: 'var(--professional-gradient-green)',
                                }}
                            >
                                <span className="text-2xl">📁</span>
                            </div>
                            <p
                                className="text-sm mb-2"
                                style={{ color: 'var(--professional-text-secondary)' }}
                            >
                                Upload CSV files for analysis
                            </p>
                            <p
                                className="text-xs"
                                style={{ color: 'var(--professional-text-subtle)' }}
                            >
                                Track metrics, reports & data
                            </p>
                        </div>
                    </div>
                </>
            )}
        </aside>
    );
}
