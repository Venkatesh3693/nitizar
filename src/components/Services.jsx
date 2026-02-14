const services = [
  { title: 'Fertility Consultation', image: '/images/Fertility.jpg' },
  {
    title: 'Infertility Evaluation & Treatment',
    image: '/images/Infertility-Evaluation-and-Treatment.png',
  },
  {
    title: 'Gynecologic Evaluation & Treatment',
    image: '/images/Gynecologic-Evaluation-and-Treatment-m.png',
  },
  { title: 'Menstrual Disorders', image: '/images/Menstrual-Disorders-m.png' },
  { title: 'Laparoscopy', image: '/images/Laparoscopy-m.png' },
  { title: 'Hysteroscopy', image: '/images/Hysteroscopy-m.png' },
  {
    title: 'Polycystic Ovarian Disease',
    image: '/images/Polycystic-Ovarian-Disease-m.png',
  },
  { title: 'Ovulation Induction', image: '/images/Ovulation-Induction-m.png' },
  {
    title: 'Fertility Preservation',
    image: '/images/Fertility-Preservation-m.png',
  },
]

function ServiceCard({ title, image }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full bg-gray-50">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
          {title}
        </h3>
      <a
        href="#"
        className="mt-3 inline-flex text-sm font-semibold text-teal-700 transition group-hover:text-blue-700"
      >
        Read more
      </a>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section className="bg-[#faf5f6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Here&apos;s how we can help you
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Clear guidance, modern diagnostics, and treatment plans designed for
            your comfort and goals.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} title={s.title} image={s.image} />
          ))}
        </div>
      </div>
    </section>
  )
}
