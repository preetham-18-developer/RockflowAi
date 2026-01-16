export default function DashboardPage() {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 animate-fadeIn">
            <div className="max-w-md space-y-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[var(--netflix-red)] to-[var(--maroon-primary)] rounded-2xl flex items-center justify-center mb-6 shadow-[var(--shadow-xl)] animate-float">
                    <span className="text-5xl">📁</span>
                </div>
                <h3 className="text-3xl font-bold gradient-text mb-3">
                    No document selected
                </h3>
                <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
                    Select a PDF from the sidebar or upload a new one to unleash the power of AI analysis.
                </p>

                <div className="pt-6 flex flex-col gap-3">
                    <div className="glass-card p-4 rounded-xl border border-[var(--glass-border)] text-left">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">✨</span>
                            <div>
                                <h4 className="font-semibold text-[var(--foreground)] mb-1">Intelligent Analysis</h4>
                                <p className="text-sm text-[var(--foreground-muted)]">Get AI-powered insights tailored to your role</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-4 rounded-xl border border-[var(--glass-border)] text-left">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">⚡</span>
                            <div>
                                <h4 className="font-semibold text-[var(--foreground)] mb-1">Lightning Fast</h4>
                                <p className="text-sm text-[var(--foreground-muted)]">Process documents in seconds, not hours</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
