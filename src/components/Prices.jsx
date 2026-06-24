const plans = [
  {
    name: 'Discovery Session',
    price: '₹2,500',
    duration: '60 min',
    description: 'A single deep-dive session to map your current challenges and chart a forward path.',
    features: ['1 × 60-min coaching call', 'Personalised action plan', 'Email follow-up summary'],
    highlight: false,
  },
  {
    name: 'Transformation Package',
    price: '₹15,000',
    duration: '3 months',
    description: 'A complete 90-day engagement for lasting behavioural and financial transformation.',
    features: [
      '6 × 60-min coaching calls',
      'Unlimited WhatsApp support',
      'Goal-tracking worksheets',
      'EI & NLP assessments',
      'Bi-weekly accountability check-ins',
    ],
    highlight: true,
  },
  {
    name: 'Executive Retainer',
    price: 'Custom',
    duration: 'Ongoing',
    description: 'Bespoke advisory for senior leaders who need a strategic confidante on demand.',
    features: [
      'Weekly 45-min sessions',
      'On-call strategic support',
      'Board / investor prep',
      'Priority scheduling',
    ],
    highlight: false,
  },
]

export default function Prices() {
  return (
    <section id="prices" className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1280px] mx-auto">
      <div className="text-center mb-16">
        <span className="text-[14px] font-semibold tracking-[0.05em] text-primary/60 uppercase mb-4 block">
          Investment
        </span>
        <h2
          className="text-[32px] md:text-[48px] leading-[1.2] font-semibold text-primary"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Coaching Packages
        </h2>
        <p className="text-[18px] leading-[1.6] text-on-surface-variant max-w-2xl mx-auto mt-4">
          Choose the depth of engagement that matches your ambition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl p-8 flex flex-col gap-6 ambient-shadow-base ambient-shadow-hover transition-all ${
              plan.highlight
                ? 'bg-primary text-on-primary ring-2 ring-secondary-fixed'
                : 'bg-surface'
            }`}
          >
            {plan.highlight && (
              <span className="inline-flex self-start text-[12px] font-semibold tracking-[0.05em] bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full uppercase">
                Most Popular
              </span>
            )}
            <div>
              <h3
                className={`text-[24px] leading-[1.4] font-semibold mb-1 ${plan.highlight ? 'text-on-primary' : 'text-primary'}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {plan.name}
              </h3>
              <p className={`text-[14px] ${plan.highlight ? 'text-on-primary/60' : 'text-on-surface-variant'}`}>
                {plan.duration}
              </p>
            </div>
            <div>
              <span
                className={`text-[48px] leading-[1.1] font-bold tracking-[-0.02em] ${plan.highlight ? 'text-on-primary' : 'text-primary'}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {plan.price}
              </span>
            </div>
            <p className={`text-[16px] leading-[1.6] ${plan.highlight ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
              {plan.description}
            </p>
            <ul className="space-y-3 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className={`material-symbols-outlined text-base mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-secondary-fixed' : 'text-secondary-fixed'}`}>
                    check_circle
                  </span>
                  <span className={`text-[16px] leading-[1.6] ${plan.highlight ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
                    {f}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`inline-flex items-center justify-center text-[14px] font-semibold tracking-[0.05em] px-6 py-3 rounded-full transition-colors ${
                plan.highlight
                  ? 'bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim'
                  : 'bg-primary text-on-primary hover:bg-primary/90'
              }`}
            >
              Get Started
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
