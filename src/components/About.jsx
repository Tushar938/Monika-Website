const credentials = [
  'Chartered Accountant & MBA',
  '17+ Years Corporate Strategy',
  'ICF Trained Life Coach',
  'Certified EI & NLP Practitioner',
]

export default function About() {
  return (
    <section
      id="about"
      className="bg-primary text-on-primary py-16 md:py-[120px] px-5 md:px-6 relative overflow-hidden"
    >
      <div className="absolute top-10 left-10 text-[200px] font-bold text-white/5 leading-none select-none"
        style={{ fontFamily: "'Playfair Display', serif" }}>
        "
      </div>
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row-reverse items-center gap-16 relative z-10">
        <div className="md:w-1/2">
          <img
            src="/Pasted image (2).png"
            alt="Strategy meets soul - coaching workspace"
            className="w-full aspect-square object-cover rounded-2xl opacity-90"
          />
        </div>
        <div className="md:w-1/2 space-y-6">
          <span className="text-[14px] font-semibold tracking-[0.05em] text-secondary-fixed uppercase block">
            About Monika
          </span>
          <h2
            className="text-[32px] md:text-[48px] leading-[1.2] font-semibold text-on-primary"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Strategy Meets Soul
          </h2>
          <p className="text-[18px] leading-[1.6] text-on-primary/80">
            I am a Chartered Accountant and MBA with over 17 years of intense corporate experience.
            I've navigated the complexities of high-stakes finance and business strategy. But my
            true calling emerged when I realized that the sharpest financial strategies fail without
            a strong psychological foundation.
          </p>
          <p className="text-[16px] leading-[1.6] text-on-primary/70">
            As an ICF-trained Life Coach and Certified EI &amp; NLP Practitioner, I now blend
            fiscal precision with personal transformation. I provide the analytical rigor of a CA
            and the empathetic insight of a confidante, helping you achieve holistic success.
          </p>
          <ul className="space-y-3 mt-8">
            {credentials.map((c) => (
              <li key={c} className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary-fixed">check_circle</span>
                <span className="text-[16px] leading-[1.6]">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
