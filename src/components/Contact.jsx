import { useState } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      }, PUBLIC_KEY)
      setSent(true)
    } catch (err) {
      setError('Failed to send. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="bg-surface-container-lowest py-16 md:py-[120px] px-5 md:px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-[14px] font-semibold tracking-[0.05em] text-primary/60 uppercase mb-4 block">
            Let's Connect
          </span>
          <h2
            className="text-[32px] md:text-[48px] leading-[1.2] font-semibold text-primary"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Book a Session
          </h2>
          <p className="text-[18px] leading-[1.6] text-on-surface-variant max-w-xl mx-auto mt-4">
            Take the first step toward financial clarity and personal transformation.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {sent ? (
            <div className="bg-surface rounded-2xl p-12 text-center ambient-shadow-base">
              <span className="material-symbols-outlined text-5xl text-secondary-fixed mb-4 block">
                check_circle
              </span>
              <h3
                className="text-[32px] leading-[1.3] font-semibold text-primary mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Message Sent
              </h3>
              <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                Thank you for reaching out. Monika will be in touch within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-surface rounded-2xl p-8 md:p-12 space-y-6 ambient-shadow-base"
            >
              <div>
                <label className="block text-[14px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full border border-outline-variant rounded-xl px-4 py-3 text-[16px] text-on-surface bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-[14px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full border border-outline-variant rounded-xl px-4 py-3 text-[16px] text-on-surface bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-[14px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 00000 00000"
                  className="w-full border border-outline-variant rounded-xl px-4 py-3 text-[16px] text-on-surface bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-[14px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">
                  What brings you here?
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share what you're working through..."
                  className="w-full border border-outline-variant rounded-xl px-4 py-3 text-[16px] text-on-surface bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                />
              </div>
              {error && (
                <p className="text-red-500 text-[14px] text-center">{error}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center bg-primary text-on-primary text-[14px] font-semibold tracking-[0.05em] px-8 py-4 rounded-full hover:bg-primary/90 transition-colors ambient-shadow-base disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
