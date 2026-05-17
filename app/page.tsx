export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Remote Engineering Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Turn async standups into<br />
          <span className="text-[#58a6ff]">clear, actionable summaries</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          StandupAI connects to your Slack or Discord, collects daily updates, and delivers AI-powered reports that surface blockers and wins — so you lead, not scroll.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $10/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-left">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-3 font-semibold">Today's Summary · Engineering Team</p>
          <div className="space-y-2 text-sm">
            <p><span className="text-[#3fb950] font-semibold">✓ Achievements:</span> <span className="text-[#c9d1d9]">Auth flow shipped, CI pipeline fixed, design review completed.</span></p>
            <p><span className="text-[#f85149] font-semibold">⚠ Blockers:</span> <span className="text-[#c9d1d9]">API rate limit hitting staging. Waiting on design assets for onboarding.</span></p>
            <p><span className="text-[#58a6ff] font-semibold">→ Today:</span> <span className="text-[#c9d1d9]">3 members focusing on payments, 2 on docs.</span></p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] bg-[#161b22] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$10</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Slack &amp; Discord integration</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Daily AI-generated summaries</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Blocker &amp; achievement highlights</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Email &amp; dashboard delivery</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Up to 25 team members</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6 max-w-2xl mx-auto">
          <div className="border border-[#30363d] bg-[#161b22] rounded-xl p-5">
            <p className="font-semibold text-white mb-2">How does it collect standup messages?</p>
            <p className="text-[#8b949e] text-sm">You invite the StandupAI bot to your Slack or Discord channel. It listens for daily updates posted by your team and queues them for processing — no workflow changes needed.</p>
          </div>
          <div className="border border-[#30363d] bg-[#161b22] rounded-xl p-5">
            <p className="font-semibold text-white mb-2">When are summaries delivered?</p>
            <p className="text-[#8b949e] text-sm">Summaries are generated once per day at a time you configure. You receive them via email and can also view them on your dashboard at any time.</p>
          </div>
          <div className="border border-[#30363d] bg-[#161b22] rounded-xl p-5">
            <p className="font-semibold text-white mb-2">Is my team's data kept private?</p>
            <p className="text-[#8b949e] text-sm">Yes. Messages are processed securely and never used to train AI models. Data is retained only as long as needed to generate your summaries and is never shared with third parties.</p>
          </div>
        </div>
      </section>

      <footer className="mt-20 text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} StandupAI. All rights reserved.
      </footer>
    </main>
  );
}
