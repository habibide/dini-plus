'use client'

import { useFavorites } from '@dini/data/react'
import { usePathname, useRouter } from 'next/navigation'
import { cx } from './styles'
import { useT } from '@/i18n/locale'

const HEART = 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z'

/** Cœur « favori ». Sans compte, il mène à la connexion puis revient sur la page. */
export function FavoriteButton({ teacherId, name, className }: { teacherId: string; name: string; className?: string }) {
  const fav = useFavorites()
  const t = useT().favorites
  const router = useRouter()
  const path = usePathname()
  const on = fav.has(teacherId)
  const label = `${on ? t.remove : t.add} : ${name}`
  return (
    <button type="button" aria-pressed={on} aria-label={label} title={label}
      onClick={(e) => { e.stopPropagation(); if (!fav.toggle(teacherId)) router.push(`/login?next=${encodeURIComponent(path + window.location.search)}`) }}
      className={cx('grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition hover:bg-leaf', on ? 'text-bad' : 'text-ink', className)}>
      <svg viewBox="0 0 24 24" className="size-6" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden><path d={HEART} /></svg>
    </button>
  )
}
