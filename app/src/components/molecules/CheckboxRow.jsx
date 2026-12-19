// Molecule: checkbox row with a visible label and optional error.
import { Pressable, Text, View } from 'react-native'
import Icon from '../atoms/Icon'
import { s, colors } from '../../theme'

export default function CheckboxRow({ label, checked, onPress, error }) {
  return (
    <View>
      <Pressable onPress={onPress} accessibilityRole="checkbox" accessibilityState={{ checked }} style={s.row}>
        <View style={[s.checkbox, checked ? s.checkboxOn : null]}>
          {checked ? <Icon name="check" size={12} color={colors.onPrimary} /> : null}
        </View>
        <Text style={s.subtitle}>{label}</Text>
      </Pressable>
      {error ? <Text style={s.errorText}>! {error}</Text> : null}
    </View>
  )
}
