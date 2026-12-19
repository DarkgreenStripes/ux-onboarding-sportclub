// Organism: three news cards and five carousel dots for S5 of US1.
import { Text, View } from 'react-native'
import Icon from '../atoms/Icon'
import { s, colors } from '../../theme'

export default function NewsCarousel({ count = 3, dots = 5, activeDot = 1 }) {
  return (
    <View style={{ gap: 12 }}>
      {Array.from({ length: count }, (_, index) => index + 1).map((item) => (
        <View key={item} style={s.row}>
          <View style={{ width: 64, height: 64, borderWidth: 1, borderColor: colors.outline, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="logo" size={28} />
          </View>
          <Text style={s.subtitle}>Noticia del club</Text>
        </View>
      ))}
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4 }}>
        {Array.from({ length: dots }, (_, index) => index + 1).map((dot) => (
          <View
            key={dot}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: dot === activeDot ? colors.primary : colors.primaryContainer,
            }}
          />
        ))}
      </View>
    </View>
  )
}
