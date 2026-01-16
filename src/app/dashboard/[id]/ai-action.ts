"use server";

import { callAI, UserRole, AIMode } from "@/server/ai";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";

export async function sendMessage(
    documentId: string,
    message: string,
    mode: AIMode,
    pageRange: string
) {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error("Unauthorized");

        const doc = await prisma.document.findUnique({
            where: { id: documentId },
            include: { pages: true }
        });

        if (!doc) throw new Error("Document not found");

        const pdfContext = doc.pages[0]?.text.substring(0, 5000) || "";

        // Normalize role to lowercase to match AI service expectations
        const role = (session.user.role || "").toLowerCase() as UserRole;

        const responseText = await callAI({
            role,
            mode,
            pdfContext,
            userMessage: message,
        });

        return responseText;
    } catch (error) {
        console.error("SERVER ACTION ERROR:", error);
        return `Error: ${error instanceof Error ? error.message : "Internal Server Error"}`;
    }
}
