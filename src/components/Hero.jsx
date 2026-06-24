export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 pb-16 md:pb-[120px] md:pt-32 px-5 md:px-6 max-w-[1280px] mx-auto flex flex-col md:flex-row items-center gap-12"
    >
      <div className="md:w-1/2 space-y-8 z-10">
        <div className="inline-flex items-center space-x-2 bg-surface-container-high px-4 py-2 rounded-full">
          <span className="w-2 h-2 rounded-full bg-secondary-fixed"></span>
          <span className="text-[14px] font-semibold tracking-[0.05em] text-on-surface-variant">
            Chartered Accountant &amp; Life Coach
          </span>
        </div>

        <h1
          className="text-[32px] md:text-[60px] leading-[1.1] font-bold tracking-[-0.02em] text-primary max-w-2xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Financial Clarity.<br />Personal Transformation.
        </h1>

        <p className="text-[18px] leading-[1.6] text-on-surface-variant max-w-xl">
          Bringing 17+ years of corporate strategy to your personal growth. As a Certified EI &amp;
          NLP practitioner, I help high-achievers align their wealth with their well-being.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-primary text-on-primary text-[14px] font-semibold tracking-[0.05em] px-8 py-4 rounded-full hover:bg-primary/90 transition-colors ambient-shadow-base ambient-shadow-hover"
          >
            Book a Consultation
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center border border-primary text-primary text-[14px] font-semibold tracking-[0.05em] px-8 py-4 rounded-full hover:bg-primary/5 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>

      <div className="md:w-1/2 w-full relative">
        <div className="aspect-[4/5] rounded-2xl overflow-hidden ambient-shadow-base relative">
          <img
            src="/Pasted image.png"
            alt="Monika Jhunjhunwala - Financial Advisor & Life Coach"
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
        </div>
        <div className="absolute -z-10 top-1/2 -right-10 w-64 h-64 bg-secondary-fixed/20 rounded-full blur-3xl"></div>
        <div className="absolute -z-10 bottom-0 -left-10 w-48 h-48 bg-primary-fixed/30 rounded-full blur-2xl"></div>
      </div>
    </section>
  )
}
