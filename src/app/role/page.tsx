import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { RoleSelection } from "./role-selection";

export default async function RolePage() {
    const session = await auth();
    if (!session) redirect("/login");

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-br from-[var(--background)] via-[var(--background-elevated)] to-[var(--background)] relative overflow-hidden">
            {/* Premium background effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(229,9,20,0.06),transparent_50%)]"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--netflix-red)] rounded-full blur-[140px] opacity-10 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--gold-primary)] rounded-full blur-[140px] opacity-5 animate-pulse" style={{ animationDelay: '1.5s' }}></div>

            <div className="relative z-10 max-w-5xl w-full space-y-10 animate-fadeIn">
                <div className="text-center space-y-4">
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-4">
                        <span className="gradient-text">Choose Your Experience</span>
                    </h1>
                    <p className="text-xl text-[var(--foreground-muted)] max-w-2xl mx-auto">
                        Select a mode tailored to your needs. You can change this anytime.
                    </p>
                </div>

                <RoleSelection userId={session.user?.id} />
            </div>
        </div>
    );
}
