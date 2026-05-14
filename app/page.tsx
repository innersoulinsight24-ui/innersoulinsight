export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111F] text-white overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative px-6 py-24 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#0F1C2E] border border-teal-400/20 rounded-full px-4 py-2 text-sm text-teal-300 mb-6">
              Preventive Emotional Wellness Intelligence
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              Detecting Emotional Burnout Before It Becomes Visible
            </h1>

            <p className="text-gray-300 text-lg mt-8 leading-relaxed max-w-2xl">
              InnerSoulInsight™ is building an AI-powered emotional wellness ecosystem focused on identifying stress patterns, emotional instability, burnout indicators, and behavioral cycles before they become visible breakdowns.
            </p>

            <p className="text-gray-400 text-base mt-6 leading-relaxed max-w-2xl">
              We combine emotional intelligence, behavioral awareness, self-reflection systems, and preventive wellness frameworks to help individuals understand themselves at a deeper level.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a
                href="https://forms.gle/9uqQHMEEEwMGGao67"
                target="_blank"
                className="bg-teal-400 hover:bg-teal-300 text-black font-semibold px-8 py-4 rounded-2xl transition duration-300 text-center"
              >
                Join Beta Access
              </a>

              <a
                href="https://www.youtube.com/@InnerSoulInsight"
                target="_blank"
                className="border border-teal-400 text-teal-300 hover:bg-teal-400 hover:text-black font-semibold px-8 py-4 rounded-2xl transition duration-300 text-center"
              >
                Watch YouTube
              </a>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              Limited early-access onboarding currently open.
            </p>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative">
            <div className="bg-[#0F1C2E] border border-white/10 rounded-3xl p-8 shadow-2xl">

              <div className="flex justify-between items-center mb-8">
                <div>
                  <p className="text-sm text-gray-400">
                    Emotional Signal Activity
                  </p>

                  <h3 className="text-2xl font-semibold mt-1">
                    Stress Pattern Analysis
                  </h3>
                </div>

                <div className="w-4 h-4 rounded-full bg-teal-400 animate-pulse"></div>
              </div>

              <div className="space-y-5">
                {[65, 85, 45, 90, 70, 95, 50].map((height, index) => (
                  <div key={index} className="flex items-center gap-4">

                    <div className="w-24 text-sm text-gray-400">
                      Signal {index + 1}
                    </div>

                    <div className="flex-1 bg-[#13243A] rounded-full h-4 overflow-hidden">
                      <div
                        className="bg-teal-400 h-full rounded-full"
                        style={{ width: `${height}%` }}
                      ></div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 md:px-16 lg:px-24 py-20 border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-8">
            InnerSoulInsight™
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed">
            Most people do not recognize emotional collapse until it becomes impossible to ignore.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            Our mission is to help individuals identify emotional stress patterns, burnout indicators, and behavioral cycles before they evolve into larger breakdowns.
          </p>

        </div>
      </section>

      {/* SOCIALS */}
      <section className="px-6 md:px-16 lg:px-24 py-20 border-t border-white/5">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            Connect With Us
          </h2>

          <div className="flex flex-wrap justify-center gap-5">

            <a
              href="https://www.linkedin.com/in/swatisharma-innersoulinsight/"
              target="_blank"
              className="bg-[#0F1C2E] hover:bg-[#13243A] border border-white/10 px-6 py-4 rounded-2xl transition"
            >
              LinkedIn
            </a>

            <a
              href="https://www.youtube.com/@InnerSoulInsight"
              target="_blank"
              className="bg-[#0F1C2E] hover:bg-[#13243A] border border-white/10 px-6 py-4 rounded-2xl transition"
            >
              YouTube
            </a>

            <a
              href="https://www.instagram.com/innersoulinsight"
              target="_blank"
              className="bg-[#0F1C2E] hover:bg-[#13243A] border border-white/10 px-6 py-4 rounded-2xl transition"
            >
              Instagram
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10 px-6 md:px-16 lg:px-24">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">

          <p>
            © 2026 InnerSoulInsight™. All rights reserved.
          </p>

          <div className="flex gap-6">

            <a
              href="mailto:info@innersoulinsight.com"
              className="hover:text-teal-300 transition"
            >
              info@innersoulinsight.com
            </a>

            <a
              href="mailto:swati.sharma@innersoulinsight.com"
              className="hover:text-teal-300 transition"
            >
              Founder Contact
            </a>

          </div>

        </div>

      </footer>

    </main>
  );
}