'use client';

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for individuals and small projects getting started.',
    features: [
      '5 projects',
      '3 team members',
      '5GB storage',
      'Basic analytics',
      'Email support',
    ],
    notIncluded: ['Advanced automation', 'SSO & security', 'Priority support', 'Custom integrations'],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    yearlyPrice: 23,
    description: 'For growing teams that need more power and collaboration.',
    features: [
      'Unlimited projects',
      '25 team members',
      '50GB storage',
      'Advanced analytics',
      'Priority support',
      'Advanced automation',
      '50+ integrations',
    ],
    notIncluded: ['SSO & security', 'Custom integrations'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: 'For large organizations with advanced security and compliance needs.',
    features: [
      'Unlimited everything',
      'Unlimited team members',
      '500GB storage',
      'Custom analytics',
      'Dedicated support',
      'Advanced automation',
      '300+ integrations',
      'SSO & security',
      'Custom integrations',
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-slate-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sky-600 font-semibold text-sm uppercase tracking-widest">Pricing</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            Simple, transparent
            <br />
            <span className="text-sky-600">pricing</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-8">
            Choose the plan that works for your team. All plans include a 14-day free trial.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !yearly ? 'bg-sky-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                yearly ? 'bg-sky-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-sky-600 to-indigo-700 text-white shadow-2xl shadow-sky-200 scale-105'
                  : 'bg-white border border-gray-200 shadow-sm'
              }`}
            >
              <div className="mb-6">
                {plan.highlighted && (
                  <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    MOST POPULAR
                  </span>
                )}
                <h3 className={`text-xl font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.highlighted ? 'text-sky-100' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className={`text-5xl font-extrabold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className={`text-sm ml-1 ${plan.highlighted ? 'text-sky-200' : 'text-gray-400'}`}>
                  /month
                </span>
                {yearly && plan.monthlyPrice > 0 && (
                  <p className={`text-xs mt-1 ${plan.highlighted ? 'text-sky-200' : 'text-gray-400'}`}>
                    Billed annually
                  </p>
                )}
              </div>

              <a
                href="#"
                className={`block text-center font-bold text-sm py-3 rounded-xl mb-6 transition-all ${
                  plan.highlighted
                    ? 'bg-white text-sky-700 hover:bg-sky-50'
                    : 'bg-sky-600 text-white hover:bg-sky-700'
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm">
                    <svg
                      className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? 'text-sky-200' : 'text-sky-500'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.highlighted ? 'text-sky-50' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm">
                    <svg
                      className="w-4 h-4 flex-shrink-0 text-gray-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-gray-300 line-through">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
