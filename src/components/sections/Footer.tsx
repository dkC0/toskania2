import React from 'react'
import { NAV_LINKS, CONTACT, MENU_CATEGORIES } from '@/data/content'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surf border-t border-brd">
      <div className="max-w-[1400px] mx-auto px-prose py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Logo + statement */}
          <div>
            <a href="#" className="font-display text-[16px] text-txt hover:text-acc transition-colors duration-150 block mb-4">
              Toskania
            </a>
            <p className="font-body italic text-small text-mut leading-relaxed mb-6">
              Autentyczna włoska kuchnia w sercu Jasła. Bo dobre jedzenie łączy ludzi.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="text-mut hover:text-acc transition-colors duration-150 min-w-[44px] min-h-[44px] flex items-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="text-mut hover:text-acc transition-colors duration-150 min-w-[44px] min-h-[44px] flex items-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" aria-label="TripAdvisor" className="text-mut hover:text-acc transition-colors duration-150 min-w-[44px] min-h-[44px] flex items-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="6.5" cy="14" r="3.5" opacity="0.5" />
                  <circle cx="17.5" cy="14" r="3.5" opacity="0.5" />
                  <path d="M12 5C8.13 5 4.68 6.69 2.5 9.5L0 8l2.5 4.5c.61 2.47 2.81 4.37 5.5 4.5L12 21l4-4c2.69-.13 4.89-2.03 5.5-4.5L24 8l-2.5 1.5C19.32 6.69 15.87 5 12 5z" />
                  <circle cx="6.5" cy="14" r="1.5" />
                  <circle cx="17.5" cy="14" r="1.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-body text-micro uppercase tracking-[0.12em] text-mut mb-5">Nawigacja</h3>
            <nav className="space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block font-body text-small text-mut hover:text-txt transition-colors duration-150 hover:underline underline-offset-2"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Menu categories */}
          <div>
            <h3 className="font-body text-micro uppercase tracking-[0.12em] text-mut mb-5">Menu</h3>
            <div className="space-y-3">
              {MENU_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href="#menu"
                  className="block font-body text-small text-mut hover:text-txt transition-colors duration-150 hover:underline underline-offset-2"
                >
                  {cat.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-body text-micro uppercase tracking-[0.12em] text-mut mb-5">Kontakt</h3>
            <div className="space-y-3">
              <p className="font-body text-small text-mut">
                {CONTACT.address}<br />
                {CONTACT.city}
              </p>
              <a
                href={`tel:${CONTACT.phone}`}
                className="block font-body text-small text-mut hover:text-txt transition-colors duration-150 hover:underline underline-offset-2"
              >
                {CONTACT.phone}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="block font-body text-small text-mut hover:text-txt transition-colors duration-150 hover:underline underline-offset-2"
              >
                {CONTACT.email}
              </a>
              <div className="pt-2 space-y-1">
                {CONTACT.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <span className="font-body text-small text-mut">{h.day}</span>
                    <span className="font-body text-small text-txt font-500">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brd pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-micro text-mut">
            &copy; {currentYear} Toskania — Restauracja & Pizzeria. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-micro text-mut hover:text-txt transition-colors duration-150">
              Polityka prywatności
            </a>
            <a href="#" className="font-body text-micro text-mut hover:text-txt transition-colors duration-150">
              Regulamin
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
