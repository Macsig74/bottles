'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { Music2, CalendarDays, ListMusic, LogOut, ThumbsUp, FolderOpen, Wallet } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  // `short` : libellé compact affiché sous l'icône en nav mobile
  const links = [
    { href: '/', label: 'Accueil', short: 'Accueil', icon: Music2 },
    { href: '/rehearsals', label: 'Répétitions', short: 'Répét.', icon: CalendarDays },
    { href: '/playlist', label: 'Playlist', short: 'Playlist', icon: ListMusic },
    { href: '/proposals', label: 'Propositions', short: 'Propos.', icon: ThumbsUp },
    { href: '/library', label: 'Bibliothèque', short: 'Biblio', icon: FolderOpen },
    { href: '/treasury', label: 'Trésorerie', short: 'Caisse', icon: Wallet },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 border-b border-zinc-800 pt-[env(safe-area-inset-top,0px)]">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-white tracking-tight">
            <Image src="/bottles.png" alt="The Bottles" width={32} height={32} loading="eager" priority className="rounded-md shrink-0" />
            The Bottles
          </Link>
          <div className="hidden sm:flex items-center gap-1">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === href
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Déconnexion</span>
        </button>
      </div>
      {/* Mobile nav — plus haute, et décalée au-dessus de la barre système iOS */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-zinc-900/95 backdrop-blur border-t border-zinc-800 flex pb-[env(safe-area-inset-bottom,0px)]">
        {links.map(({ href, label, short, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              className={`flex-1 flex flex-col items-center justify-center gap-1 pt-3.5 pb-3.5 min-h-[4.25rem] transition-colors ${
                active ? 'text-amber-400' : 'text-zinc-500 active:text-zinc-300'
              }`}
            >
              <Icon size={24} strokeWidth={active ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium leading-none">{short}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
