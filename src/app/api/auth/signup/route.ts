import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { saveUserToFirebase, logSignupEvent } from "@/lib/firebase-service";

const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, password } = signupSchema.parse(body);

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                passwordHash,
                role: "PENDING", // Role will be selected next
            },
        });

        // Save user to Firebase Firestore
        try {
            await saveUserToFirebase(user.id, { email: user.email, role: user.role });
            await logSignupEvent(user.email);
        } catch (firebaseError) {
            // Log Firebase error but don't fail the signup
            console.error("Firebase sync error:", firebaseError);
        }

        return NextResponse.json({ success: true, userId: user.id });
    } catch (error: any) {
        return NextResponse.json({ error: error.message || "Invalid request" }, { status: 400 });
    }
}
