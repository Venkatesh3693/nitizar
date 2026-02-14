const points = [
  'Personalized fertility solutions',
  "Holistic women's health support",
  'Modern maternal care',
]

export default function Features() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="order-2 lg:order-1">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-gray-50">
            <img
              src="/images/Gynecologic.jpg"
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Compassionate Care and Empowering Expertise.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            From adolescence to menopause, our approach combines clinical
            precision with calm, supportive guidance.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#ec6aa5]" />
                <div className="text-base font-medium text-slate-800">{p}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
