import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { scrollToSection } from '../../utils/scrollToSection'
import HERO_IMAGE from '../../assets/heroBloomCart.png'

function Hero() {
  const navigate = useNavigate()

  const handleScrollTo = (id) => {
    scrollToSection(id)
  }

  return (
    <section id="home" className="bg-ivory">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-5 py-6 sm:gap-10 sm:px-6 sm:py-10 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Image — full-bleed on mobile, constrained editorial photo on larger screens */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="relative -mx-5 sm:mx-auto sm:max-w-[560px]">
            <div className="overflow-hidden bg-[#DDD8CF]">
              <img
                src={HERO_IMAGE}
                alt="A lush bouquet of blush and cream roses arranged in soft natural light"
                className="aspect-[4/5] h-auto w-full object-cover sm:aspect-auto"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <p className="mt-3 flex items-center justify-between px-5 text-[11px] tracking-[0.18em] text-muted uppercase sm:mt-4 sm:px-0">
              <span>The Bloom Collection</span>
              <span className="hidden sm:inline">Est. 2026</span>
            </p>
          </div>
        </div>

        {/* Text */}
        <div className="order-2 max-w-xl lg:order-1 lg:col-span-5 lg:py-6">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-muted uppercase sm:mb-5 sm:text-[12px] sm:tracking-[0.24em]">
            <span className="inline-block h-px w-8 bg-sage" aria-hidden="true" />
            Flowers &amp; thoughtful gifts
          </p>

          <h1 className="font-serif text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.6rem] xl:text-[4.25rem]">
            Make Every
            <span className="mt-1 block text-forest">Moment Bloom</span>
          </h1>

          <p className="mt-5 max-w-[22rem] text-[15px] leading-[1.75] text-muted sm:hidden">
            Artisanal arrangements, seasonal botanical bouquets, and thoughtfully curated gifts.
          </p>
          <p className="mt-7 hidden max-w-md text-[17px] leading-[1.85] text-muted sm:block">
            Thoughtfully curated flowers and beautiful gifts for life&rsquo;s
            most meaningful moments.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4">
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-forest px-8 py-3.5 text-[13px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228] focus-visible:outline-forest sm:w-auto sm:py-4"
            >
              Explore Collections
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleScrollTo('#about')}
              className="group inline-flex min-h-11 items-center gap-2 self-start py-2 text-[13px] font-medium tracking-[0.1em] text-ink transition-colors duration-200 hover:text-forest"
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

          <div className="mt-10 flex items-start gap-6 border-t border-line pt-6 sm:mt-14 sm:items-center sm:gap-10 sm:pt-7">
            <div>
              <p className="font-serif text-2xl text-forest">Fresh</p>
              <p className="mt-1 text-[12px] tracking-[0.08em] text-muted uppercase">
                Hand-selected blooms
              </p>
            </div>
            <span className="mt-1 h-10 w-px bg-line sm:mt-0" aria-hidden="true" />
            <div>
              <p className="font-serif text-2xl text-forest">Thoughtful</p>
              <p className="mt-1 text-[12px] tracking-[0.08em] text-muted uppercase">
                Gifts with meaning
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
