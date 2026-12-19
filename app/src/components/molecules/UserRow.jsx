// Molecule: avatar + name + email/date + role. onSelect is optional (read-only in S4).
import { Pressable, Text, View } from 'react-native'
import Avatar from '../atoms/Avatar'
import { s } from '../../theme'

export default function UserRow({ user, onSelect, compact = false }) {
  const content = (
    <>
      <Avatar initials={`${user.name[0]}${user.lastName[0]}`} />
      <View style={{ flex: 1 }}>
        <Text style={s.subtitle}>{`${user.name} ${user.lastName}`}</Text>
        {compact ? (
          <Text style={s.muted}>{`${user.email} · ${user.joinDate}`}</Text>
        ) : (
          <>
            <Text style={s.muted}>{user.email}</Text>
            <Text style={s.muted}>{user.joinDate}</Text>
          </>
        )}
      </View>
      <View style={s.pill}><Text style={s.pill}>{user.role}</Text></View>
    </>
  )
  return onSelect ? (
    <Pressable onPress={onSelect} accessibilityRole="button" style={s.row}>{content}</Pressable>
  ) : (
    <View style={s.row}>{content}</View>
  )
}
