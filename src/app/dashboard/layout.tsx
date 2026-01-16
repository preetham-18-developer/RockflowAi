import { Sidebar } from "@/components/dashboard/sidebar";
import { TopNav } from "@/components/dashboard/top-nav";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();
    if (!session) redirect("/login");

    // If role is PENDING, send to role selection
    if (session.user?.role === "PENDING") {
        redirect("/role");
    }

    return (
        <div className="flex flex-col h-screen bg-gradient-to-br from-[var(--background)] via-[var(--background-elevated)] to-[var(--background)]">
            <TopNav />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 overflow-hidden relative flex flex-col">
                    {children}
                </main>
            </div>
        </div>
    );
}
