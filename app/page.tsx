export default function InnerSoulInsightLanding() {
  return (
    <div className="min-h-screen bg-[#07111F] text-white overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(79,209,197,0.15),transparent_40%)] pointer-events-none"></div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07111F]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              InnerSoulInsight
            </h1>

            <p className="text-xs uppercase tracking-[0.35em] text-[#4FD1C5] mt-1">
              Preventive Emotional Intelligence
            </p>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-white/70 text-sm">
            <a href="#problem" className="hover:text-[#4FD1C5] transition">
              Problem
            </a>

            <a href="#technology" className="hover:text-[#4FD1C5] transition">
              Technology
            </a>

            <a href="#vision" className="hover:text-[#4FD1C5] transition">
              Vision
            </a>

            <a href="#founder" className="hover:text-[#4FD1C5] transition">
              Founder
            </a>

            <a href="#contact" className="hover:text-[#4FD1C5] transition">
              Contact
            </a>
          </nav>

          <a
            href="https://forms.gle/"
            target="_blank"
            className="bg-[#4FD1C5] text-[#07111F] px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
          >
            Join Beta
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div>
            <p className="uppercase tracking-[0.35em] text-[#4FD1C5] text-sm mb-8">
              AI-Powered Preventive Wellness Infrastructure
            </p>

            <h2 className="text-5xl md:text-7xl font-bold leading-[1.02] mb-8">
              Detecting Emotional Burnout Before It Becomes Visible.
            </h2>

            <p className="text-xl text-white/65 leading-relaxed mb-10 max-w-2xl">
              InnerSoulInsight is building emotionally intelligent AI systems
              designed to identify silent stress patterns, nervous system
              overload, and emotional instability before they escalate into
              visible emotional breakdowns.
            </p>

            {/* TRUST BAR */}
            <div className="flex flex-wrap gap-4 mb-10">
              <div className="bg-white/5 border border-white/10 px-5 py-3 rounded-2xl">
                <p className="text-[#4FD1C5] font-bold text-xl">AI + EQ</p>
                <p className="text-white/50 text-sm">
                  Emotional Intelligence Layer
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 px-5 py-3 rounded-2xl">
                <p className="text-[#4FD1C5] font-bold text-xl">
                  Preventive
                </p>
                <p className="text-white/50 text-sm">
                  Early Emotional Detection
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 px-5 py-3 rounded-2xl">
                <p className="text-[#4FD1C5] font-bold text-xl">Human</p>
                <p className="text-white/50 text-sm">
                  Human-Centered Intelligence
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-5">
              <a
                href="https://forms.gle/"
                target="_blank"
                className="bg-[#4FD1C5] text-[#07111F] px-8 py-4 rounded-2xl font-semibold text-lg hover:scale-105 transition shadow-2xl shadow-[#4FD1C5]/20"
              >
                Request Early Access
              </a>

              <a
                href="https://www.linkedin.com/in/swatisharma-innersoulinsight/"
                target="_blank"
                className="border border-white/15 hover:border-[#4FD1C5] hover:text-[#4FD1C5] px-8 py-4 rounded-2xl text-lg transition"
              >
                Founder LinkedIn
              </a>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">
            <div className="absolute inset-0 bg-[#4FD1C5]/10 blur-3xl rounded-full"></div>

            <div className="relative bg-white/[0.04] border border-white/10 backdrop-blur-2xl rounded-[36px] p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-white/40 uppercase tracking-wide text-sm">
                    SoulMirror™ AI
                  </p>

                  <h3 className="text-3xl font-bold mt-2">
                    Emotional Pattern Recognition
                  </h3>
                </div>

                <div className="h-20 w-20 rounded-full border-4 border-[#4FD1C5] flex items-center justify-center text-[#4FD1C5] font-bold text-xl">
                  AI
                </div>
              </div>

              {/* SIGNAL GRAPH */}
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 mb-5">
                <p className="text-white/50 text-sm mb-4">
                  Neural Stress Signal Mapping
                </p>

                <div className="h-28 rounded-2xl bg-gradient-to-r from-[#4FD1C5]/20 via-cyan-400/10 to-transparent flex items-end gap-2 px-4 pb-4 overflow-hidden">
                  <div className="w-3 bg-[#4FD1C5]/60 rounded-full h-[25%]"></div>
                  <div className="w-3 bg-[#4FD1C5] rounded-full h-[60%]"></div>
                  <div className="w-3 bg-cyan-300 rounded-full h-[35%]"></div>
                  <div className="w-3 bg-[#4FD1C5] rounded-full h-[78%]"></div>
                  <div className="w-3 bg-cyan-200 rounded-full h-[50%]"></div>
                  <div className="w-3 bg-[#4FD1C5] rounded-full h-[90%]"></div>
                  <div className="w-3 bg-cyan-300 rounded-full h-[65%]"></div>
                  <div className="w-3 bg-[#4FD1C5] rounded-full h-[40%]"></div>
                  <div className="w-3 bg-cyan-100 rounded-full h-[72%]"></div>
                </div>
              </div>

              {/* CREDENTIAL CARDS */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                  <p className="text-white/40 text-sm mb-2">
                    Core Focus
                  </p>

                  <h4 className="text-xl font-semibold">
                    Preventive Wellness
                  </h4>
                </div>

                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                  <p className="text-white/40 text-sm mb-2">
                    Intelligence Layer
                  </p>

                  <h4 className="text-xl font-semibold">
                    Human-Centered AI
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section
        id="problem"
        className="py-28 border-t border-white/5"
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.35em] text-[#4FD1C5] text-sm mb-6">
            The Problem
          </p>

          <h3 className="text-4xl md:text-6xl font-bold leading-tight mb-10">
            Emotional collapse rarely happens suddenly.
          </h3>

          <p className="text-white/65 text-xl leading-relaxed">
            Stress patterns build silently for months before they become visible
            emotional exhaustion, anxiety, burnout, or breakdown. Current
            wellness systems react too late. InnerSoulInsight is building toward
            emotionally intelligent preventive detection systems.
          </p>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section
        id="technology"
        className="py-28 bg-white/[0.02] border-y border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.35em] text-[#4FD1C5] text-sm mb-6">
              Technology Infrastructure
            </p>

            <h3 className="text-4xl md:text-6xl font-bold mb-8">
              Emotional intelligence powered by AI-driven signal analysis.
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Signal Capture",
                desc: "Extract subtle emotional and physiological indicators through smartphone-based intelligence systems.",
              },
              {
                title: "AI Interpretation",
                desc: "Analyze patterns associated with emotional overload and nervous system stress accumulation.",
              },
              {
                title: "Preventive Insight",
                desc: "Generate emotionally intelligent wellness insights before visible burnout occurs.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#101A2A] border border-white/10 rounded-[32px] p-8 hover:border-[#4FD1C5]/40 transition"
              >
                <div className="h-14 w-14 rounded-2xl bg-[#4FD1C5]/10 text-[#4FD1C5] flex items-center justify-center text-xl font-bold mb-6">
                  {index + 1}
                </div>

                <h4 className="text-2xl font-semibold mb-5">
                  {item.title}
                </h4>

                <p className="text-white/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.35em] text-[#4FD1C5] text-sm mb-6">
              Why InnerSoulInsight
            </p>

            <h3 className="text-4xl md:text-5xl font-bold">
              Reactive wellness is outdated.
            </h3>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-white/10">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left p-6">Traditional Systems</th>
                  <th className="text-left p-6 text-[#4FD1C5]">
                    InnerSoulInsight
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-t border-white/5">
                  <td className="p-6 text-white/60">
                    Detect distress after visible symptoms
                  </td>

                  <td className="p-6 text-[#4FD1C5]">
                    Focus on early emotional pattern detection
                  </td>
                </tr>

                <tr className="border-t border-white/5">
                  <td className="p-6 text-white/60">
                    Reactive intervention
                  </td>

                  <td className="p-6 text-[#4FD1C5]">
                    Preventive emotional intelligence
                  </td>
                </tr>

                <tr className="border-t border-white/5">
                  <td className="p-6 text-white/60">
                    Generic wellness advice
                  </td>

                  <td className="p-6 text-[#4FD1C5]">
                    AI-driven personalized insight systems
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section
        id="founder"
        className="py-28 border-t border-white/5"
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.35em] text-[#4FD1C5] text-sm mb-6">
            Founder
          </p>

          <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
            Building emotionally intelligent technology for the future of human
            wellness.
          </h3>

          <p className="text-white/65 text-xl leading-relaxed max-w-3xl mx-auto mb-10">
            Founded by Swati Sharma, InnerSoulInsight combines emotional
            intelligence, human behavioral understanding, and preventive AI
            systems into a future-facing emotional wellness infrastructure.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="mailto:swati.sharma@innersoulinsight.com"
              className="bg-[#C7A76C] text-[#07111F] px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Contact Founder
            </a>

            <a
              href="https://www.linkedin.com/in/swatisharma-innersoulinsight/"
              target="_blank"
              className="border border-white/15 hover:border-[#4FD1C5] hover:text-[#4FD1C5] px-8 py-4 rounded-2xl transition"
            >
              View LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-24 border-t border-white/5"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.35em] text-[#4FD1C5] text-sm mb-6">
            Contact
          </p>

          <h3 className="text-4xl font-bold mb-8">
            Join the movement toward preventive emotional intelligence.
          </h3>

          <div className="space-y-4 text-lg text-white/70">
            <p>
              General Inquiries:{" "}
              <span className="text-[#4FD1C5]">
                info@innersoulinsight.com
              </span>
            </p>

            <p>
              Founder Contact:{" "}
              <span className="text-[#4FD1C5]">
                swati.sharma@innersoulinsight.com
              </span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 mt-10">
            <a
              href="https://instagram.com/innersoulinsight"
              target="_blank"
              className="border border-white/10 px-6 py-3 rounded-xl hover:border-[#4FD1C5] hover:text-[#4FD1C5] transition"
            >
              Instagram
            </a>

            <a
              href="https://facebook.com/innersoulinsight"
              target="_blank"
              className="border border-white/10 px-6 py-3 rounded-xl hover:border-[#4FD1C5] hover:text-[#4FD1C5] transition"
            >
              Facebook
            </a>

            <a
              href="https://www.linkedin.com/in/swatisharma-innersoulinsight/"
              target="_blank"
              className="border border-white/10 px-6 py-3 rounded-xl hover:border-[#4FD1C5] hover:text-[#4FD1C5] transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>© 2026 InnerSoulInsight. All rights reserved.</p>

          <div className="flex gap-6">
            <a
              href="https://instagram.com/innersoulinsight"
              target="_blank"
              className="hover:text-[#4FD1C5] transition"
            >
              Instagram
            </a>

            <a
              href="https://facebook.com/innersoulinsight"
              target="_blank"
              className="hover:text-[#4FD1C5] transition"
            >
              Facebook
            </a>

            <a
              href="https://www.linkedin.com/in/swatisharma-innersoulinsight/"
              target="_blank"
              className="hover:text-[#4FD1C5] transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}