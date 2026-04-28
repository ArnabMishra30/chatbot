"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    title: "Do what you love.",
    accent: "Love what you do.",
    subtitle:
      "A holistic path to balance your body, breath and mind — anchored in yoga, sophrology and mindful living.",
    image:
      "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "You spend a third of your life",
    accent: "sleeping. Reboot your dreams.",
    subtitle:
      "Restful sleep is the foundation of a calm mind and a strong body. Learn to truly rest.",
    image:
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Dare to be the best you.",
    accent: "Be fit. Body and Mind.",
    subtitle:
      "Workshops, coaching and tools to help you live consciously and feel genuinely good.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[idx];

  return (
    <section id="home" className="relative h-[88vh] min-h-[560px] overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${s.image})` }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />

      <div className="relative z-10 container-narrow h-full flex flex-col justify-center text-white">
        <span key={`eb-${idx}`} className="eyebrow fade-slide">
          Lifestyle • Wellness • Coaching
        </span>
        <h1
          key={`t-${idx}`}
          className="heading-display max-w-3xl mt-4 fade-slide"
        >
          {slide.title}
          <br />
          <span className="text-brand-yellow">{slide.accent}</span>
        </h1>
        <p
          key={`s-${idx}`}
          className="mt-6 max-w-xl text-lg text-white/85 fade-slide"
        >
          {slide.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#workshops" className="btn-primary">
            Explore Workshops
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 font-semibold text-white hover:bg-white hover:text-brand-dark transition"
          >
            Meet Shruti
          </a>
        </div>

        <div className="mt-12 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? "w-10 bg-brand-yellow" : "w-5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
