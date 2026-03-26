export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-16 sm:px-10">
        <header className="mb-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg font-bold text-white shadow-lg shadow-blue-500/10"
              aria-hidden
            >
              TG
            </span>
            <div>
              <p className="text-sm font-medium text-slate-400">Toll Gates</p>
              <p className="text-xs text-slate-500">بوابات</p>
            </div>
          </div>
          <p className="text-sm text-slate-400">
            <span className="font-mono text-xs text-slate-500">v0.1.0</span>
            {" · "}
            Next.js 15 LTS
          </p>
        </header>

        <section className="flex flex-1 flex-col justify-center gap-10">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              منصة بوابات احترافية
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Toll Gates — هيكل جاهز للتطوير والنشر على{" "}
              <strong className="font-medium text-white">GitHub</strong> و{" "}
              <strong className="font-medium text-white">Hostinger</strong>.
              ابدأ بإضافة الوحدات التجارية والربط مع أنظمة الدفع والمرور.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                ar: "واجهة عربية كاملة",
                en: "Full RTL Arabic UI baseline",
              },
              {
                ar: "TypeScript + Tailwind v4",
                en: "Typed, modern styling",
              },
              {
                ar: "جاهز للإنتاج",
                en: "Build & start scripts for hosting",
              },
            ].map((item) => (
              <article
                key={item.ar}
                className="rounded-2xl border border-white/10 bg-[var(--surface)]/80 p-5 backdrop-blur-sm"
              >
                <h2 className="font-medium text-white">{item.ar}</h2>
                <p className="mt-2 text-sm text-slate-400">{item.en}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <code className="rounded-lg border border-white/10 bg-black/30 px-4 py-2 font-mono text-sm text-slate-300">
              npm install && npm run dev
            </code>
          </div>
        </section>

        <footer className="mt-24 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Toll Gates — wasalstor-web
        </footer>
      </div>
    </main>
  );
}
