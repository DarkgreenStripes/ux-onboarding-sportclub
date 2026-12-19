// Atom: visible field label, always above its input.
import { Text } from 'react-native'
import { s } from '../../theme'

export default function Label({ children }) {
  return <Text style={s.label}>{children}</Text>
}
