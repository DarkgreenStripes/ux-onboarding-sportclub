// Molecule: one role option; selection is reported through props.
import { Pressable, Text } from 'react-native'
import { s, colors } from '../../theme'

export default function RoleOption({ role, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[s.row, selected ? { backgroundColor: colors.primary } : null]}
    >
      <Text style={[s.subtitle, selected ? { color: colors.onPrimary } : null]}>
        {role}{selected ? ' (selected)' : ''}
      </Text>
    </Pressable>
  )
}
