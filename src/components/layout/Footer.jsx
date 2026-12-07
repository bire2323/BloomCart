import { useLocation, useNavigate } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { scrollToSection } from '../../utils/scrollToSection'

function InstagramIcon({ className, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function TelegramIcon({ className, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </svg>
  )
}

const shopLinks = [
  { label: 'All Flowers', href: '#shop' },
  { label: 'Roses', href: '#categories' },
  { label: 'Bouquets', href: '#categories' },
  { label: 'Gift Sets', href: '#shop' },
]

const supportLinks = [
  { label: 'Contact Us', href: '#contact' },
  { label: 'Delivery Information', href: '#contact' },
  { label: 'Care Guide', href: '#about' },
  { label: 'FAQs', href: '#contact' },
]

const aboutLinks = [
  { label: 'Our Story', href: '#about' },
  { label: 'Sustainability', href: '#about' },
  { label: 'Journal', href: '#home' },
]

function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavClick = (event, href) => {
    event.preventDefault()
    if (location.pathname === '/') {
      scrollToSection(href)
    } else {
      navigate('/', { state: { scrollTo: href } })
    }
  }

  return (
    <footer id="contact" className="bg-forest px-5 pt-16 pb-8 text-[#E8E5DE] sm:px-6 lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F8F5EF]/15 pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">


            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault()
                handleNavClick('#home')
              }}
              className="shrink-0 font-serif text-[1.7rem] font-medium tracking-tight text-forest"
              aria-label="BloomCart home"
            >
              <img src="/logoBloomCart.png" alt="BloomCart logo" className="h-16 lg:h-24 w-18 lg:w-24" />
            </a>
            <p className="mt-5 max-w-sm text-[15px] leading-[1.85] text-[#D6D2C9]">
              Thoughtfully curated flowers and beautiful gifts, crafted to make
              life&rsquo;s meaningful moments bloom.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F5EF]/25 text-[#F8F5EF] transition-colors duration-200 hover:border-blush hover:text-blush"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F5EF]/25 text-[#F8F5EF] transition-colors duration-200 hover:border-blush hover:text-blush"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href="https://t.me/birhanu_21"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram @birhanu_21"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F5EF]/25 text-[#F8F5EF] transition-colors duration-200 hover:border-blush hover:text-blush"
              >
                <TelegramIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href="mailto:birhanuderso10@gmail.com"
                aria-label="Email birhanuderso10@gmail.com"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F5EF]/25 text-[#F8F5EF] transition-colors duration-200 hover:border-blush hover:text-blush"
              >
                <Mail className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            <div>
              <h3 className="text-[12px] font-medium tracking-[0.18em] text-[#F8F5EF] uppercase">
                Shop
              </h3>
              <ul className="mt-5 space-y-3">
                {shopLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(event) => handleNavClick(event, link.href)}
                      className="text-[14px] text-[#D6D2C9] transition-colors duration-200 hover:text-blush"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium tracking-[0.18em] text-[#F8F5EF] uppercase">
                Support
              </h3>
              <ul className="mt-5 space-y-3">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(event) => handleNavClick(event, link.href)}
                      className="text-[14px] text-[#D6D2C9] transition-colors duration-200 hover:text-blush"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium tracking-[0.18em] text-[#F8F5EF] uppercase">
                About &amp; Contact
              </h3>
              <ul className="mt-5 space-y-3">
                {aboutLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(event) => handleNavClick(event, link.href)}
                      className="text-[14px] text-[#D6D2C9] transition-colors duration-200 hover:text-blush"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2 text-[14px] leading-[1.8] text-[#D6D2C9]">
                <p>
                  <a
                    href="mailto:birhanuderso10@gmail.com"
                    className="transition-colors duration-200 hover:text-blush"
                  >
                    birhanuderso10@gmail.com
                  </a>
                </p>
                <p>
                  <a
                    href="https://t.me/birhanu_21"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-200 hover:text-blush"
                  >
                    Telegram · @birhanu_21
                  </a>
                </p>
                <p>+1 (555) 234-5678</p>
                <p>Mon – Sat, 9:00 – 18:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-[12px] tracking-[0.02em] text-[#C9C5BC] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} BloomCart. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-[#C9C5BC]">Privacy Policy</span>
            <span className="text-[#C9C5BC]">Terms &amp; Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
