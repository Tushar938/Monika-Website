const steps = [
  {
    num: '1',
    title: 'Objectives',
    body: 'Defining crystalline goals. What does true success look like for you, beyond the numbers?',
  },
  {
    num: '2',
    title: 'Deep Insight',
    body: 'Uncovering the blind spots and limiting beliefs holding back your progress.',
  },
  {
    num: '3',
    title: 'Action',
    body: 'Developing a rigorous, executable roadmap tailored to your specific circumstances.',
  },
  {
    num: '4',
    title: 'Accountability',
    body: 'Maintaining momentum through structured check-ins and strategic pivots.',
  },
]

export default function CoachingProcess() {
  return (
    <section
      id="coaching"
      className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1280px] mx-auto text-center"
    >
      <span className="text-[14px] font-semibold tracking-[0.05em] text-primary/60 uppercase mb-4 block">
        The Process
      </span>
      <h2
        className="text-[32px] md:text-[48px] leading-[1.2] font-semibold text-primary mb-6"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Moving from A to B
      </h2>
      <p className="text-[18px] leading-[1.6] text-on-surface-variant max-w-2xl mx-auto mb-16">
        Coaching is not therapy. It is a forward-focused, strategic partnership designed to close
        the gap between where you are and where you want to be.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step) => (
          <div
            key={step.num}
            className="relative bg-surface p-8 rounded-xl ambient-shadow-base text-left group"
          >
            <div
              className="absolute -top-6 -left-6 text-[100px] font-bold text-primary/5 group-hover:text-secondary-fixed/20 transition-colors z-0 leading-none"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {step.num}
            </div>
            <div className="relative z-10">
              <h3
                className="text-[24px] leading-[1.4] font-semibold text-primary mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {step.title}
              </h3>
              <p className="text-[16px] leading-[1.6] text-on-surface-variant">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
