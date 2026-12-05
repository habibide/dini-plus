import { colors } from '@dini/core'
import { useFavorites } from '@dini/data/react'
import { router, usePathname } from 'expo-router'
import { SymbolView } from 'expo-symbols'
import { Pressable, type ViewStyle } from 'react-native'
import { T } from './ui'
import { useT } from './i18n'

/** Cœur « favori ». Sans compte, il ouvre la connexion puis revient sur l'écran. */
export function FavoriteButton({ teacherId, name, style }: { teacherId: string; name: string; style?: ViewStyle }) {
  const fav = useFavorites()
  const t = useT().favorites
  const path = usePathname()
  const on = fav.has(teacherId)
  const color = on ? colors.bad : colors.ink
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${on ? t.remove : t.add} : ${name}`} hitSlop={8}
      onPress={() => { if (!fav.toggle(teacherId)) router.push({ pathname: '/login', params: { next: path } }) }}
      style={({ pressed }) => [{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? colors.leaf : 'transparent' }, style]}>
      <SymbolView name={{ ios: on ? 'heart.fill' : 'heart', android: 'favorite', web: 'favorite' }} size={24} tintColor={color}
        fallback={<T style={{ fontSize: 22, color }}>{on ? '♥' : '♡'}</T>} />
    </Pressable>
  )
}
