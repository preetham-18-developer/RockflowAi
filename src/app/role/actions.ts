"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { updateUserRoleInFirebase } from "@/lib/firebase-service";

export async function setRole(role: string) {
    const session = await auth();
    if (!session?.user?.email) throw new Error("Not authenticated");

    if (role !== "STUDENT" && role !== "PROFESSIONAL") {
        throw new Error("Invalid role");
    }

    const user = await prisma.user.update({
        where: { email: session.user.email },
        data: { role },
    });

    // Update role in Firebase (non-blocking for instant UX)
    // Fire-and-forget: runs in background without blocking redirect
    updateUserRoleInFirebase(user.id, role).catch((firebaseError) => {
        console.error("Firebase role update error:", firebaseError);
    });

    revalidatePath("/role");
    redirect("/dashboard");
}
