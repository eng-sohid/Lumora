import { useCallback, useState } from 'react'
import VideoBackground from './components/VideoBackground'
import Navbar from './components/Navbar'
import MenuOverlay from './components/MenuOverlay'
import Hero from './components/Hero'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), [])

  return (
    <div className="relative h-full min-h-[100svh] w-full bg-[#0a3a73] font-sans text-white">
      <VideoBackground />
      <MenuOverlay open={menuOpen} onClose={closeMenu} />
      <Navbar menuOpen={menuOpen} onMenuToggle={toggleMenu} />
      <Hero />
    </div>
  )
}
