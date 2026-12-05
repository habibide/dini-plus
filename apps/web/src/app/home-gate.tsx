'use client'

import { useAccount } from '@dini/data/react'
import { DashboardScreen } from './progress/dashboard-screen'
import { HomeScreen } from './home-screen'
import { TeacherHome } from './teacher/home-screen'

// Une fois connecté, l'accueil devient l'espace personnel (comme le tableau de bord de Preply) :
// la famille voit son suivi, le professeur son espace. Sans compte (et le temps de lire la session),
// on garde la page de présentation, rendue côté serveur.
export function HomeGate() {
  const account = useAccount()
  if (account?.role === 'family') return <DashboardScreen />
  if (account?.role === 'teacher') return <TeacherHome />
  return <HomeScreen />
}
