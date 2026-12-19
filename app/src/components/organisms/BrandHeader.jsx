// Organism: brand header. Compact on every screen except S1. Props only.
import { Text, View } from 'react-native'
import Icon from '../atoms/Icon'
import { s, colors } from '../../theme'

export default function BrandHeader({ brand, name, tagline, compact = false }) {
  if (compact) {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 8 }}>
        <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="logo" size={20} color={colors.primary} />
        </View>
        <Text style={[s.subtitle, { fontWeight: '800' }]}>{brand}</Text>
        {name ? <Text style={s.muted}>{name}</Text> : null}
      </View>
    )
  }
  return (
    <View style={{ gap: 10, paddingTop: 18, paddingBottom: 8 }}>
      <View style={{ width: 56, height: 56, borderRadius: 18, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="logo" size={32} color={colors.primary} />
      </View>
      <Text style={[s.title, { fontSize: 28, lineHeight: 34 }]}>{name}</Text>
      <Text style={s.muted}>{tagline}</Text>
    </View>
  )
}
