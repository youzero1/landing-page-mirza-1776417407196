export default function CTA() {
  return (
    <section className="py-24 hero-gradient px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
          Ready to ship
          <br />
          <span className="text-gradient">faster?</span>
        </h2>
        <p className="text-slate-300 text-xl mb-10 max-w-2xl mx-auto">
          Join 10,000+ teams that use LaunchPad to build better products. Start for free today — no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="w-full sm:w-auto bg-sky-500 hover:bg-sky-400 text-white font-bold text-lg px-10 py-4 rounded-xl transition-all shadow-lg shadow-sky-500/30"
          >
            Get Started Free
          </a>
          <a
            href="#"
            className="w-full sm:w-auto border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-semibold text-lg px-10 py-4 rounded-xl transition-all"
          >
            Schedule a Demo
          </a>
        </div>
        <p className="text-slate-500 text-sm mt-6">
          14-day free trial &nbsp;·&nbsp; No credit card required &nbsp;·&nbsp; Cancel anytime
        </p>
      </div>
    </section>
  );
}
