const testimonials = [
  {
    quote:
      "LaunchPad has completely transformed how our team ships products. We went from 2-week sprints to deploying features daily. It's an absolute game-changer.",
    author: 'Sarah Chen',
    role: 'CTO at Verve AI',
    avatar: 'SC',
    avatarColor: 'bg-sky-500',
    stars: 5,
  },
  {
    quote:
      "I've tried every project management tool out there. LaunchPad is the first one that my entire team actually loves using. The analytics alone are worth the price.",
    author: 'Marcus Johnson',
    role: 'VP of Engineering at Nexio',
    avatar: 'MJ',
    avatarColor: 'bg-indigo-500',
    stars: 5,
  },
  {
    quote:
      "We reduced our time-to-market by 40% in the first quarter after switching to LaunchPad. The automation features are incredibly powerful.",
    author: 'Priya Patel',
    role: 'Product Manager at Scale',
    avatar: 'PP',
    avatarColor: 'bg-purple-500',
    stars: 5,
  },
  {
    quote:
      "Our remote team is now more aligned than ever. The collaboration tools in LaunchPad make it feel like we're all in the same room.",
    author: 'Tom Rodriguez',
    role: 'Founder at Bloom Labs',
    avatar: 'TR',
    avatarColor: 'bg-pink-500',
    stars: 5,
  },
  {
    quote:
      "The integrations are seamless. LaunchPad connected with all our existing tools in minutes. I can't imagine going back to how we worked before.",
    author: 'Emma Wilson',
    role: 'Engineering Lead at Drift',
    avatar: 'EW',
    avatarColor: 'bg-teal-500',
    stars: 5,
  },
  {
    quote:
      "Customer support is exceptional. Any issue we've had was resolved within hours. The team genuinely cares about our success.",
    author: 'David Kim',
    role: 'CEO at Spark Studio',
    avatar: 'DK',
    avatarColor: 'bg-orange-500',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sky-600 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            Loved by teams
            <br />
            <span className="text-sky-600">around the world</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our customers have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="card-hover p-6 rounded-2xl border border-gray-100 bg-white shadow-sm"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${testimonial.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{testimonial.author}</p>
                  <p className="text-gray-400 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
