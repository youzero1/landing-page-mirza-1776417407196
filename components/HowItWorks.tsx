const steps = [
  {
    number: '01',
    title: 'Create your workspace',
    description:
      'Sign up in seconds and set up your team workspace. Invite your teammates and configure your project settings.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Connect your tools',
    description:
      'Integrate with your existing stack in one click. GitHub, Slack, Jira, and 300+ other tools connect seamlessly.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Build and launch',
    description:
      'Use our powerful tools to manage projects, track progress, automate workflows, and ship your product faster.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sky-600 font-semibold text-sm uppercase tracking-widest">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            Up and running
            <br />
            <span className="text-sky-600">in 3 simple steps</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Getting started with LaunchPad is quick and easy. No complicated setup or training required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-sky-200 z-0"></div>

          {steps.map((step, index) => (
            <div key={step.number} className="relative z-10 flex flex-col items-center text-center">
              {/* Step Number Circle */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-sky-200">
                {step.icon}
              </div>
              <span className="text-sky-500 font-bold text-xs tracking-widest mb-2">STEP {step.number}</span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="md:hidden w-0.5 h-8 bg-sky-200 mt-6"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
