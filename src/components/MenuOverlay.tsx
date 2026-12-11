import { useEffect } from 'react'
import { NAV_LINKS } from '../constants'

const TOP_LINK = '#top'
const SIGN_IN_LABEL = 'Sign in'
const START_FREE_LABEL = 'Start free'
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[3px]'

type MenuOverlayProps = { open: boolean; onClose: () => void }

export default function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleResize = () => {
      if (window.innerWidth >= 1024) onClose()
    }
    window.addEventListener('resize', handleResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('resize', handleResize)
    }
  }, [open, onClose])

  return (
    <div
      id="menu-overlay"
      aria-hidden={!open}
      className={`fixed inset-0 z-20 flex flex-col px-6 pb-8 pt-24 backdrop-blur-2xl transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      style={{ background: 'rgba(6,40,79,.9)' }}
    >
      <nav aria-label="Mobile" className="flex flex-col">
        {NAV_LINKS.map((item, index) => (
          <a
            key={item}
            href={TOP_LINK}
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            className={`border-b border-white/15 py-4 font-hand text-3xl transition-[opacity,transform] duration-[450ms] ${FOCUS} ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={{ transitionDelay: open ? `${0.1 + index * 0.05}s` : '0s' }}
          >
            {item}
          </a>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-3">
        <a href={TOP_LINK} tabIndex={open ? 0 : -1} onClick={onClose} className={`w-full rounded-full border border-white/40 py-3.5 text-center text-sm font-medium ${FOCUS}`}>{SIGN_IN_LABEL}</a>
        <a href={TOP_LINK} tabIndex={open ? 0 : -1} onClick={onClose} className={`w-full rounded-full bg-white py-3.5 text-center text-sm font-medium text-slate-900 ${FOCUS}`}>{START_FREE_LABEL}</a>
      </div>
    </div>
  )
}
