const posts = [
  {
    title: "The forgotten power of breath",
    excerpt:
      "How three minutes of conscious breathing can reset your nervous system and your day.",
    date: "Mar 14, 2026",
    image:
      "https://images.unsplash.com/photo-1474418397713-7ede21d49118?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Yoga sutras for modern life",
    excerpt:
      "Patanjali&apos;s timeless wisdom — translated into everyday practices for a busy mind.",
    date: "Feb 02, 2026",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Why your sleep is your superpower",
    excerpt:
      "Sophrology techniques that will change the way you fall asleep — starting tonight.",
    date: "Jan 18, 2026",
    image:
      "https://images.unsplash.com/photo-1455642305367-68834a9d4337?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="section bg-white">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="eyebrow">Happiness Blog</span>
            <h2 className="heading-display mt-3">
              Reads to <span className="text-brand-yellow">live well</span>
            </h2>
          </div>
          <a href="#" className="btn-outline !py-2 !px-5 text-sm w-fit">
            View all posts
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <article
              key={p.title}
              className="group rounded-3xl overflow-hidden border border-black/5 hover:shadow-xl transition bg-white"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                />
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-widest text-brand-muted">
                  {p.date}
                </div>
                <h3 className="mt-2 font-display text-xl leading-snug group-hover:text-brand-yellow transition">
                  {p.title}
                </h3>
                <p
                  className="mt-2 text-sm text-brand-muted"
                  dangerouslySetInnerHTML={{ __html: p.excerpt }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
