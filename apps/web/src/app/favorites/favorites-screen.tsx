'use client'

import { useFavoriteTeachers } from '@dini/data/react'
import Link from 'next/link'
import { buttonCls } from '@/components/ui'
import { useT } from '@/i18n/locale'
import { TeacherCardView } from '../teachers/search-screen'

/** Professeurs gardés en favori, avec les mêmes cartes que la recherche. */
export function FavoritesScreen() {
  const all = useT()
  const m = all.favorites
  const list = useFavoriteTeachers()
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-display text-3xl">{m.title}</h1>
        <p className="text-muted">{m.intro}</p>
      </header>
      {list.isPending ? <p className="text-muted">{all.common.loading}</p>
        : !list.data?.length ? (
          <div className="flex flex-col items-start gap-4 rounded-md border-[1.5px] border-line bg-white p-6">
            <p>{m.empty}</p>
            <Link href="/teachers" className={buttonCls.primary}>{m.browse}</Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {list.data.map((t) => <li key={t.id}><TeacherCardView t={t} /></li>)}
          </ul>
        )}
    </div>
  )
}
