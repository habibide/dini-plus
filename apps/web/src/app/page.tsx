import { Suspense } from 'react'
import { HomeGate } from './home-gate'
import { HomeScreen } from './home-screen'

// Accueil : page de présentation (bannière, chiffres, matières, suivi, trois étapes, garantie,
// recrutement, institutions) pour les visiteurs ; espace personnel une fois connecté.
export default function Home() {
  return (
    <Suspense fallback={<HomeScreen />}>
      <HomeGate />
    </Suspense>
  )
}
