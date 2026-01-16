"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteDocument(documentId: string) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Unauthorized");

    // Verify ownership
    const doc = await prisma.document.findUnique({
        where: { id: documentId },
    });

    if (!doc) throw new Error("Document not found");
    if (doc.userId !== session.user.id) throw new Error("Unauthorized");

    await prisma.document.delete({
        where: { id: documentId },
    });

    revalidatePath("/dashboard");
    redirect("/dashboard");
}
