export const categories = [
  {
    id: 'roses',
    name: 'Roses',
    description: 'Timeless expressions of love',
    image:
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tulips',
    name: 'Tulips',
    description: 'Fresh, graceful simplicity',
    image:
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bouquets',
    name: 'Bouquets',
    description: 'Hand-tied seasonal arrangements',
    image:
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'indoor-plants',
    name: 'Indoor Plants',
    description: 'Living greenery for every room',
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gift-sets',
    name: 'Gift Sets',
    description: 'Thoughtfully curated presents',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'seasonal-flowers',
    name: 'Seasonal Flowers',
    description: "The best of nature's moment",
    image:
      'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=900&q=80',
  },
]

export const products = [
  {
    id: 'classic-rose-bouquet',
    name: 'Classic Rose Bouquet',
    category: 'Roses',
    price: 68,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'A timeless gathering of deep red roses, wrapped with natural elegance.',
    description:
      'A carefully arranged collection of premium deep red roses, selected for their colour, freshness, and natural beauty. Hand-tied by our florists and finished with soft, natural wrapping, it is a classic gesture for romance, anniversaries, and thoughtful everyday surprises.',
    productDetails: [
      'Premium fresh red roses',
      'Hand-tied and wrapped by our florists',
      'Finished with a hand-written gift note',
      'Delivered in protective packaging',
    ],
    careInstructions: [
      'Trim 2–3 cm from the stems before placing in fresh water',
      'Change the water every two days',
      'Keep away from direct sunlight, heat, and draughts',
    ],
    availability: 'In stock',
    isFeatured: true,
    isNew: false,
    createdAt: '2026-01-06',
  },
  {
    id: 'blush-garden-arrangement',
    name: 'Blush Garden Arrangement',
    category: 'Bouquets',
    price: 74,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'Soft blush blooms arranged with garden-inspired texture and warmth.',
    description:
      'A romantic, garden-inspired arrangement built around soft blush tones and layered texture. Each stem is chosen by hand to create a natural, effortless shape that feels as though it was gathered fresh from the garden.',
    productDetails: [
      'Seasonal blush-toned blooms',
      'Garden-inspired, organic silhouette',
      'Hand-tied with natural ribbon',
      'Ideal for gifting and celebrations',
    ],
    careInstructions: [
      'Re-cut the stems at an angle before arranging',
      'Top up the water daily and keep it clear',
      'Mist lightly and avoid direct heat',
    ],
    sizeOptions: ['Standard', 'Deluxe', 'Grand'],
    availability: 'In stock',
    isFeatured: true,
    isNew: false,
    createdAt: '2026-01-12',
  },
  {
    id: 'white-tulip-collection',
    name: 'White Tulip Collection',
    category: 'Tulips',
    price: 52,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'Crisp white tulips that bring calm, light, and quiet sophistication.',
    description:
      'A clean, minimalist collection of fresh white tulips chosen for their crisp petals and graceful form. Understated yet elegant, this arrangement brings a sense of calm and light to any space.',
    productDetails: [
      'Fresh premium white tulips',
      'Simple, elegant presentation',
      'Wrapped in natural paper',
      'A calm, versatile gift',
    ],
    careInstructions: [
      'Keep the stems in cool, shallow water',
      'Trim stems every couple of days',
      'Display away from ripening fruit',
    ],
    availability: 'In stock',
    isFeatured: true,
    isNew: false,
    createdAt: '2026-01-16',
  },
  {
    id: 'elegant-orchid-plant',
    name: 'Elegant Orchid Plant',
    category: 'Indoor Plants',
    price: 58,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1610397648930-477b8c7f0943?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1610397648930-477b8c7f0943?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'A graceful phalaenopsis orchid, a lasting gift of natural beauty.',
    description:
      'A living gift that lasts far beyond a bouquet. This phalaenopsis orchid arrives in a presentation pot, bringing sculptural elegance and a long season of blooms to a home or workspace.',
    productDetails: [
      'Phalaenopsis orchid in a presentation pot',
      'Long-lasting, repeat-blooming plant',
      'Low-maintenance indoor beauty',
      'A thoughtful lasting gift',
    ],
    careInstructions: [
      'Water sparingly, allowing roots to dry between drinks',
      'Place in bright, indirect light',
      'Avoid cold draughts and direct midday sun',
    ],
    availability: 'In stock',
    isFeatured: true,
    isNew: false,
    createdAt: '2026-01-20',
  },
  {
    id: 'seasonal-flower-box',
    name: 'Seasonal Flower Box',
    category: 'Seasonal Flowers',
    price: 85,
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1494336934272-f0efcedfc8d7?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1494336934272-f0efcedfc8d7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'A curated box of the season’s finest stems, artfully composed.',
    description:
      'Our florists select the finest stems of the moment and compose them into a clean, contemporary flower box. The result is a design-led arrangement that celebrates the best of the current season.',
    productDetails: [
      'Seasonal stems chosen by our florists',
      'Arranged in a water-retaining box',
      'No vase required',
      'Ready to display on arrival',
    ],
    careInstructions: [
      'Top up the water in the box every two days',
      'Keep in a cool spot away from direct sun',
      'Remove spent blooms to keep it fresh',
    ],
    sizeOptions: ['Standard', 'Deluxe'],
    availability: 'In stock',
    isFeatured: true,
    isNew: false,
    createdAt: '2026-01-24',
  },
  {
    id: 'romantic-rose-collection',
    name: 'Romantic Rose Collection',
    category: 'Roses',
    price: 96,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'Lush pink roses gathered for moments that deserve something unforgettable.',
    description:
      'An abundant collection of lush pink roses, gathered for the moments that deserve something truly memorable. Generously proportioned and softly wrapped, it makes a striking, romantic statement.',
    productDetails: [
      'An abundant arrangement of pink roses',
      'Generously proportioned stems',
      'Hand-tied with a soft ribbon',
      'A romantic statement gift',
    ],
    careInstructions: [
      'Trim the stems and refresh the water on arrival',
      'Keep in a cool room away from heat',
      'Remove outer guard petals if desired',
    ],
    availability: 'In stock',
    isFeatured: true,
    isNew: true,
    createdAt: '2026-02-02',
  },
  {
    id: 'spring-meadow-bouquet',
    name: 'Spring Meadow Bouquet',
    category: 'Bouquets',
    price: 62,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'A joyful mix of meadow blooms in soft, sunlit tones.',
    description:
      'A loose, joyful bouquet inspired by a spring meadow. Soft, sunlit tones and a natural, airy shape make this an easy gift for birthdays, thank-yous, and everyday brightness.',
    productDetails: [
      'A mixed selection of meadow-style blooms',
      'Airy, natural hand-tied shape',
      'Soft, sunlit colour palette',
      'Wrapped in natural paper',
    ],
    careInstructions: [
      'Trim stems and change the water regularly',
      'Keep away from direct heat and sunlight',
      'Re-arrange gently to keep the airy shape',
    ],
    availability: 'In stock',
    isFeatured: true,
    isNew: true,
    createdAt: '2026-02-06',
  },
  {
    id: 'premium-gift-set',
    name: 'Premium Gift Set',
    category: 'Gift Sets',
    price: 110,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=900&q=80',
    ],
    shortDescription: 'A beautifully wrapped gift set, designed to delight from the first moment.',
    description:
      'A thoughtfully curated gift set, presented in beautiful packaging and designed to delight from the first moment. Considered details and premium finishing make it an effortless way to give something special.',
    productDetails: [
      'Curated selection of premium items',
      'Presented in signature gift packaging',
      'Finished with a hand-written note',
      'Ready to give on arrival',
    ],
    careInstructions: [
      'Store in a cool, dry place until gifting',
      'Keep away from direct sunlight',
      'Handle any glassware with care',
    ],
    sizeOptions: ['Classic', 'Signature'],
    availability: 'In stock',
    isFeatured: true,
    isNew: false,
    createdAt: '2026-01-30',
  },
]
