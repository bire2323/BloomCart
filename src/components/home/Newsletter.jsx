import { useState } from 'react'

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = email.trim()

    if (!trimmed) {
      setStatus({ type: 'error', message: 'Please enter your email address.' })
      return
    }

    if (!isValidEmail(trimmed)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    setStatus({
      type: 'success',
      message: 'Thank you — you’re on the list. We’ll be in touch soon.',
    })
    setEmail('')
  }

  return (
    <section className="bg-[#F2EEE8] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
            <span className="inline-block h-px w-6 bg-sage" aria-hidden="true" />
            The BloomCart journal
          </p>
          <h2 className="mt-5 font-serif text-[2rem] leading-[1.15] tracking-[-0.01em] text-ink sm:text-[2.6rem]">
            Let Beauty Arrive in Your Inbox
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-[1.85] text-muted">
            Get seasonal inspiration, exclusive offers, and updates from BloomCart.
          </p>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="max-w-2xl lg:ml-auto" noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-0">
              <div className="min-w-0 flex-1">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
                  }}
                  className="w-full border-b border-muted/40 bg-transparent px-0 py-4 text-[15px] text-ink placeholder:text-muted/70 outline-none transition-colors duration-200 focus:border-forest"
                  aria-invalid={status.type === 'error'}
                  aria-describedby="newsletter-feedback"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center bg-forest px-8 py-4 text-[12px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228] sm:ml-6 sm:shrink-0"
              >
                Subscribe
              </button>
            </div>

            <div id="newsletter-feedback" className="min-h-6 pt-3" aria-live="polite">
              {status.message && (
                <p
                  className={`text-[13px] leading-relaxed ${
                    status.type === 'error' ? 'text-[#8A4A44]' : 'text-forest'
                  }`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                >
                  {status.message}
                </p>
              )}
            </div>

            <p className="mt-2 text-[12px] leading-relaxed text-muted/90">
              By subscribing, you agree to receive BloomCart updates. You can unsubscribe at any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
