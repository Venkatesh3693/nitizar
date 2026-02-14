export default function AboutDoctor() {
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
            <div className="p-6 sm:p-8">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-50">
                <img
                  src="/images/dr-ambily-jose.png"
                  alt="Dr. Ambily Jose"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Hey, I am Dr. Ambily Jose
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Experienced obstetrician &amp; gynecologist providing compassionate
                care for women at every stage of life.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                I focus on evidence-based guidance, clear communication, and
                patient comfort—so you feel supported and informed throughout your
                care journey.
              </p>

              <div className="mt-6">
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-full bg-[#ec6aa5] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
