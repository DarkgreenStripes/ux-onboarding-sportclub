// Molecule: one tile in the 3-column grid. Gestures are handled by props.
import { useRef } from 'react'
import { Pressable, Text, View } from 'react-native'
import Avatar from '../atoms/Avatar'
import CircleCheck from '../atoms/CircleCheck'
import { s, colors } from '../../theme'

export default function SelectableTile({ user, selected, selectionMode, onPress, onLongPress, onDragEnter }) {
  const suppressPressRef = useRef(false)
  const suppressTimerRef = useRef(null)

  const handleLongPress = () => {
    suppressPressRef.current = true
    if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current)
    suppressTimerRef.current = setTimeout(() => { suppressPressRef.current = false }, 700)
    onLongPress?.()
  }

  return (
    <Pressable
      onPress={() => {
        if (suppressPressRef.current) {
          suppressPressRef.current = false
          if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current)
          return
        }
        onPress?.()
      }}
      onLongPress={handleLongPress}
      delayLongPress={1000}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[s.tile, { width: '100%' }, selected ? { borderColor: colors.primary } : null]}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={s.tileAvatar}>
          <Text style={s.avatarText}>{`${user.name[0]}${user.lastName[0]}`}</Text>
        </View>
        {selected ? <CircleCheck size={24} /> : null}
      </View>
      <Text numberOfLines={2} ellipsizeMode="tail" style={s.subtitle}>{`${user.name} ${user.lastName}`}</Text>
      <Text numberOfLines={1} ellipsizeMode="tail" style={s.muted}>{user.role}</Text>
      <Text numberOfLines={1} ellipsizeMode="tail" style={s.muted}>{user.joinDate}</Text>
      {selectionMode && !selected ? <Text style={s.muted}>not marked</Text> : null}
    </Pressable>
  )
}
