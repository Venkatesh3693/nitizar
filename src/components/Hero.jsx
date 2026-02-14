export default function Hero() {
  return (
    <section className="relative flex min-h-screen overflow-hidden bg-gradient-to-r from-[#6a4aa4] via-[#8a4a93] to-[#d4639f] pt-28">
      <style>{`@keyframes nitizarFadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.nitizar-fade-in{animation:nitizarFadeIn 900ms ease-out both}`}</style>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-28 h-24 w-24 rounded-2xl bg-white/10" />
        <div className="absolute left-24 top-56 h-20 w-20 rounded-2xl bg-white/10" />
        <div className="absolute left-10 top-[420px] h-24 w-24 rounded-2xl bg-white/10" />
        <div className="absolute -left-20 top-40 h-[520px] w-[520px] rounded-full bg-white/10" />
        <div className="absolute right-[120px] top-[170px] h-[360px] w-[360px] rounded-full bg-white/10" />
        <div className="absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-black/10" />
        <div className="absolute left-0 top-0 h-full w-full opacity-[0.08]">
          <div className="absolute -left-28 top-32 select-none text-[260px] font-semibold leading-none text-white">
            u
          </div>
        </div>
      </div>

      <div
        id="herocontent"
        className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 sm:px-6 lg:px-8"
      >
        <div className="grid w-full items-center gap-10 lg:gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center gap-4 lg:justify-start">
              <div className="h-px w-10 bg-white/40" />
              <div className="text-xs font-medium tracking-widest text-white/70">
                Roots clinic
              </div>
            </div>

            <h1 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Expertise in Women&apos;s Health, Adolescence to Menopause
            </h1>

            <div className="mt-8 flex flex-row flex-wrap justify-center gap-4 lg:justify-start">
              <a
                href="#"
                className="inline-flex w-[160px] items-center justify-center rounded-md bg-[#de6aa7] px-7 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Book Appointment
              </a>
              <a
                href="#"
                className="inline-flex w-[160px] items-center justify-center rounded-md bg-[#3bb54a] px-7 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Book via app
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute left-4 top-8 z-50 rounded-2xl bg-white p-4 shadow-lg sm:left-10 sm:top-28">
              <div className="h-24 w-24 rounded-xl bg-white">
                <img
                  src="/images/favicon-png.png"
                  alt=""
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="mt-2 text-center text-[10px] font-medium text-slate-700">
                <span>Caring for Women at</span>
                <span className="ms-1 font-semibold text-[#FFCBA4]">Every Step</span>
              </div>
            </div>

            <div id="imgintro" className="relative aspect-[1/1] w-full lg:aspect-[3/4]">
              <img
                src="/images/dr-ambili.png"
                alt="Dr. Ambily"
                className="nitizar-fade-in absolute inset-0 h-full w-full object-contain"
                loading="eager"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-10 right-10 hidden h-40 w-40 rounded-full bg-white/20 blur-3xl lg:block" />
          </div>
        </div>
      </div>
    </section>
  )
}
