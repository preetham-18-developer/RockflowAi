import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

// Simplistic schema for login validation
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
    secret: process.env.AUTH_SECRET || "fallback-secret-for-dev",
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsedCredentials = loginSchema.safeParse(credentials);

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data;

                    const user = await prisma.user.findUnique({
                        where: { email },
                    });

                    if (!user) return null;

                    const passwordsMatch = await bcrypt.compare(password, user.passwordHash);
                    if (passwordsMatch) return user;
                }

                return null;
            },
        }),
    ],
    pages: {
        signIn: "/login",
        newUser: "/signup", // Redirect here if needed, or just let them signup
    },
    callbacks: {
        async session({ session, token }) {
            if (session.user && token.sub) {
                session.user.id = token.sub;
                session.user.role = token.role as string;
            }
            return session;
        },
        async jwt({ token, user }) {
            // Initial sign in
            if (user) {
                token.sub = user.id;
                token.role = user.role;
            } else if (token.sub) {
                // Subsequent calls: Fetch latest role from DB to ensure updates (like Role Selection) are reflected
                const u = await prisma.user.findUnique({ where: { id: token.sub } });
                if (u) {
                    token.role = u.role;
                }
            }
            return token;
        }
    },
    session: {
        strategy: "jwt",
    },
});
