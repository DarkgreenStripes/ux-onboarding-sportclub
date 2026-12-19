// Molecule: Select all toggle. Receives state and callback; no data access.
import { Pressable, Text, View } from 'react-native'
import { s, colors } from '../../theme'

export default function SelectAllButton({ allSelected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: allSelected }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}
    >
      <View style={[s.checkbox, allSelected ? s.checkboxOn : null]}>
        {allSelected ? <Text style={{ color: colors.onPrimary, fontWeight: '800' }}>✓</Text> : null}
      </View>
      <Text style={s.subtitle}>Select all</Text>
    </Pressable>
  )
}
