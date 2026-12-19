// Atom: initials avatar, presentational only.
import { Text, View } from 'react-native'
import { s } from '../../theme'

export default function Avatar({ initials }) {
  return (
    <View style={s.avatar}>
      <Text style={s.avatarText}>{initials}</Text>
    </View>
  )
}
