import { auth, signOut } from "@/auth";
import { Button } from "@/components/ui/button";

export async function TopNav() {
    const session = await auth();
    if (!session) return null;

    return (
        <header className="h-16 glass-card border-b border-[var(--glass-border)] px-6 flex items-center justify-between shrink-0 z-10 relative backdrop-blur-lg">
            <div className="flex items-center gap-3">
                <span className="text-2xl font-bold gradient-text">RoleFlow AI</span>
            </div>

            <div className="flex items-center gap-4">
                <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider ${session.user?.role === "STUDENT"
                        ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/30"
                        : "bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30"
                    }`}>
                    {session.user?.role || "GUEST"}
                </span>

                <span className="text-sm text-[var(--foreground-muted)] hidden md:block">
                    {session.user?.email}
                </span>

                <form action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/login" });
                }}>
                    <Button
                        variant="netflix"
                        size="sm"
                        className="font-bold"
                    >
                        Log out
                    </Button>
                </form>
            </div>
        </header>
    );
}
