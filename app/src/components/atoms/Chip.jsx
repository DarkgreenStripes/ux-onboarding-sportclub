// Atom: selectable pill; state and callback supplied by props.
import { Pressable, Text } from 'react-native'
import { s, colors } from '../../theme'

export default function Chip({ label, active = false, onPress, disabled = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={[
        s.button,
        s.buttonSecondary,
        { minHeight: 36, borderColor: active ? colors.primary : colors.outline },
        active ? { backgroundColor: colors.primary } : null,
      ]}
    >
      <Text style={[s.buttonText, { color: active ? colors.onPrimary : colors.primary, fontSize: 12 }]}>
        {label}
      </Text>
    </Pressable>
  )
}
