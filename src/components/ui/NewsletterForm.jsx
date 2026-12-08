import { useId, useState } from 'react'

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function NewsletterForm({
  variant = 'section',
  buttonLabel = 'Subscribe',
  showLegal = true,
  placeholder = 'Enter your email address',
}) {
  const fieldId = useId()
  const feedbackId = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const isCompact = variant === 'compact'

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
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <label htmlFor={fieldId} className="sr-only">
        Email address
      </label>

      <div
        className={
          isCompact
            ? 'flex flex-col gap-3'
            : 'flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-0'
        }
      >
        <div className={isCompact ? 'min-w-0' : 'min-w-0 flex-1'}>
          <input
            id={fieldId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={placeholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
            }}
            className={`w-full border-b bg-transparent px-0 text-ink placeholder:text-muted/70 outline-none transition-colors duration-200 focus:border-forest ${
              isCompact ? 'border-line py-3 text-[14px]' : 'border-muted/40 py-4 text-[15px]'
            }`}
            aria-invalid={status.type === 'error'}
            aria-describedby={feedbackId}
          />
        </div>
        <button
          type="submit"
          className={`inline-flex items-center justify-center bg-forest px-8 py-4 text-[12px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228] ${
            isCompact ? 'w-full' : 'sm:ml-6 sm:shrink-0'
          }`}
        >
          {buttonLabel}
        </button>
      </div>

      <div id={feedbackId} className="min-h-6 pt-3" aria-live="polite">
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

      {showLegal && (
        <p className="mt-1 text-[12px] leading-relaxed text-muted/90">
          By subscribing, you agree to receive BloomCart updates. You can unsubscribe at any time.
        </p>
      )}
    </form>
  )
}

export default NewsletterForm
