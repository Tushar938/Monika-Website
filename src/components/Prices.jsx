const plans = [
  {
    name: '6-Week Package',
    price: '₹45,000',
    duration: '6 weeks',
    description: 'An intensive six-week programme to break through barriers and build unstoppable momentum.',
    features: [
      '6 × 60-min weekly sessions',
      'Tailored programme to your goals',
      'Growth assignments & action plans',
      '24/7 support via email & WhatsApp',
    ],
    highlight: false,
  },
  {
    name: '3-Month Package',
    price: '₹75,000',
    duration: '3 months',
    description: 'A comprehensive three-month engagement for deep, lasting transformation in life and career.',
    features: [
      '12 × 60-min weekly sessions',
      'Tailored programme to your goals',
      'Growth assignments & action plans',
      '24/7 support via email & WhatsApp',
    ],
    highlight: true,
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-3xl mx-auto">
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
                  <span className="material-symbols-outlined text-base mt-0.5 flex-shrink-0 text-secondary-fixed">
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

      <div className="mt-12 text-center">
        <p className="text-[16px] leading-[1.6] text-on-surface-variant">
          Can't afford the full package? Get free life advice and insights by emailing your concern to{' '}
          <a
            href="mailto:monika.jhunjhunwala@gmail.com"
            className="text-primary font-semibold hover:underline"
          >
            monika.jhunjhunwala@gmail.com
          </a>
        </p>
      </div>
    </section>
  )
}
