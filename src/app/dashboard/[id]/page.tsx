import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { redirect, notFound } from "next/navigation";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";

interface WorkspacePageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function WorkspacePage({ params }: WorkspacePageProps) {
    const session = await auth();
    if (!session?.user?.id) redirect("/login");

    const { id } = await params;

    const doc = await prisma.document.findUnique({
        where: { id, userId: session.user.id },
        include: {
            chatSessions: {
                orderBy: { createdAt: "desc" },
                take: 1,
                include: { messages: true }
            }
        }
    });

    if (!doc) notFound();

    // Load user role to pass to client
    const role = session.user.role as "STUDENT" | "PROFESSIONAL";

    return (
        <div className="h-full flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center shrink-0">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">{doc.title}</h1>
                    <p className="text-xs text-gray-500">{doc.pageCount} pages • {doc.fileSize} bytes</p>
                </div>
                {/* Add context selection or other top-level controls here if needed */}
            </div>

            <div className="flex-1 overflow-hidden">
                <WorkspaceShell document={doc} role={role} />
            </div>
        </div>
    );
}
