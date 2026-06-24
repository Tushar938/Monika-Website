export default function Footer() {
  return (
    <footer className="bg-primary w-full">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-4">
          <span
            className="text-[24px] leading-[1.4] font-semibold text-on-primary block"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Monika Jhunjhunwala
          </span>
          <p className="text-[16px] leading-[1.6] text-on-primary/80">
            Chartered Accountant &amp; Life Coach.
          </p>
          <p className="text-[12px] leading-[1.4] text-on-primary/60">
            © 2024 Monika Jhunjhunwala. All rights reserved.
          </p>
        </div>
        <div className="space-y-2 flex flex-col">
          <span className="text-[14px] font-semibold tracking-[0.05em] text-secondary-fixed uppercase mb-2 block">
            Connect
          </span>
          <a
            href="https://www.linkedin.com/in/monika-jhunjhunwala-01762658"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[16px] leading-[1.6] text-on-primary/80 hover:text-secondary-fixed transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/monika_jh?igsh=cnRreG15MHl2MGp4&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[16px] leading-[1.6] text-on-primary/80 hover:text-secondary-fixed transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/share/1LK7ziKmCk/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[16px] leading-[1.6] text-on-primary/80 hover:text-secondary-fixed transition-colors"
          >
            Facebook
          </a>
        </div>
        <div className="space-y-2 flex flex-col">
          <span className="text-[14px] font-semibold tracking-[0.05em] text-secondary-fixed uppercase mb-2 block">
            Contact
          </span>
          <a
            href="mailto:monika.jhunjhunwala@gmail.com"
            className="text-[16px] leading-[1.6] text-on-primary/80 hover:text-secondary-fixed transition-colors"
          >
            monika.jhunjhunwala@gmail.com
          </a>
          <span className="text-[16px] leading-[1.6] text-on-primary/80">2, Jessore Road, Kolkata-700028</span>
        </div>
      </div>
    </footer>
  )
}
