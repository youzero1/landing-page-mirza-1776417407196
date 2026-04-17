export default function Hero() {
  return (
    <section className="hero-gradient pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-sky-900/50 border border-sky-700/50 text-sky-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"></span>
            Now in Public Beta — Join 10,000+ teams
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Build Your Next
            <br />
            <span className="text-gradient">Big Idea</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            LaunchPad is the all-in-one platform for teams who want to ship faster, collaborate better,
            and build products that users love — without the complexity.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#"
              className="w-full sm:w-auto bg-sky-500 hover:bg-sky-400 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-400/40"
            >
              Start For Free
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Watch Demo
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {['bg-sky-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500'].map((color, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-slate-800 ${color} flex items-center justify-center text-white text-xs font-bold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span>10,000+ happy users</span>
            </div>
            <span className="hidden sm:inline text-slate-600">•</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-1">4.9/5 rating</span>
            </div>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>No credit card required</span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 pointer-events-none rounded-2xl"></div>
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 shadow-2xl">
            {/* Mock Browser Bar */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex-1 bg-slate-700 rounded-md h-6 mx-4"></div>
            </div>
            {/* Mock Dashboard Content */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {[
                { label: 'Total Revenue', value: '$128,430', change: '+12.5%', color: 'text-green-400' },
                { label: 'Active Users', value: '8,421', change: '+8.2%', color: 'text-green-400' },
                { label: 'Conversion Rate', value: '3.24%', change: '+1.1%', color: 'text-green-400' },
              ].map((stat) => (
                <div key={stat.label} className="bg-slate-700/50 rounded-xl p-4">
                  <p className="text-slate-400 text-xs mb-1">{stat.label}</p>
                  <p className="text-white text-xl font-bold">{stat.value}</p>
                  <p className={`text-xs ${stat.color} mt-1`}>{stat.change} this month</p>
                </div>
              ))}
            </div>
            <div className="bg-slate-700/50 rounded-xl p-4 h-32 flex items-end gap-1">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-sky-600 to-sky-400 rounded-t opacity-80"
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
