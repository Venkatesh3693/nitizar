const blogs = [
  {
    date: 'Feb 05, 2026',
    title: 'Understanding Hormonal Balance: A Practical Guide',
    image: '/images/Gynecological-Health-Check-ups.png',
  },
  {
    date: 'Jan 22, 2026',
    title: 'Preparing for IVF: What to Expect and How to Plan',
    image: '/images/Fertility-specialist.png',
  },
  {
    date: 'Dec 18, 2025',
    title: "Nutrition & Lifestyle for Women's Long-Term Wellness",
    image: '/images/Infertility-Evaluation-and-Treatment-v.png',
  },
  {
    date: 'Nov 27, 2025',
    title: 'Menstrual Health: When to See a Specialist',
    image: '/images/Menstrual-Disorders-m.png',
  },
  {
    date: 'Oct 10, 2025',
    title: 'PCOS Care: Symptoms, Diagnosis, and Support',
    image: '/images/Polycystic-Ovarian-Disease-m.png',
  },
  {
    date: 'Sep 12, 2025',
    title: 'Fertility Preservation: Options and Timelines',
    image: '/images/Fertility-Preservation-m.png',
  },
]

function BlogCard({ date, title, image }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <div className="aspect-[16/10] w-full bg-gray-50">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
            {date}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold leading-snug text-slate-900 transition group-hover:text-blue-700">
          {title}
        </h3>
        <a
          href="#"
          className="mt-4 inline-flex text-sm font-semibold text-teal-700 transition group-hover:text-blue-700"
        >
          Read more
        </a>
      </div>
    </article>
  )
}

export default function Blogs() {
  return (
    <section className="bg-[#faf5f6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Latest Blogs
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Thoughtful insights to support informed decisions and confidence in
              your care journey.
            </p>
          </div>
          <a
            href="#"
            className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 hover:shadow md:inline-flex"
          >
            View all
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b) => (
            <BlogCard key={b.title} date={b.date} title={b.title} image={b.image} />
          ))}
        </div>
      </div>
    </section>
  )
}
