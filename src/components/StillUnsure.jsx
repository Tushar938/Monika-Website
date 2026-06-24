const questions = [
  'Are you living the life you designed, or the one you settled for?',
  'Does your financial success feel disconnected from your daily happiness?',
  'Are you constantly planning for the future but missing the present?',
  'Do you find yourself reacting to crises rather than executing a strategy?',
  'What is the cost of staying exactly where you are for another year?',
]

export default function StillUnsure() {
  return (
    <section className="py-16 md:py-[120px] px-5 md:px-6 max-w-[1280px] mx-auto">
      <div className="flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <h2
            className="text-[32px] md:text-[48px] leading-[1.2] font-semibold text-primary mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Still Unsure?
          </h2>
          <p className="text-[18px] leading-[1.6] text-on-surface-variant">
            Reflect on these questions. If they resonate, it's time for a strategic pivot.
          </p>
        </div>
        <div className="md:w-2/3 space-y-4">
          {questions.map((q) => (
            <div key={q} className="border-b border-primary/10 pb-4">
              <h4
                className="text-[24px] leading-[1.4] font-semibold text-primary"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {q}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
