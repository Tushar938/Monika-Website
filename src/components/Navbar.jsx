import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#coaching', label: 'Coaching' },
  { href: '#areas', label: 'Areas' },
  { href: '#prices', label: 'Prices' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.slice(1))
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(`#${id}`) },
        { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach((obs) => obs?.disconnect())
  }, [])

  return (
    <header
      className={`bg-surface w-full top-0 sticky border-b border-primary/10 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="flex justify-between items-center max-w-[1280px] mx-auto px-5 md:px-6 h-20">
        <a href="#home">
          <img src="/Pasted image (3).png" alt="Monika Jhunjhunwala" className="h-12 w-auto" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              className={`font-semibold text-sm pb-1 transition-colors duration-200 ${
                active === link.href
                  ? 'text-primary border-b-2 border-secondary-fixed'
                  : 'text-on-surface-variant hover:text-secondary'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center bg-secondary-fixed text-on-secondary-fixed text-[14px] font-semibold tracking-[0.05em] px-6 py-3 rounded-full hover:bg-secondary-fixed-dim transition-colors ambient-shadow-base ambient-shadow-hover"
        >
          Book Session
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-primary/10 px-5 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => { setActive(link.href); setMobileOpen(false) }}
              className="block font-semibold text-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center bg-secondary-fixed text-on-secondary-fixed text-[14px] font-semibold tracking-[0.05em] px-6 py-3 rounded-full"
          >
            Book Session
          </a>
        </div>
      )}
    </header>
  )
}
