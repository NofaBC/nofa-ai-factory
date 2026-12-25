"use client";

/**
 * FounderVideo — Founder's Welcome section.
 * Placed between the Hero and the product discovery sections on the homepage.
 *
 * Performance notes:
 *   - preload="metadata"  loads only duration/dimensions, not the full file.
 *   - The video renders lazily (no autoplay), so it never delays page load.
 *   - Served from /founder-welcome.mp4 via Vercel Edge CDN.
 */
export default function FounderVideo() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl flex flex-col items-center gap-8">

        {/* Section heading */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Welcome to NOFA AI Factory™
          </h2>
          <p className="mt-2 text-base font-medium bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            Discover. Shape. Build.
          </p>
          <p className="mt-3 text-sm text-zinc-500 max-w-xl mx-auto leading-relaxed">
            A personal welcome from{" "}
            <span className="text-zinc-400 font-medium">Farhad Nasserghodsi</span>,
            Founder &amp; CEO of NOFA Business Consulting and NOFA AI Factory™.
          </p>
        </div>

        {/* Video player */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0d1117] shadow-2xl shadow-black/40">
          {/* 16:9 aspect-ratio wrapper */}
          <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
            <video
              className="absolute inset-0 w-full h-full object-contain bg-[#06060a]"
              controls
              preload="metadata"
              playsInline
              aria-label="Founder's Welcome — Farhad Nasserghodsi, NOFA AI Factory™"
            >
              <source src="/founder-welcome.mp4" type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
          </div>
        </div>

        {/* Skip nudge — lets visitors proceed without watching */}
        <p className="text-xs text-zinc-600">
          Ready to explore?{" "}
          <a href="#products" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">
            Browse the AI products below ↓
          </a>
        </p>

      </div>
    </section>
  );
}
