import { useEffect, useRef, useState } from 'react'
import { Flower2, Gift, Truck, ShieldCheck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const benefits = [
  {
    icon: Flower2,
    title: 'Fresh Flowers',
    description: 'Carefully selected flowers for beautiful moments.',
  },
  {
    icon: Gift,
    title: 'Thoughtful Gifts',
    description: 'Meaningful gifts for every special occasion.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description: 'Beautiful arrangements delivered with care.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Shopping',
    description: 'A simple and trustworthy shopping experience.',
  },
]

function Benefits() {
  const [activeIndex, setActiveIndex] = useState(null)
  const cardsRef = useRef(null)

  // Clear the selected (tilted) card when clicking/tapping outside the cards.
  useEffect(() => {
    if (activeIndex === null) return undefined

    const handlePointerDown = (event) => {
      if (cardsRef.current && !cardsRef.current.contains(event.target)) {
        setActiveIndex(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [activeIndex])

  return (
    <section id="about" className="border-y border-line bg-ivory px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why BloomCart"
          title="Care in every detail"
          description="From the first stem to the final delivery, everything is chosen and handled with intention."
          align="left"
        />

        <div ref={cardsRef} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            const isActive = activeIndex === index

            return (
              <div
                key={benefit.title}
                onClick={() => setActiveIndex(isActive ? null : index)}
                className={`group flex h-full cursor-pointer flex-col border-2 p-6 transition-all duration-300 ease-out will-change-transform hover:-translate-y-1 hover:rotate-2 hover:rounded-2xl hover:border-forest hover:bg-ivory hover:text-ink hover:shadow-[0_18px_40px_rgba(37,41,35,0.28)] ${
                  isActive
                    ? '-translate-y-1 rotate-2 rounded-2xl border-forest bg-ivory text-ink shadow-[0_18px_40px_rgba(37,41,35,0.28)]'
                    : 'border-[#F8F5EF]/20 bg-forest text-[#F8F5EF]'
                }`}
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center border transition-colors duration-300 ${
                    isActive
                      ? 'border-forest/25 bg-white text-forest'
                      : 'border-[#F8F5EF]/25 bg-[#F8F5EF]/5 text-blush group-hover:border-forest/25 group-hover:bg-white group-hover:text-forest'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3
                  className={`mt-5 font-sans text-[15px] font-medium tracking-[0.01em] transition-colors duration-300 ${
                    isActive ? 'text-ink' : 'text-[#F8F5EF] group-hover:text-ink'
                  }`}
                >
                  {benefit.title}
                </h3>
                <p
                  className={`mt-2.5 text-[13.5px] leading-[1.8] transition-colors duration-300 ${
                    isActive ? 'text-muted' : 'text-[#D6D2C9] group-hover:text-muted'
                  }`}
                >
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Benefits
