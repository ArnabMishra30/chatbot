export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/80 pt-16 pb-8 px-4 md:px-8">
      <div className="container-narrow grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <img
            src="/logo/HG-Logo-Black-Yellow-e1619550746796.png"
            alt="Happiness Gurukul"
            className="h-14 w-auto"
          />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            A school for everyday happiness — blending yoga, sophrology and
            mindful living to help you feel genuinely good.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#about" className="hover:text-brand-yellow">About</a></li>
            <li><a href="#workshops" className="hover:text-brand-yellow">Workshops</a></li>
            <li><a href="#blog" className="hover:text-brand-yellow">Blog</a></li>
            <li><a href="#testimonials" className="hover:text-brand-yellow">Testimonials</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold">Follow</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="hover:text-brand-yellow">Instagram</a></li>
            <li><a href="#" className="hover:text-brand-yellow">Facebook</a></li>
            <li><a href="#" className="hover:text-brand-yellow">LinkedIn</a></li>
            <li><a href="#" className="hover:text-brand-yellow">YouTube</a></li>
          </ul>
        </div>
      </div>

      <div className="container-narrow mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-xs text-white/50">
        <div>© {new Date().getFullYear()} Happiness Gurukul. All rights reserved.</div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-brand-yellow">Privacy Policy</a>
          <a href="#" className="hover:text-brand-yellow">Terms</a>
          <a href="#" className="hover:text-brand-yellow">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}
