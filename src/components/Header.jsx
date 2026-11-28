import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { IMG, NAV_LINKS, waLink } from '../data'

export default function Header() {
  const [active, setActive] = useState('tentang-kami')
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    if (!isHome) return
    const ids = NAV_LINKS.map((l) => l.path)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [isHome])

  const baseNav =
    'font-label-lg text-label-lg transition-colors rounded-lg px-3 py-1.5'
  const activeNav = 'bg-primary-container text-on-primary font-bold'
  const idleNav = 'text-on-surface-variant hover:text-on-surface'

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(59,36,24,0.06)]">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 shrink-0">
          <Link to="/">
            <img
              alt="Oasis x Yosusi Logo"
              className="h-8 w-auto object-contain"
              src={IMG.logo}
            />
          </Link>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight">
              Oasis x Yosusi
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline-block">
              Metro Square Mertoyudan
            </span>
          </div>
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="font-label-sm text-label-sm">
              Buka Setiap Hari 09.00 - 22.00 WIB
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={`/#${link.path}`}
              aria-current={
                isHome && active === link.path ? 'page' : undefined
              }
              className={`${baseNav} ${
                isHome && active === link.path ? activeNav : idleNav
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-variant hover:text-on-surface transition-all"
            to="/reservasi"
          >
            Reservasi Meja
          </Link>
          <a
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-[0_4px_16px_-2px_rgba(59,36,24,0.06)]"
            href={waLink()}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon name="chat" className="text-[18px]" />
            <span className="hidden md:inline">Order WhatsApp</span>
          </a>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
            <Icon name="person" className="text-on-primary text-[18px]" />
          </div>
        </div>
      </div>
    </header>
  )
}