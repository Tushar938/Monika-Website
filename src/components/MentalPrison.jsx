const cards = [
  {
    icon: 'lock',
    title: 'The Barrier',
    body: 'Unseen limiting beliefs holding back your true financial and personal potential.',
  },
  {
    icon: 'sync_problem',
    title: 'The Loop',
    body: 'Repeating the same patterns expecting different results, leading to chronic frustration.',
  },
  {
    icon: 'key',
    title: 'The Key',
    body: 'Targeted coaching that dismantles these barriers, providing a clear path forward.',
  },
]

export default function MentalPrison() {
  return (
    <section className="bg-surface-container-lowest py-16 md:py-[120px] px-5 md:px-6 relative">
      <div className="max-w-[1280px] mx-auto text-center space-y-8">
        <h2
          className="text-[32px] md:text-[48px] leading-[1.2] font-semibold text-primary"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          The Mental Prison
        </h2>
        <div className="w-24 h-1 bg-secondary-fixed mx-auto rounded-full"></div>
        <p className="text-[18px] leading-[1.6] text-on-surface-variant max-w-3xl mx-auto">
          We often find ourselves trapped in cycles of anxiety, indecision, or unfulfilled
          potential. The feeling of being "stuck" isn't a lack of effort; it's a misalignment of
          strategy and mindset.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto">
          {cards.map((card) => (
            <div key={card.title} className="bg-surface p-8 rounded-xl ambient-shadow-base">
              <span className="material-symbols-outlined text-4xl text-secondary-fixed mb-4 block">
                {card.icon}
              </span>
              <h3
                className="text-[24px] leading-[1.4] font-semibold text-primary mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {card.title}
              </h3>
              <p className="text-[16px] leading-[1.6] text-on-surface-variant">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
