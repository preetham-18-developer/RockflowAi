import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const session = await auth();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-br from-[var(--background)] via-[var(--background-elevated)] to-[var(--background)] text-center relative overflow-hidden">
      {/* Premium animated background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_rgba(229,9,20,0.1),transparent_50%)] animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_rgba(212,175,55,0.05),transparent_40%)]"></div>

      {/* Premium glow orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-[var(--netflix-red)] rounded-full blur-[120px] opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[var(--gold-primary)] rounded-full blur-[140px] opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-5xl w-full space-y-8">
        {/* Hero section */}
        <div className="space-y-6 animate-fadeIn">
          <h1 className="text-7xl md:text-8xl font-extrabold tracking-tight text-[var(--foreground)] mb-4 drop-shadow-[0_0_30px_rgba(229,9,20,0.3)]">
            <span className="gradient-text">RoleFlow AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto leading-relaxed font-light">
            The premium PDF intelligence workspace that adapts to you.
          </p>
          <p className="text-lg text-[var(--foreground-subtle)] max-w-2xl mx-auto">
            Whether you're studying for an exam or preparing for a board meeting, experience AI-powered analysis like never before.
          </p>
        </div>

        {/* Premium CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slideInUp pt-4">
          <Link href="/signup">
            <Button
              variant="netflix"
              size="lg"
              className="min-w-[200px] text-lg font-bold shadow-[var(--shadow-xl)] hover:shadow-[var(--glow-netflix-strong)]"
            >
              Get Started
            </Button>
          </Link>
          <Link href="/login">
            <Button
              variant="outline"
              size="lg"
              className="min-w-[200px] text-lg"
            >
              Sign In
            </Button>
          </Link>
        </div>

        {/* Premium feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 animate-slideInUp" style={{ animationDelay: '0.2s' }}>
          <div className="glass-card rounded-xl p-6 hover:scale-[1.05] transition-all duration-200 border border-[var(--glass-border)] hover:border-[var(--netflix-red)]">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">Adaptive Intelligence</h3>
            <p className="text-sm text-[var(--foreground-muted)]">AI that understands your context and adapts to your needs</p>
          </div>

          <div className="glass-card rounded-xl p-6 hover:scale-[1.05] transition-all duration-200 border border-[var(--glass-border)] hover:border-[var(--netflix-red)]" style={{ animationDelay: '0.1s' }}>
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">Lightning Fast</h3>
            <p className="text-sm text-[var(--foreground-muted)]">Instant analysis with premium performance</p>
          </div>

          <div className="glass-card rounded-xl p-6 hover:scale-[1.05] transition-all duration-200 border border-[var(--glass-border)] hover:border-[var(--netflix-red)]" style={{ animationDelay: '0.2s' }}>
            <div className="text-4xl mb-3">🔒</div>
            <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">Secure & Private</h3>
            <p className="text-sm text-[var(--foreground-muted)]">Your documents, protected with enterprise-grade security</p>
          </div>
        </div>
      </div>
    </div>
  );
}
