import { NAV_LINKS } from '../constants'

const TOP_LINK = '#top'
const BRAND_NAME = 'Lumora'
const SIGN_IN_LABEL = 'Sign in'
const START_FREE_LABEL = 'Start free'
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[3px]'

function ButterflyMark() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6v13" />
      <path d="M12 11C11 6 7 3.5 4 4.5c-1.5 3 .5 7 8 6.5" />
      <path d="M12 11c1-5 5-7.5 8-6.5 1.5 3-.5 7-8 6.5" />
      <path d="M12 13c-4-.5-7 1.5-7 4.5 0 1.5 1.5 2.5 3.5 2 2.5-.6 3.5-3.2 3.5-6.5" />
      <path d="M12 13c4-.5 7 1.5 7 4.5 0 1.5-1.5 2.5-3.5 2-2.5-.6-3.5-3.2-3.5-6.5" />
    </svg>
  )
}

type NavbarProps = { menuOpen: boolean; onMenuToggle: () => void }

export default function Navbar({ menuOpen, onMenuToggle }: NavbarProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav aria-label="Main" className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10 lg:py-6">
        <a href={TOP_LINK} aria-label="Lumora home" className={`flex items-center gap-2 text-[15px] font-medium lg:justify-self-start ${FOCUS}`}>
          <ButterflyMark />
          <span>{BRAND_NAME}</span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-1.5 shadow-lg shadow-black/10 backdrop-blur-xl lg:flex">
          {NAV_LINKS.map((item) => (
            <a key={item} href={TOP_LINK} className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:bg-white/15 ${FOCUS}`}>
              {item}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-4 lg:ml-0 lg:justify-self-end">
          <a href={TOP_LINK} className={`hidden text-[13px] font-medium sm:inline ${FOCUS}`}>{SIGN_IN_LABEL}</a>
          <a href={TOP_LINK} className={`hidden rounded-full border border-white/25 bg-black/30 px-4 py-2 text-[13px] backdrop-blur xs:inline-flex ${FOCUS}`}>{START_FREE_LABEL}</a>
          <button
            type="button"
            onClick={onMenuToggle}
            aria-expanded={menuOpen}
            aria-controls="menu-overlay"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur lg:hidden ${FOCUS}`}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}
