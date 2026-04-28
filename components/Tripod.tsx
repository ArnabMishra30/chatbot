const pillars = [
  {
    title: "Breath",
    icon: "🌬️",
    text:
      "Breath is the bridge between body and mind. Conscious breathing techniques release stress and activate a new state of consciousness.",
  },
  {
    title: "Sleep",
    icon: "🌙",
    text:
      "Restorative sleep is medicine. Using sophrology methods, learn to fall asleep with ease and wake feeling renewed.",
  },
  {
    title: "Mind",
    icon: "🧘",
    text:
      "Drawing from the Yoga Sutras and the Eightfold Path of Ashtanga Yoga, train the mind to be steady, clear and content.",
  },
];

export default function Tripod() {
  return (
    <section className="section bg-brand-cream">
      <div className="container-narrow text-center">
        <span className="eyebrow">The Happiness Tripod</span>
        <h2 className="heading-display mt-3">
          Three pillars of a <span className="text-brand-yellow">balanced life</span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-brand-muted">
          True wellbeing rests on three legs. Strengthen each one, and life
          becomes lighter, brighter and far more joyful.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="group rounded-3xl bg-white p-8 text-left shadow-sm hover:shadow-xl transition border border-black/5"
            >
              <div className="text-5xl">{p.icon}</div>
              <h3 className="mt-6 font-display text-2xl">{p.title}</h3>
              <p className="mt-3 text-brand-muted leading-relaxed">{p.text}</p>
              <div className="mt-6 h-1 w-10 bg-brand-yellow rounded-full group-hover:w-20 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
