import { colors } from '@dini/core'
import { useAccount, useFavoriteTeachers } from '@dini/data/react'
import { router } from 'expo-router'
import { ActivityIndicator, FlatList, View } from 'react-native'
import { SignInPrompt } from '@/lib/auth'
import { Button, T } from '@/lib/ui'
import { useT } from '@/lib/i18n'
import { TeacherCardView } from './(tabs)/search'

/** Professeurs gardés en favori, avec les mêmes cartes que la recherche. */
export default function Favorites() {
  const account = useAccount()
  const list = useFavoriteTeachers()
  const m = useT().favorites
  if (account === null) return <SignInPrompt title={m.title} text={m.empty} next="/favorites" />
  return (
    <FlatList style={{ backgroundColor: colors.paper }} contentInsetAdjustmentBehavior="automatic"
      data={list.data ?? []} keyExtractor={(t) => t.id} renderItem={({ item }) => <TeacherCardView t={item} />}
      ListHeaderComponent={<T tone="muted" style={{ padding: 20, paddingBottom: 14 }}>{m.intro}</T>}
      ListEmptyComponent={list.isPending || account === undefined
        ? <ActivityIndicator style={{ marginTop: 24 }} color={colors.green} />
        : (
          <View style={{ paddingHorizontal: 20, gap: 14 }}>
            <T>{m.empty}</T>
            <Button title={m.browse} onPress={() => router.navigate('/search')} />
          </View>
        )} />
  )
}
