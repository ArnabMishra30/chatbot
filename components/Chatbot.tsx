"use client";

import { useEffect, useRef, useState } from "react";

type Msg = {
  id: number;
  role: "bot" | "user";
  text: string;
  chips?: string[];
};

type Reply = { text: string; chips?: string[] };

const QUICK_CHIPS = [
  "I have trouble sleeping",
  "How will it help me?",
  "Show me programs",
  "Book a session",
];

const INITIAL_TEXT =
  "Namaste 🙏 I'm the Happiness Gurukul assistant. I can help with sleep concerns, our workshops, pricing, and bookings. What brings you here today?";

const intents: Array<{
  match: RegExp;
  reply: (input: string) => Reply;
}> = [
  // Greetings
  {
    match: /\b(hi|hello|hey|namaste|hola|good\s?(morning|evening|afternoon))\b/i,
    reply: () => ({
      text:
        "Hello! I'm glad you're here. Are you looking to improve your sleep, or would you like to know about our programmes?",
      chips: ["I can't sleep at night", "How will it help me?", "Show me programs"],
    }),
  },

  // ─── Specific medical / demographic groups ──────────────
  {
    match: /\b(sleep apnea|apnoea|snor(e|ing)|cpap)\b/i,
    reply: () => ({
      text:
        "Sleep apnea and chronic snoring are medical conditions — please continue working with your doctor or sleep specialist. Our programmes *complement* medical care by reducing stress and improving breath quality, which often eases symptoms.",
      chips: ["Show me programs", "Book a free call"],
    }),
  },
  {
    match: /\b(pregnan|prenatal|postpartum|maternity|trimester)\b/i,
    reply: () => ({
      text:
        "Sophrology and gentle breath-work are wonderful during pregnancy 🤰. Shruti adapts every practice to be safe and supportive for each trimester. Please share your stage when you book a discovery call.",
      chips: ["Book a free call", "Show me programs"],
    }),
  },
  {
    match: /\b(my (kid|child|son|daughter|baby|toddler|teen)|kid'?s sleep|baby('?s)? sleep)\b/i,
    reply: () => ({
      text:
        "We don't have a dedicated kids' programme yet, but parents who join often see ripple effects in their children's sleep — calmer evenings at home create calmer nights for everyone. Mention it on your discovery call for personalised tips.",
      chips: ["Book a free call", "Show me programs"],
    }),
  },
  {
    match:
      /\b(sleeping pill|sleep aid|medication|medicine|melatonin|alprazolam|drug|pharma|alternative to medic)/i,
    reply: () => ({
      text:
        "Many of our students arrive specifically to reduce reliance on sleeping pills 💊. Our methods are 100% natural — breath, body and mind.\n\n**Important:** please continue any prescribed medication and consult your doctor before reducing it. Most students find their natural rhythm returns within 4–6 weeks and they reduce or stop sleep aids on their own.",
      chips: ["Book a free call", "How long does it take?"],
    }),
  },

  // ─── General concerns ──────────────────────────────────
  {
    match:
      /\b(can'?t sleep|trouble sleeping|insomnia|awake|restless|sleepless|sleep issue|wake up|night ?wak)/i,
    reply: () => ({
      text:
        "I'm sorry you're going through that — you're not alone. Most of our students arrive with similar struggles and find real relief.\n\nShruti's approach blends sophrology, breath-work and yoga nidra to calm the nervous system before bed. A great starting point is our **Sleep Reset Workshop** (4 sessions) or a **1-on-1 Sleep Coaching** package.\n\nWould you like to book a free 15-minute discovery call?",
      chips: ["Book a free call", "How will it help me?", "How long does it take?"],
    }),
  },
  {
    match: /\b(stress|anxious|anxiety|worry|overthink|burn ?out|panic)\b/i,
    reply: () => ({
      text:
        "Stress is the number one reason people lose sleep. Shruti's breath-work and sophrology techniques are designed exactly for racing minds.\n\nI'd suggest the **1-on-1 Coaching** for personalised care, or join the **Sleep Reset Workshop** for a guided group reset.",
      chips: ["Book a free call", "How will it help me?", "Pricing"],
    }),
  },

  // ─── Specific programmes (must come BEFORE general program intent) ──
  {
    match: /\b(sleep reset)\b/i,
    reply: () => ({
      text:
        "🌙 **Sleep Reset Workshop**\n• 4 live online sessions (90 min each)\n• Guided sophrology + breath practices\n• Sleep journal & personalised tips\n• Lifetime access to recordings\n\nNext batch: starts the first Saturday of every month. ₹2,500.",
      chips: ["Book a free call", "Beginner friendly?", "Other programs"],
    }),
  },
  {
    match: /\b(1-?on-?1|one-?on-?one|coaching|personal session|private session)\b/i,
    reply: () => ({
      text:
        "🧘 **1-on-1 Sleep Coaching with Shruti**\n• 6-week personalised journey\n• Weekly 60-min private sessions\n• Custom evening routine + practices\n• WhatsApp support between sessions\n\nInvestment: ₹15,000 – ₹25,000 depending on the package.",
      chips: ["Book a free call", "How long does it take?", "Other programs"],
    }),
  },
  {
    match: /\b(corporate|company|team|employee|office|workplace)\b/i,
    reply: () => ({
      text:
        "🏢 **Corporate Wellness Sessions** are tailored for teams of 10–500. We design a programme around sleep, stress, focus and breath — delivered live online or on-site.\n\nWould you like to share a few details so Shruti's team can send a custom proposal?",
      chips: ["Get a proposal", "Book a free call", "Other programs"],
    }),
  },

  // ─── General programme list ────────────────────────────
  {
    match: /\b(program|workshop|course|service|offering|class|other program)/i,
    reply: () => ({
      text:
        "Here are our most popular programmes:\n\n🌙 **Sleep Reset Workshop** — 4 live sessions to fall asleep faster and stay asleep.\n🧘 **1-on-1 Sleep Coaching** — personalised 6-week journey with Shruti.\n🌬️ **Breath & Sophrology Course** — 21-day calm-mind program.\n🏢 **Corporate Wellness** — sleep & stress sessions for your team.\n\nWhich one would you like to know more about?",
      chips: ["Sleep Reset Workshop", "1-on-1 Coaching", "Corporate Wellness"],
    }),
  },

  // ─── Educational ───────────────────────────────────────
  {
    match: /\b(sophrology)\b/i,
    reply: () => ({
      text:
        "Sophrology is a gentle blend of **relaxation, visualisation and mindful movement** developed in the 1960s by neuropsychiatrist Alfonso Caycedo. It calms the nervous system without medication and is particularly powerful for sleep, stress and emotional resilience.",
      chips: ["How is it different from meditation?", "Show me programs"],
    }),
  },
  {
    match: /\b(difference|how is.*different|vs (meditation|yoga|therapy)|versus|compare)\b/i,
    reply: () => ({
      text:
        "Great question! Meditation focuses purely on awareness; **sophrology adds gentle body movement and visualisation** to release tension *before* the mind quiets. Many students find it far easier as a starting point — your body relaxes first, the mind follows naturally.\n\nIt's also different from talk-therapy: we're not analysing the past, we're *training* the body and breath to enter calm states on demand.",
      chips: ["Show me programs", "Book a free call"],
    }),
  },
  {
    match: /\b(tip|advice|suggest|fall asleep|tonight|right now)\b/i,
    reply: () => ({
      text:
        "Try this tonight 🌙\n\n1. Dim screens 30 minutes before bed.\n2. Lie down and try the **4-7-8 breath**: inhale 4s, hold 7s, exhale 8s. Repeat 4 times.\n3. Imagine warmth flowing from forehead to toes.\n\nIf this resonates, our Sleep Reset Workshop goes much deeper.",
      chips: ["Tell me about the workshop", "Book a free call"],
    }),
  },

  // ─── Benefits / outcomes ───────────────────────────────
  {
    match:
      /\b(benefit|advantage|gain|outcome|why.*join|why.*should|what.*get|how.*help.*me|how will it help|transform|improve.*life)\b/i,
    reply: () => ({
      text:
        "Most students notice real shifts within 1–2 weeks ✨:\n\n• Falling asleep in 10–15 min (instead of tossing for hours)\n• Fewer night-wakings, deeper rest\n• Calmer mornings, sharper focus\n• Less anxiety, more energy\n• Reduced reliance on sleeping pills\n• Better mood, weight and immunity\n\nBy week 4–6, sleep quality improves dramatically — and the skills stay with you for life.",
      chips: ["How long does it take?", "Will it work for me?", "Book a free call"],
    }),
  },

  // ─── Timeline / duration of therapy ───────────────────
  {
    match:
      /\b(how long|how soon|how many week|timeline|how fast|when.*see|when.*notice|see.*result|how quick|usual time|time taken|duration)\b/i,
    reply: () => ({
      text:
        "Most students feel calmer after the **very first session** 🌿. Real changes — falling asleep in under 15 minutes — typically show by **week 2**. The full transformation takes **4–6 weeks** of consistent practice (just 5–10 min/day at home).\n\n• Sleep Reset Workshop runs over **4 weeks**\n• 1-on-1 Coaching runs over **6 weeks**\n• Breath & Sophrology Course is **21 days**",
      chips: ["Book a free call", "How will it help me?", "Show me programs"],
    }),
  },

  // ─── Therapy timing / time of day ─────────────────────
  {
    match:
      /\b(timing|time of day|what time|session at|class at|when.*conduct|when.*hold|therapy time|therpy time|slot)\b/i,
    reply: () => ({
      text:
        "Sessions are flexible to fit your life ⏰:\n\n• **Group workshops** — typically Saturday/Sunday 7–8:30 PM IST\n• **1-on-1 coaching** — schedule directly with Shruti, mornings (6–9 AM) or evenings (7–10 PM) IST\n• **International students** — we accommodate most time zones\n\nPick what works for you on your discovery call.",
      chips: ["Book a free call", "Online or offline?", "Show me programs"],
    }),
  },

  // ─── Frequency / commitment ───────────────────────────
  {
    match:
      /\b(how often|frequency|per week|once.*week|how many session|number of session|weekly|every day|daily practice|commitment)\b/i,
    reply: () => ({
      text:
        "Here's the typical commitment 📆:\n\n• **1-on-1 Coaching** — 1 weekly 60-min live session for 6 weeks + 5–10 min daily home practice\n• **Sleep Reset Workshop** — 4 weekly 90-min sessions + a short daily practice\n• **Breath & Sophrology Course** — 21 days, 10 min/day\n\nThe daily home practice is what creates lasting change — small, consistent, doable.",
      chips: ["How long does it take?", "What do I need at home?", "Book a free call"],
    }),
  },

  // ─── Online vs offline / format ──────────────────────
  {
    match:
      /\b(online|offline|in[- ]?person|where.*conduct|where.*hold|location|venue|remote|virtual|zoom|google meet|in[- ]?studio|where is)\b/i,
    reply: () => ({
      text:
        "All sessions run **live online via Zoom** 💻 — join from anywhere: bedroom, hotel, office.\n\n• Workshops are recorded so you can re-watch any time\n• 1-on-1 coaching is live only (private + interactive)\n• We occasionally host **in-person retreats** in Mumbai/Goa — ask us about upcoming dates",
      chips: ["What do I need at home?", "Show me programs", "Book a free call"],
    }),
  },

  // ─── Beginner friendly ───────────────────────────────
  {
    match:
      /\b(beginner|first.?time|new to|never.*tried|never.*yoga|never.*meditate|complete novice|inexperienced|not.*flexible|am i too)/i,
    reply: () => ({
      text:
        "Absolutely yes 💛 — most of our students start as **complete beginners**. No yoga background, no meditation experience, no flexibility required. Shruti guides every breath and movement step by step.\n\nIf you can lie down and listen, you can do this.",
      chips: ["Show me programs", "Book a free call", "What do I need at home?"],
    }),
  },

  // ─── Setup / what to wear ────────────────────────────
  {
    match:
      /\b(what.*wear|equipment|need.*at home|need.*for|prepare|setup|set-up|mat|cushion|space|requirement|gear)\b/i,
    reply: () => ({
      text:
        "You only need 🪷:\n\n• Comfortable clothes\n• A quiet space (or headphones)\n• A device with internet for Zoom\n\nNice-to-haves: a yoga mat, blanket and small cushion. We send you a simple setup checklist after you book.",
      chips: ["Book a free call", "Online or offline?", "Show me programs"],
    }),
  },

  // ─── Languages ───────────────────────────────────────
  {
    match: /\b(language|hindi|english|gujarati|marathi|spoken in|conducted in)\b/i,
    reply: () => ({
      text:
        "Sessions are conducted primarily in **English**, with **Hindi** explanations whenever helpful. Course material for the Sleep Reset Workshop is bilingual.",
      chips: ["Show me programs", "Book a free call"],
    }),
  },

  // ─── Free trial ──────────────────────────────────────
  {
    match: /\b(free trial|free session|sample session|preview|try before|test drive|free class|try.*free)\b/i,
    reply: () => ({
      text:
        "Yes! 🎁 Your **first 15-min discovery call** with Shruti is completely free — no obligation. We also send a free *Calm Mind* guided breathing audio when you join our newsletter.",
      chips: ["Book the free call", "Show me programs"],
    }),
  },

  // ─── Pricing ─────────────────────────────────────────
  {
    match: /\b(price|pricing|cost|fee|charge|how much|rate|payment|emi|installment)\b/i,
    reply: () => ({
      text:
        "Here's a quick price list 💰:\n\n• **Sleep Reset Workshop** — ₹2,500\n• **Breath & Sophrology Course** — ₹4,900\n• **1-on-1 Sleep Coaching** — ₹15,000–₹25,000\n• **Corporate Sessions** — custom quote\n\n✨ The first 15-minute discovery call is always **free**.",
      chips: ["Book the free call", "Refund policy?", "Show me programs"],
    }),
  },

  // ─── Cancellation / refund ───────────────────────────
  {
    match: /\b(refund|cancel|money back|guarantee|return.*policy|withdraw)\b/i,
    reply: () => ({
      text:
        "We stand by our work 🤝:\n\n• **Workshops** — 7-day money-back guarantee\n• **1-on-1 Coaching** — sessions can be rescheduled up to 24 hours in advance, no penalty\n• **Cancellations** within 24 hours of a session are non-refundable but can be rolled forward as credit",
      chips: ["Book a free call", "Pricing", "Show me programs"],
    }),
  },

  // ─── Privacy ─────────────────────────────────────────
  {
    match: /\b(privacy|confidential|disclose|secret|safe.*share|kept private)\b/i,
    reply: () => ({
      text:
        "Everything you share with Shruti is **strictly confidential** 🔒. 1-on-1 sessions are 100% private — no recordings, no notes shared with anyone. Workshops are kept to small batches (max 15) for a safe, supportive feel.",
      chips: ["Book a free call", "Show me programs"],
    }),
  },

  // ─── Will it work for me / specific case ─────────────
  {
    match:
      /\b(will it work|does it work|work for me|my case|tried everything|tried.*before|chronic|for years|nothing.*work|hopeless|skeptical)\b/i,
    reply: () => ({
      text:
        "Most students who come to Shruti have *tried many things* — therapy, pills, apps, supplements. The Gurukul approach is different because it combines **body, breath and mind** in one programme.\n\nBook a free 15-min discovery call — Shruti will listen to your story and tell you honestly whether she can help.",
      chips: ["Book a free call", "How will it help me?", "Show me programs"],
    }),
  },

  // ─── After programme / sustainability ────────────────
  {
    match:
      /\b(after.*(program|course)|long.term|long-term|sustain|maintain|continue|relapse|forever|once.*done|graduate|alumni)\b/i,
    reply: () => ({
      text:
        "The skills you learn are yours **for life** ♾️. Most graduates keep a 5–10 min daily practice that anchors their sleep forever.\n\nAlumni perks:\n• Monthly group practice sessions (free)\n• Private community for ongoing support\n• 20% off all future workshops",
      chips: ["Show me programs", "Book a free call"],
    }),
  },

  // ─── Booking ─────────────────────────────────────────
  {
    match: /\b(book|appointment|schedule|reserve|sign ?up|register|discovery|free call|book the)\b/i,
    reply: () => ({
      text:
        "Wonderful! 🎉 Here's how to book your free 15-minute discovery call:\n\n1. Click **Make an Appointment** at the top of the page\n2. Or share your name, email and preferred time below — Shruti's team will reach out within 24 hours.\n\nLooking forward to having you in the Gurukul!",
      chips: ["Email me details", "What happens on the call?"],
    }),
  },
  {
    match: /\b(what happens|on the call|first call|expect)\b/i,
    reply: () => ({
      text:
        "On your free discovery call, Shruti will:\n• Listen to your sleep story\n• Identify the root cause (stress, routine, environment)\n• Suggest the best programme for *you*\n\nNo obligation, no pressure — just clarity.",
      chips: ["Book the free call", "Show me programs"],
    }),
  },

  // ─── About ───────────────────────────────────────────
  {
    match: /\b(shruti|founder|teacher|coach|about|who)\b/i,
    reply: () => ({
      text:
        "**Shruti Maheshwari** is the founder of Happiness Gurukul. After 15 years in fashion and event design, she became a lifestyle coach, certified in classical yoga and sophrology. She has guided 10,000+ people to better sleep and calmer minds.",
      chips: ["Show me programs", "Book a free call"],
    }),
  },

  // ─── Other yoga programmes ──────────────────────────
  {
    match: /\b(yoga|meditation|nidra|asana|spine|gut|immunity|posture)\b/i,
    reply: () => ({
      text:
        "We offer specialised yoga workshops too — **Yoga for Strong Spine**, **Gut Health & Immunity**, and **Mindful Living**. Each combines movement, breath and rest to address a specific need.",
      chips: ["Show me programs", "Book a free call"],
    }),
  },

  // ─── Contact ────────────────────────────────────────
  {
    match: /\b(contact|email|phone|whatsapp|reach|number|call you)\b/i,
    reply: () => ({
      text:
        "You can reach us at **hello@happinessgurukul.com** or use the *Make an Appointment* button at the top. We reply within 24 hours, every weekday.",
      chips: ["Book a free call", "Show me programs"],
    }),
  },

  // ─── Polite closers ─────────────────────────────────
  {
    match: /\b(thank|thanks|thx|appreciate)\b/i,
    reply: () => ({
      text: "You're so welcome 💛 Wishing you deep, peaceful sleep tonight.",
      chips: ["Book a free call", "Show me programs"],
    }),
  },
  {
    match: /\b(bye|goodbye|see you|cya|good ?night)\b/i,
    reply: () => ({
      text: "Take care! 🌙 Sweet dreams from all of us at Happiness Gurukul.",
    }),
  },
  {
    match: /\b(yes|yeah|sure|ok|okay|please)\b/i,
    reply: () => ({
      text:
        "Great! Click **Make an Appointment** in the top menu to grab your free 15-minute slot, or tell me a bit about your sleep so I can point you to the right programme.",
      chips: ["I can't sleep at night", "Show me programs"],
    }),
  },
];

