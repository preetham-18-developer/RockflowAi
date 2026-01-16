"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/auth";
import { parsePDF } from "@/server/pdf";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { withTimeout, TIMEOUT_CONFIGS, isTimeoutError } from "@/lib/timeout-utils";

export async function uploadPDF(formData: FormData) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Not authenticated");

    const file = formData.get("file") as File;
    if (!file) throw new Error("No file uploaded");

    if (file.type !== "application/pdf") {
        throw new Error("Invalid file type. Only PDFs are allowed.");
    }

    // Limit file size (e.g., 10MB) - though server config might limit it too (default 4.5MB in Vercel/Next)
    // For local dev, larger files might work but parsing might be slow.

    let doc;
    try {
        const buffer = Buffer.from(await file.arrayBuffer());

        // Parse PDF with 2-minute timeout to prevent infinite loading
        const parsedData = await withTimeout(
            parsePDF(buffer),
            TIMEOUT_CONFIGS.LONG, // 120 seconds
            "PDF processing is taking too long. Please try a smaller file or try again later."
        );

        doc = await prisma.document.create({
            data: {
                title: file.name,
                fileSize: file.size,
                pageCount: parsedData.pageCount,
                userId: session.user.id,
                pages: {
                    create: {
                        pageNumber: 1,
                        text: parsedData.text,
                    },
                },
            },
        });
    } catch (err: any) {
        console.error("Upload Error:", err);

        if (isTimeoutError(err)) {
            return { error: "Upload timed out. Please try a smaller PDF file." };
        }

        return { error: err.message || "Failed to process document." };
    }

    revalidatePath("/dashboard");
    redirect(`/dashboard/${doc.id}`);
}
