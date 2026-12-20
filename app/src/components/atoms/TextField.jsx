// Atom: controlled text input. Value, error and callback arrive as props.
import { Text, TextInput, View } from 'react-native'
import { s, colors } from '../../theme'

export default function TextField({
  value,
  onChange,
  error,
  placeholder,
  secure = false,
  keyboardType,
  autoCapitalize,
  autoCorrect,
  autoComplete,
  maxLength,
}) {
  return (
    <View>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        autoComplete={autoComplete}
        maxLength={maxLength}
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
