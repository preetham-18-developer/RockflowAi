import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function OverviewTab({ document }: { document: any }) {
    return (
        <div className="space-y-6 max-w-3xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Document Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-gray-500 block">Title</span>
                            <span className="font-medium">{document.title}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block">File Size</span>
                            <span className="font-medium">{(document.fileSize / 1024).toFixed(2)} KB</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block">Page Count</span>
                            <span className="font-medium">{document.pageCount}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block">Uploaded On</span>
                            <span className="font-medium">{new Date(document.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block">Task Status</span>
                            <span className="font-medium text-amber-600">Ready for Analysis</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
                <strong>Tip:</strong> Switch to the "AI Workspace" tab to start analyzing this document.
            </div>

            <div className="pt-8 border-t border-gray-100">
                <DeleteDocumentButton documentId={document.id} />
            </div>
        </div>
    );
}

import { deleteDocument } from "@/app/dashboard/[id]/delete-action";
import { Button } from "@/components/ui/button";
import { useState } from "react";

function DeleteDocumentButton({ documentId }: { documentId: string }) {
    const [loading, setLoading] = useState(false);

    return (
        <form action={async () => {
            if (!confirm("Are you sure you want to delete this document? This cannot be undone.")) return;
            setLoading(true);
            await deleteDocument(documentId);
        }}>
            <Button variant="danger" type="submit" isLoading={loading} size="sm">
                Delete Document
            </Button>
        </form>
    )
}
