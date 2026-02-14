export default function HowItWorks() {
  const steps = [
    {
      title: 'Book an Appointment',
      description:
        'Choose a convenient time and share your concerns so we can prepare for your visit.',
      icon: '/images/how-it-works-icon-1.png',
    },
    {
      title: 'Meet the Specialist',
      description:
        'A calm, private consultation with clear guidance and evidence-based recommendations.',
      icon: '/images/how-it-works-icon-2.png',
    },
    {
      title: 'Personalized Care Plan',
      description:
        'A tailored plan with next steps, follow-ups, and support for your journey.',
      icon: '/images/how-it-works-icon-3.png',
    },
  ]

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Simple steps designed for comfort, clarity, and continuity of care.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map((s, idx) => (
            <div
              key={s.title}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#faf5f6]">
                  <img src={s.icon} alt="" className="h-7 w-7" loading="lazy" />
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {String(idx + 1).padStart(2, '0')}
                </div>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
