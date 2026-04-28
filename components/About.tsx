export default function About() {
  return (
    <section id="about" className="section bg-brand-dark text-white">
      <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden border-4 border-brand-yellow/40">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80"
              alt="Shruti Maheshwari"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-brand-yellow text-brand-dark px-6 py-4 rounded-2xl shadow-xl font-display text-2xl">
            15+ years
            <span className="block text-xs font-sans uppercase tracking-widest">
              Experience
            </span>
          </div>
        </div>

        <div>
          <span className="eyebrow">About the founder</span>
          <h2 className="heading-display mt-3">
            Hi, I&apos;m <span className="text-brand-yellow">Shruti Maheshwari</span>
          </h2>
          <p className="mt-6 text-white/80 leading-relaxed">
            After 15 years in the world of fashion and event design, I followed
            a quieter calling — to help others reconnect with themselves.
            Today, I&apos;m a lifestyle coach guiding people back to balance
            through fitness, sleep and emotional wellness.
          </p>
          <p className="mt-4 text-white/80 leading-relaxed">
            My approach blends classical yoga, sophrology and modern
            neuroscience into something simple and doable — practices that fit
            into real lives, not just retreat schedules.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { n: "500+", l: "Sessions" },
              { n: "20+", l: "Workshops" },
              { n: "10K+", l: "Lives Touched" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl text-brand-yellow">
                  {s.n}
                </div>
                <div className="text-xs uppercase tracking-widest text-white/60">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn-primary mt-10">
            Work With Me
          </a>
        </div>
      </div>
    </section>
  );
}
