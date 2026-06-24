const areas = [
  { icon: 'self_improvement', title: 'Self-esteem & Confidence', dark: false, large: false },
  { icon: 'balance', title: 'Work-life Balance & Stress', dark: false, large: true },
  { icon: 'forum', title: 'Communication & Relationships', dark: false, large: false },
  { icon: 'rocket_launch', title: 'Career Transition & Growth', dark: true, large: false },
  { icon: 'domain', title: 'Entrepreneurship', dark: false, large: false },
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
          Areas of Mastery
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-min">
          {/* Row 1: col 1, col 2 (spans 2 rows), col 3 */}
          <div className="bg-surface p-8 rounded-2xl ambient-shadow-base ambient-shadow-hover transition-all flex flex-col justify-center items-center text-center">
            <span className="material-symbols-outlined text-3xl text-primary mb-3">self_improvement</span>
            <h4
              className="text-[24px] leading-[1.4] font-semibold text-primary"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Self-esteem &amp; Confidence
            </h4>
          </div>

          <div className="bg-surface p-8 rounded-2xl ambient-shadow-base ambient-shadow-hover transition-all flex flex-col justify-center items-center text-center md:row-span-2">
            <span className="material-symbols-outlined text-3xl text-secondary-fixed mb-3">balance</span>
            <h4
              className="text-[24px] leading-[1.4] font-semibold text-primary"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Work-life Balance &amp; Stress
            </h4>
          </div>

          <div className="bg-surface p-8 rounded-2xl ambient-shadow-base ambient-shadow-hover transition-all flex flex-col justify-center items-center text-center">
            <span className="material-symbols-outlined text-3xl text-primary mb-3">forum</span>
            <h4
              className="text-[24px] leading-[1.4] font-semibold text-primary"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Communication &amp; Relationships
            </h4>
          </div>

          {/* Row 2: col 1 (dark), col 2 already spans, col 3 */}
          <div className="bg-primary text-on-primary p-8 rounded-2xl ambient-shadow-base ambient-shadow-hover transition-all flex flex-col justify-center items-center text-center">
            <span className="material-symbols-outlined text-3xl text-secondary-fixed mb-3">rocket_launch</span>
            <h4
              className="text-[24px] leading-[1.4] font-semibold text-on-primary"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Career Transition &amp; Growth
            </h4>
          </div>

          <div className="bg-surface p-8 rounded-2xl ambient-shadow-base ambient-shadow-hover transition-all flex flex-col justify-center items-center text-center">
            <span className="material-symbols-outlined text-3xl text-primary mb-3">domain</span>
            <h4
              className="text-[24px] leading-[1.4] font-semibold text-primary"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Entrepreneurship
            </h4>
          </div>
        </div>
      </div>
    </section>
  )
}
