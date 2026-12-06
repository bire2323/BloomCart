import { ArrowRight } from 'lucide-react'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1600&q=80'

function Hero() {
  const handleScrollTo = (id) => {
    const target = document.querySelector(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="bg-ivory">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-10 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Text */}
        <div className="order-2 max-w-xl lg:order-1 lg:col-span-5 lg:py-6">
          <p className="mb-5 flex items-center gap-3 text-[12px] font-medium tracking-[0.24em] text-muted uppercase">
            <span className="inline-block h-px w-8 bg-sage" aria-hidden="true" />
            Flowers &amp; thoughtful gifts
          </p>

          <h1 className="font-serif text-[2.75rem] leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.6rem] xl:text-[4.25rem]">
            Make Every
            <span className="mt-1 block text-forest">Moment Bloom</span>
          </h1>

          <p className="mt-7 max-w-md text-[17px] leading-[1.85] text-muted">
            Thoughtfully curated flowers and beautiful gifts for life&rsquo;s
            most meaningful moments.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={() => handleScrollTo('#shop')}
              className="inline-flex items-center justify-center bg-forest px-8 py-4 text-[13px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228] focus-visible:outline-forest"
            >
              Explore Collection
            </button>

            <button
              type="button"
              onClick={() => handleScrollTo('#about')}
              className="group inline-flex items-center gap-2 py-2 text-[13px] font-medium tracking-[0.1em] text-ink transition-colors duration-200 hover:text-forest"
            >
              <span className="border-b border-ink/30 pb-0.5 transition-colors duration-200 group-hover:border-forest">
                Discover Our Story
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
                strokeWidth={1.5}
              />
            </button>
          </div>

          <div className="mt-14 flex items-center gap-10 border-t border-line pt-7">
            <div>
              <p className="font-serif text-2xl text-forest">Fresh</p>
              <p className="mt-1 text-[12px] tracking-[0.08em] text-muted uppercase">
                Hand-selected blooms
              </p>
            </div>
            <span className="h-10 w-px bg-line" aria-hidden="true" />
            <div>
              <p className="font-serif text-2xl text-forest">Thoughtful</p>
              <p className="mt-1 text-[12px] tracking-[0.08em] text-muted uppercase">
                Gifts with meaning
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="relative">
            <div className="overflow-hidden bg-[#DDD8CF]">
              <img
                src={HERO_IMAGE}
                alt="A lush bouquet of blush and cream roses arranged in soft natural light"
                className="h-[420px] w-full object-cover object-center sm:h-[520px] lg:h-[680px]"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <p className="mt-4 flex items-center justify-between text-[11px] tracking-[0.18em] text-muted uppercase">
              <span>The Bloom Collection</span>
              <span className="hidden sm:inline">Est. 2026</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
