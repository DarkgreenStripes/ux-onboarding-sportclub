// Atom: controlled text input. Value, error and callback arrive as props.
import { Text, TextInput, View } from 'react-native'
import { s, colors } from '../../theme'

export default function TextField({ value, onChange, error, placeholder, secure = false }) {
  return (
    <View>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.line}
        secureTextEntry={secure}
        aria-invalid={Boolean(error)}
        style={[s.input, error ? s.inputError : null]}
      />
      {error ? (
        <Text accessibilityRole="alert" style={s.errorText}>
          ! {error}
        </Text>
      ) : null}
    </View>
  )
}
