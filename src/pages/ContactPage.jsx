import { useState } from 'react'
import RollingText from '../components/RollingText'
import ScrollReveal from '../components/ScrollReveal'
import YoutubeLinks from '../components/YoutubeLinks'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/FirandaAR' },
  { label: 'Instagram', href: 'https://www.instagram.com/firnotbad_/' },
  { label: 'YouTube' },
]

export default function ContactPage({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
  const fieldClass = `w-full border bg-transparent px-4 py-3 font-mono text-sm outline-none transition-colors ${
    darkMode
      ? 'border-[#4A1515] placeholder:text-[#B9C5B1]/50 focus:border-[#B9C5B1]'
      : 'border-[#8E9B87] placeholder:text-[#590D0D]/50 focus:border-[#590D0D]'
  }`
  const buttonClass = darkMode
    ? 'bg-[#B9C5B1] text-[#240606] hover:opacity-80'
    : 'bg-[#590D0D] text-[#E4E8DF] hover:opacity-80'
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()

    if (!accessKey) {
      setStatus({
        type: 'error',
        message:
          'The contact form is not configured yet. Add the Web3Forms access key to .env.local.',
      })
      return
    }

    setSending(true)
    setStatus(null)

    try {
      const formData = new FormData(form)
      const payload = Object.fromEntries(formData.entries())
      payload.access_key = accessKey
      payload.subject = `Portfolio message from ${payload.name}`

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'The message could not be sent.')
      }

      form.reset()
      setStatus({
        type: 'success',
        message: 'Thanks for reaching out. Your message has been sent.',
      })
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'The message could not be sent. Please try again.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <ScrollReveal
        as="header"
        className={`border-b px-6 pb-10 pt-16 ${borderClass}`}
        variant="left"
      >
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest">
          CONTACT / SAY HELLO
        </span>
        <h1 className="text-6xl font-extrabold lowercase leading-none tracking-tighter sm:text-7xl lg:text-8xl">
          let&apos;s talk.
        </h1>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <ScrollReveal
          as="section"
          className={`border-b p-6 sm:p-8 md:col-span-7 md:border-b-0 md:border-r md:p-10 ${borderClass}`}
        >
          <h2 className="mb-2 text-2xl font-extrabold">Send me a message</h2>
          <p className="mb-8 font-mono text-sm leading-relaxed opacity-75">
            Fill out the form and I&apos;ll get back to you as soon as I can.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-mono text-xs uppercase tracking-widest"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                className={fieldClass}
                placeholder="Name"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-mono text-xs uppercase tracking-widest"
              >
                Your email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className={fieldClass}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs uppercase tracking-widest"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={5000}
                rows={6}
                className={`${fieldClass} resize-y`}
                placeholder="What would you like to talk about?"
              />
            </div>

            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={sending}
              className={`roll-button roll-button--filled inline-flex items-center gap-4 px-5 py-3 font-mono text-xs uppercase tracking-widest transition-opacity disabled:cursor-wait disabled:opacity-60 ${buttonClass}`}
            >
              <RollingText>
                {sending ? 'SENDING...' : 'SEND MESSAGE'}
              </RollingText>
              <span aria-hidden="true">↗</span>
            </button>

            {status && (
              <p
                role={status.type === 'error' ? 'alert' : 'status'}
                className={`font-mono text-sm ${
                  status.type === 'error' ? 'text-red-700' : ''
                }`}
              >
                {status.message}
              </p>
            )}
          </form>
        </ScrollReveal>

        <ScrollReveal
          as="aside"
          delay={100}
          className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5 md:p-10"
        >
          <div>
            <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest opacity-65">
              Find me elsewhere
            </h2>
            <div className="flex flex-col items-start gap-3 text-xl uppercase">
              {socialLinks.map((social, index) => (
                social.label === 'YouTube' ? (
                  <YoutubeLinks key={social.label} darkMode={darkMode} />
                ) : (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="roll-button inline-block"
                  >
                    <RollingText direction={index % 2 === 0 ? 'up' : 'down'}>
                      {social.label}
                    </RollingText>{' '}
                    <span aria-hidden="true">↗</span>
                  </a>
                )
              ))}
              <a
                href="mailto:abdurrozzaq47@gmail.com"
                className="roll-button inline-block"
              >
                <RollingText direction="down">Email</RollingText>{' '}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <p className="mt-12 font-mono text-sm leading-relaxed opacity-75">
            Based in Java, Indonesia.
            <br />
            Open to thoughtful collaborations.
          </p>
        </ScrollReveal>
      </div>
    </>
  )
}
