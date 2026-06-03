'use client'

import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true
    if (path !== '/' && pathname.startsWith(path)) return true
    return false
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-neutral-950/80 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between max-h-20">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 flex items-center justify-center">
            <svg className="w-5 h-5 text-neutral-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 2h10c1.1 0 2 .9 2 2v16c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2z"/>
            </svg>
          </div>
          <span className="text-white font-bold text-base">Sirius RP</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/" className={`text-sm hover:text-cyan-300 transition ${isActive('/') ? 'text-cyan-400 font-semibold' : 'text-neutral-400'}`}>Home</a>
          <a href="/status" className="text-neutral-400 text-sm hover:text-white transition">Check Status</a>
          <a href="/rules" className={`text-sm hover:text-cyan-300 transition ${isActive('/rules') ? 'text-cyan-400 font-semibold' : 'text-neutral-400'}`}>Rules</a>
        </div>

        {/* Discord Login Button */}
        <a href="/login">
          <button className="bg-cyan-500 text-black px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-cyan-400 transition flex items-center gap-2 whitespace-nowrap">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.211.375-.444.864-.607 1.25a18.27 18.27 0 0 0-5.487 0c-.163-.386-.395-.875-.607-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.294a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.098.246.198.373.295a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.77 1.364 1.225 1.994a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.057c.5-4.565-.838-8.53-3.549-12.057a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-.965-2.157-2.156c0-1.193.964-2.157 2.157-2.157c1.193 0 2.156.964 2.157 2.157c0 1.19-.964 2.156-2.157 2.156zm7.975 0c-1.183 0-2.157-.965-2.157-2.156c0-1.193.964-2.157 2.157-2.157c1.193 0 2.156.964 2.157 2.157c0 1.19-.964 2.156-2.157 2.156z"/>
            </svg>
            Login
          </button>
        </a>
      </div>
    </nav>
  )
}
