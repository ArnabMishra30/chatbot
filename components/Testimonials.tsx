const testimonials = [
  {
    name: "Aarti Sharma",
    role: "Marketing Lead",
    quote:
      "Shruti's sleep workshop completely changed my evenings. I fall asleep faster and actually wake up rested for the first time in years.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Rahul Kapoor",
    role: "Founder, Tech Startup",
    quote:
      "The corporate breathing session was a hit with my team. People are calmer, more focused, and our meetings feel less reactive.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Meera Iyer",
    role: "Yoga Student",
    quote:
      "The Yoga for Strong Spine program gave me my back — and my confidence — back. Shruti teaches with such warmth and clarity.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section bg-brand-cream">
      <div className="container-narrow">
        <div className="text-center">
          <span className="eyebrow">Kind words</span>
          <h2 className="heading-display mt-3">
            Stories from <span className="text-brand-yellow">our community</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-3xl bg-white p-8 shadow-sm border border-black/5 flex flex-col"
            >
              <div className="text-brand-yellow text-3xl font-serif leading-none">
                &ldquo;
              </div>
              <blockquote className="mt-2 text-brand-muted leading-relaxed flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 pt-6 border-t border-black/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-brand-muted">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
