export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Browser Automation Made Simple
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Schedule browser actions<br />without writing code
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Record clicks, form fills, and navigation in Chrome — then schedule them to replay automatically on any interval you choose.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card tricks.</p>

        <div className="grid grid-cols-3 gap-6 mt-14 text-center">
          {[
            { icon: '⏺', label: 'Record Actions', desc: 'Click record and interact with any website naturally' },
            { icon: '🕐', label: 'Set Schedule', desc: 'Choose hourly, daily, or custom cron intervals' },
            { icon: '⚡', label: 'Auto-Replay', desc: 'Chrome extension replays your workflow silently' },
          ].map((f) => (
            <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="text-white font-semibold text-sm mb-1">{f.label}</div>
              <div className="text-[#8b949e] text-xs">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited recorded workflows',
              'Up to 50 scheduled automations',
              'Chrome extension included',
              'Hourly, daily & custom schedules',
              'Email alerts on failures',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Start Automating
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Do I need to know how to code?',
              a: 'No. Just install the Chrome extension, click Record, and interact with any website. The extension captures everything automatically.',
            },
            {
              q: 'What kinds of tasks can I automate?',
              a: 'Form submissions, data entry, report downloads, social media posting, price monitoring, and any repetitive browser workflow.',
            },
            {
              q: 'Will automations run even when my computer is off?',
              a: 'Schedules are managed in the cloud dashboard. The Chrome extension must be running on an active browser session to execute playback.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Chrome Tab Automator. All rights reserved.
      </footer>
    </main>
  )
}
