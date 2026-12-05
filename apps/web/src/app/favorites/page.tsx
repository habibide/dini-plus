import type { Metadata } from 'next'
import { Suspense } from 'react'
import { RequireAccount } from '@/components/auth'
import { ClientOnly } from '@/components/client-only'
import { FavoritesScreen } from './favorites-screen'

export const metadata: Metadata = { title: 'Favoris' }

export default function Page() {
  return (
    <Suspense>
      <ClientOnly><RequireAccount><FavoritesScreen /></RequireAccount></ClientOnly>
    </Suspense>
  )
}