const FALLBACK: Reply = {
  text:
    "I'm a demo assistant, so I might not have that answer yet — but Shruti would love to help. Want to book a free 15-min discovery call, or see our programs?",
  chips: ["Book a free call", "Show me programs", "Pricing"],
};

function getReply(input: string): Reply {
  const text = input.toLowerCase();
  for (const intent of intents) {
    if (intent.match.test(text)) return intent.reply(input);
  }
  return FALLBACK;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, role: "bot", text: INITIAL_TEXT, chips: QUICK_CHIPS },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const teaserRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  // Show teaser greeting shortly after page load
  useEffect(() => {
    const t = setTimeout(() => setShowTeaser(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // Hide teaser as soon as the user opens the chat
  useEffect(() => {
    if (open) setShowTeaser(false);
  }, [open]);

  // Click outside the panel/teaser closes them; Esc also closes the panel
  useEffect(() => {
    if (!open && !showTeaser) return;

    const handlePointer = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      const insideLauncher = launcherRef.current?.contains(target);
      const insidePanel = panelRef.current?.contains(target);
      const insideTeaser = teaserRef.current?.contains(target);

      if (insideLauncher) return;
      if (open && !insidePanel) setOpen(false);
      if (showTeaser && !insideTeaser) setShowTeaser(false);
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (open) setOpen(false);
        if (showTeaser) setShowTeaser(false);
      }
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("touchstart", handlePointer);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("touchstart", handlePointer);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open, showTeaser]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;

    setMessages((m) => [...m, { id: idRef.current++, role: "user", text }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = getReply(text);
      setTyping(false);
      setMessages((m) => [
        ...m,
        { id: idRef.current++, role: "bot", text: reply.text, chips: reply.chips },
      ]);
    }, 650 + Math.random() * 350);
  };

  return (
    <>
      {/* Teaser greeting bubble */}
      <div
        ref={teaserRef}
        className={`fixed bottom-24 right-4 sm:right-6 z-[55] w-[calc(100vw-2rem)] sm:w-[320px] max-w-[340px] transition-all duration-500 ${
          showTeaser && !open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <div className="relative rounded-2xl rounded-br-sm bg-white shadow-2xl border border-black/10 p-4 pr-8">
          <button
            aria-label="Dismiss"
            onClick={() => setShowTeaser(false)}
            className="absolute top-2 right-2 grid h-6 w-6 place-items-center rounded-full text-brand-muted hover:bg-black/5 text-lg leading-none"
          >
            ×
          </button>
          <div className="flex items-start gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-yellow text-brand-dark text-xs font-bold">
              HG
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-brand-dark">
                Gurukul Assistant
              </div>
              <p className="mt-1 text-sm text-brand-dark/80 leading-relaxed">
                Namaste 🙏 I&apos;m the Happiness Gurukul assistant. I can help
                with sleep concerns, workshops, pricing and bookings.
              </p>
              <button
                onClick={() => setOpen(true)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-dark text-brand-yellow text-xs font-semibold px-3 py-1.5 hover:scale-[1.02] transition"
              >
                Chat with us →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating launcher — hidden on mobile when chat is open (chat goes fullscreen there) */}
      <button
        ref={launcherRef}
        aria-label={open ? "Close chat" : "Open chat"}
        onClick={() => setOpen((o) => !o)}
        className={`fixed bottom-6 right-6 z-[70] h-14 w-14 place-items-center rounded-full bg-brand-yellow text-brand-dark shadow-2xl transition hover:scale-105 ${
          open ? "hidden sm:grid" : "grid"
        }`}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z" />
            </svg>
            <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-brand-dark text-[10px] font-bold text-brand-yellow animate-pulse">
              1
            </span>
          </>
        )}
      </button>

      {/* Chat panel — fullscreen on mobile, floating card on desktop */}
      <div
        ref={panelRef}
        className={`fixed z-[60] inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[380px] sm:max-w-[420px] sm:origin-bottom-right transition-all duration-200 ${
          open
            ? "scale-100 opacity-100"
            : "pointer-events-none opacity-0 sm:scale-90"
        }`}
      >
        <div className="flex h-full sm:h-[560px] sm:max-h-[80vh] flex-col overflow-hidden bg-white shadow-2xl border border-black/10 sm:rounded-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 bg-brand-dark text-white px-4 py-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-yellow text-brand-dark font-bold">
              HG
            </div>
            <div className="flex-1">
              <div className="font-semibold leading-tight">Gurukul Assistant</div>
              <div className="flex items-center gap-1.5 text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Online · typically replies instantly
              </div>
            </div>
            <button
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="text-white/70 hover:text-brand-yellow text-xl leading-none"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto bg-brand-cream/40 px-4 py-4 space-y-4"
          >
            {messages.map((m) => (
              <div key={m.id}>
                <div
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {m.role === "bot" && (
                    <div className="mr-2 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-yellow text-brand-dark text-xs font-bold">
                      HG
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] sm:max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-brand-yellow text-brand-dark rounded-br-sm"
                        : "bg-white text-brand-dark rounded-bl-sm shadow-sm border border-black/5"
                    }`}
                    dangerouslySetInnerHTML={{
                      __html: m.text.replace(
                        /\*\*(.+?)\*\*/g,
                        '<strong>$1</strong>'
                      ),
                    }}
                  />
                </div>

                {m.chips && m.chips.length > 0 && (
                  <div className="mt-2 ml-10 flex flex-wrap gap-2">
                    {m.chips.map((c) => (
                      <button
                        key={c}
                        onClick={() => send(c)}
                        className="rounded-full border border-brand-dark/20 bg-white px-3 py-1.5 text-xs font-medium text-brand-dark hover:bg-brand-yellow hover:border-brand-yellow transition"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex items-end gap-2">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-brand-yellow text-brand-dark text-xs font-bold">
                  HG
                </div>
                <div className="rounded-2xl rounded-bl-sm bg-white shadow-sm border border-black/5 px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-brand-dark/40 animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 rounded-full bg-brand-dark/40 animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 rounded-full bg-brand-dark/40 animate-bounce" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-black/10 bg-white px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about sleep, programs, pricing..."
              className="flex-1 rounded-full bg-brand-cream/60 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-yellow"
            />
            <button
              type="submit"
              aria-label="Send"
              className="grid h-10 w-10 place-items-center rounded-full bg-brand-dark text-brand-yellow hover:scale-105 transition disabled:opacity-50"
              disabled={!input.trim()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 21l21-9L2 3l5 9-5 9z" />
              </svg>
            </button>
          </form>

          <div className="bg-white text-center text-[10px] text-brand-muted/60 pb-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            Demo bot · Powered by Happiness Gurukul
          </div>
        </div>
      </div>
    </>
  );
}
