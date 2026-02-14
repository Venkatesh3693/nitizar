export default function FertilitySolutions() {
  return (
    <section className="bg-[#faf5f6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-white shadow-sm lg:grid-cols-2">
          <div className="p-8 sm:p-10">
            <div className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              About Us
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Fertility Solutions Tailored For You
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Every story is different. We focus on a clear, personalized plan that
              respects your timeline and supports you with transparency.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-[#ec6aa5] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Explore Treatments
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-300"
              >
                Book a Consultation
              </a>
            </div>
          </div>

          <div className="relative bg-[#8a4a93] p-8 sm:p-10">
            <div className="pointer-events-none absolute inset-0 opacity-25">
              <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
              <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-black/20 blur-3xl" />
            </div>
            <div className="relative flex items-center justify-between gap-6">
              <img
                src="/images/logo-white.png"
                alt=""
                className="h-14 w-auto"
                loading="lazy"
              />
              <img
                src="/images/dr_ambili-best-doctor-in-kerala.png"
                alt=""
                className="h-40 w-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
