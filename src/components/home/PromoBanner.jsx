const PROMO_IMAGE =
  'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=1400&q=80'

function PromoBanner() {
  const handleExploreGifts = () => {
    const shopSection = document.querySelector('#shop')
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="promo" className="bg-ivory px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 overflow-hidden lg:grid-cols-12">
        <div className="relative min-h-[340px] bg-[#DDD8CF] sm:min-h-[440px] lg:col-span-7 lg:min-h-[560px]">
          <img
            src={PROMO_IMAGE}
            alt="Soft pink flowers arranged beside a thoughtfully wrapped gift"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="flex items-center bg-forest px-8 py-14 text-ivory sm:px-12 lg:col-span-5 lg:px-14 lg:py-16">
          <div className="max-w-md">
            <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-blush uppercase">
              <span className="inline-block h-px w-6 bg-blush/70" aria-hidden="true" />
              A thoughtful gesture
            </p>
            <h2 className="mt-6 font-serif text-[2.2rem] leading-[1.12] tracking-[-0.01em] text-[#F8F5EF] sm:text-[2.8rem]">
              Give Something
              <span className="mt-1 block text-blush">Beautiful</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.9] text-[#E6E1D8]">
              Discover thoughtful gifts and fresh flowers for every special occasion.
              Each piece is chosen to make the moment feel personal.
            </p>
            <button
              type="button"
              onClick={handleExploreGifts}
              className="mt-10 inline-flex items-center justify-center border border-[#F8F5EF]/70 px-8 py-4 text-[12px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-all duration-300 hover:bg-[#F8F5EF] hover:text-forest"
            >
              Explore Gifts
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
