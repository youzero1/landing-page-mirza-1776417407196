'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'Is there a free plan available?',
    answer:
      'Yes! Our Starter plan is completely free and includes 5 projects, 3 team members, and 5GB of storage. No credit card required to sign up.',
  },
  {
    question: 'Can I change my plan at any time?',
    answer:
      'Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your account settings. Changes take effect at the start of your next billing cycle.',
  },
  {
    question: 'What integrations are supported?',
    answer:
      'LaunchPad integrates with 300+ popular tools including GitHub, GitLab, Slack, Jira, Confluence, Notion, Figma, and many more. We add new integrations every month.',
  },
  {
    question: 'How secure is my data?',
    answer:
      'We take security seriously. All data is encrypted in transit and at rest using AES-256 encryption. We are SOC 2 Type II certified and GDPR compliant. Enterprise plans include SSO and advanced access controls.',
  },
  {
    question: 'Do you offer a free trial for paid plans?',
    answer:
      'Yes, all paid plans come with a 14-day free trial with no credit card required. You get full access to all features during the trial period.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'Starter plans include email support with a 48-hour response time. Pro plans get priority support with 24-hour response. Enterprise plans get dedicated support with a 4-hour SLA.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sky-600 font-semibold text-sm uppercase tracking-widest">FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            Frequently asked
            <br />
            <span className="text-sky-600">questions</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Can't find the answer you're looking for? Reach out to our{' '}
            <a href="#" className="text-sky-600 hover:underline font-medium">
              support team
            </a>
            .
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900 text-sm pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
