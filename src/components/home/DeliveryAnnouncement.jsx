import { Truck } from 'lucide-react'

function DeliveryAnnouncement() {
  return (
    <div className="border-b border-line/70 bg-[#F2EEE8] lg:hidden">
      <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[10.5px] font-medium uppercase tracking-[0.14em] text-forest/90">
        <Truck className="h-3.5 w-3.5 shrink-0 text-forest/70" strokeWidth={1.6} aria-hidden="true" />
        <span className="truncate">Same-Day Hand-Tied Delivery &bull; Order by 1 PM</span>
      </p>
    </div>
  )
}

export default DeliveryAnnouncement
