const services = [
  {
    title: "Online Workshops",
    desc: "Live, interactive sessions you can join from anywhere in the world.",
    image:
      "https://images.unsplash.com/photo-1593810450967-f9c42742e326?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Corporate Sessions",
    desc: "Bring calm, focus and resilience to your team with tailored programs.",
    image:
      "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Personal Coaching",
    desc: "One-on-one journeys designed around your unique goals and lifestyle.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Yoga for Strong Spine",
    desc: "Targeted practice for posture, mobility and a pain-free back.",
    image:
      "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Gut Health & Immunity",
    desc: "Food, breath and movement combined to strengthen body from within.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Mindful Living",
    desc: "Practical mindfulness woven into your everyday routines.",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Services() {
  return (
    <section id="workshops" className="section bg-white">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="eyebrow">What we offer</span>
            <h2 className="heading-display mt-3">
              Workshops &amp; <span className="text-brand-yellow">Coaching</span>
            </h2>
          </div>
          <p className="md:max-w-md text-brand-muted">
            Carefully crafted programs that blend ancient yogic wisdom with
            modern science — for individuals, professionals and organizations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group overflow-hidden rounded-3xl bg-brand-cream border border-black/5 hover:shadow-xl transition"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-brand-muted text-sm leading-relaxed">
                  {s.desc}
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center text-sm font-semibold text-brand-dark hover:text-brand-yellow"
                >
                  Learn more <span className="ml-2">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
