// Atom: green circular check used on selected tiles and Select all.
import { View } from 'react-native'
import Icon from './Icon'
import { s, colors } from '../../theme'

export default function CircleCheck({ size = 36 }) {
  return (
    <View style={[s.circleCheck, { width: size, height: size, borderRadius: size / 2 }]}>
      <Icon name="check" size={size * 0.5} color={colors.onPrimary} />
    </View>
  )
}
