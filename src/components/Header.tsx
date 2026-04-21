import { useEffect, useState } from 'react'
import Icon from './Icon'

const navLinks = [
  { href: '#courses', label: 'Khoá học' },
  { href: '#paths',   label: 'Lộ trình' },
  { href: '#pricing', label: 'Học phí' },
  { href: '#blog',    label: 'Blog' },
  { href: '#biz',     label: 'Doanh nghiệp' },
] as const

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<string>(
    () => (typeof window !== 'undefined' && window.location.hash) || '#courses'
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onHash = () => setActiveHref(window.location.hash || '#courses')
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false) }
    window.addEventListener('scroll', onScroll)
    window.addEventListener('hashchange', onHash)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header
      className={[
        'sticky top-0 z-50',
        'bg-cream-50/[0.82] backdrop-blur-[14px]',
        'border-b transition-colors duration-base ease-out',
        scrolled ? 'border-border' : 'border-transparent',
      ].join(' ')}
    >
      <div className="relative max-w-page mx-auto flex items-center gap-3 px-5 py-3 lg:gap-8 lg:px-8 lg:py-3.5">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 no-underline text-fg font-bold tracking-[-0.01em] text-[17px]"
        >
          <div className="w-8 h-8 rounded-[9px] bg-brand-500 text-white flex items-center justify-center font-mono font-bold text-sm shadow-brand">
            {'{}'}
          </div>
          <span>SonDoIT</span>
        </a>

        {/* Nav — inline row on desktop, dropdown panel on tablet/mobile */}
        <nav
          data-open={menuOpen ? 'true' : 'false'}
          className={[
            // mobile base: dropdown under header
            'flex-col items-stretch gap-0.5',
            'absolute top-full left-0 right-0',
            'px-3 pt-2 pb-3',
            'bg-cream-50/95 backdrop-blur-[14px]',
            'border-y border-border shadow-md',
            'z-[49]',
            menuOpen ? 'flex' : 'hidden',
            // desktop: inline row, no panel chrome
            'lg:flex lg:flex-row lg:items-center lg:gap-0.5 lg:ml-2',
            'lg:static lg:p-0 lg:bg-transparent lg:backdrop-blur-none',
            'lg:border-0 lg:shadow-none',
          ].join(' ')}
        >
          {navLinks.map(l => {
            const isActive = activeHref === l.href
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => { setActiveHref(l.href); setMenuOpen(false) }}
                className={[
                  'no-underline text-sm font-medium',
                  'px-3.5 py-3 rounded-md w-full',
                  'transition-colors duration-fast ease-out',
                  'lg:py-2 lg:rounded-lg lg:w-auto lg:text-sm',
                  'text-fg-muted hover:text-fg hover:bg-cream-100',
                  isActive ? 'text-fg bg-cream-100' : '',
                ].join(' ')}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        <div className="flex-1" />

        {/* Search — hidden on tablet/mobile */}
        <label
          className={[
            'hidden lg:flex items-center gap-2',
            'bg-cream-100 border border-border rounded-md',
            'px-3 py-1.5',
            'text-fg-subtle text-[13px] min-w-[220px] cursor-text',
            'transition duration-[160ms] ease-out',
            'focus-within:border-brand-500 focus-within:bg-white',
            'focus-within:ring-[3px] focus-within:ring-brand-100',
            'focus-within:shadow-brand',
          ].join(' ')}
        >
          <Icon name="search" size={14} />
          <input
            type="search"
            placeholder="Tìm khoá học…"
            aria-label="Tìm khoá học"
            className="flex-1 min-w-0 bg-transparent border-0 outline-none p-0 m-0 font-[inherit] text-[13px] text-fg leading-snug placeholder:text-fg-subtle"
          />
          <span className="font-mono text-[11px] bg-white border border-border rounded-xs px-1.5 py-px ml-auto text-fg-muted">
            ⌘K
          </span>
        </label>

        {/* CTA group */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden sm:inline-flex bg-transparent border-0 text-fg text-sm font-semibold px-3.5 py-2 rounded-lg cursor-pointer hover:bg-cream-100 transition-colors"
          >
            Đăng nhập
          </button>
          <button
            type="button"
            className={[
              'bg-brand-500 text-white border-0',
              'text-[13px] sm:text-sm font-semibold',
              'px-3 py-2 sm:px-4 sm:py-2.5',
              'rounded-md cursor-pointer shadow-brand',
              'inline-flex items-center gap-1.5',
              'hover:bg-brand-600 transition-colors',
            ].join(' ')}
          >
            Học thử miễn phí
            <Icon name="arrow" size={14} />
          </button>

          {/* Hamburger — tablet/mobile only */}
          <button
            type="button"
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
            className="inline-flex lg:hidden order-last items-center justify-center w-10 h-10 bg-cream-100 border border-border rounded-md text-fg cursor-pointer p-0 hover:bg-cream-200 transition-colors"
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
