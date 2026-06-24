const areas = [
  { icon: 'self_improvement', title: 'Self-esteem & Confidence' },
  { icon: 'sentiment_stressed', title: 'Anxiety & Depression' },
  { icon: 'explore', title: 'Life Purpose & Career Direction' },
  { icon: 'trending_up', title: 'Performance & Productivity' },
  { icon: 'pending_actions', title: 'Procrastination & Perfectionism' },
  { icon: 'account_balance', title: 'Financial Literacy & Well-being' },
  { icon: 'fence', title: 'Boundaries & People Pleasing' },
  { icon: 'psychology', title: 'Emotional Intelligence' },
  { icon: 'flag', title: 'Personal & Professional Goals' },
  { icon: 'shield', title: 'Resilience & Stress Management' },
  { icon: 'balance', title: 'Work-life Balance & Well-being' },
  { icon: 'block', title: 'Limiting Beliefs' },
  { icon: 'domain', title: 'Entrepreneurship' },
]

export default function AreasOfMastery() {
  return (
    <section
      id="areas"
      className="bg-surface-container-lowest py-16 md:py-[120px] px-5 md:px-6"
    >
      <div className="max-w-[1280px] mx-auto">
        <h2
          className="text-[32px] md:text-[48px] leading-[1.2] font-semibold text-primary text-center mb-16"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Coaching Areas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {areas.map((area, i) => (
            <div
              key={area.title}
              className={`p-6 rounded-2xl ambient-shadow-base ambient-shadow-hover transition-all flex flex-col items-center text-center gap-3 ${
                i % 7 === 3 ? 'bg-primary text-on-primary' : 'bg-surface'
              }`}
            >
              <span className={`material-symbols-outlined text-3xl ${i % 7 === 3 ? 'text-secondary-fixed' : 'text-primary'}`}>
                {area.icon}
              </span>
              <h4
                className={`text-[18px] leading-[1.4] font-semibold ${i % 7 === 3 ? 'text-on-primary' : 'text-primary'}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {area.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
