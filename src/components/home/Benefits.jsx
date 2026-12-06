import { Flower2, Gift, Truck, ShieldCheck } from 'lucide-react'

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
  return (
    <section id="about" className="border-y border-line bg-ivory px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-lg">
          <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
            Why BloomCart
          </p>
          <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.01em] text-ink sm:text-[2.35rem]">
            Care in every detail
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div key={benefit.title} className="border-t border-line pt-6">
                <Icon
                  className="h-6 w-6 text-forest"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <h3 className="mt-5 font-sans text-[16px] font-medium tracking-[0.01em] text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-3 max-w-[16rem] text-[14px] leading-[1.8] text-muted">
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
