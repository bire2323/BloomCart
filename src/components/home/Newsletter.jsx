import NewsletterForm from '../ui/NewsletterForm'

function Newsletter() {
  return (
    <section className="bg-[#F2EEE8] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
            <span className="inline-block h-px w-6 bg-sage" aria-hidden="true" />
            The BloomCart journal
          </p>
          <h2 className="mt-5 font-serif text-[1.65rem] leading-[1.18] tracking-[-0.01em] text-ink sm:text-[2.05rem]">
            Let Beauty Arrive in Your Inbox
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.85] text-muted">
            Get seasonal inspiration, exclusive offers, and updates from BloomCart.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="max-w-2xl lg:ml-auto">
            <NewsletterForm buttonLabel="Subscribe" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
