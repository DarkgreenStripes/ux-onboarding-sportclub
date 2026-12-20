// Molecule: label + input + inline error. Props only; validation stays in lib/.
import { View } from 'react-native'
import Label from '../atoms/Label'
import TextField from '../atoms/TextField'

export default function LabeledField({
  label,
  value,
  onChange,
  error,
  placeholder,
  secure,
  keyboardType,
  autoCapitalize,
  autoCorrect,
  autoComplete,
  maxLength,
}) {
  return (
    <View>
      <Label>{label}</Label>
      <TextField
        value={value}
        onChange={onChange}
        error={error}
        placeholder={placeholder}
        secure={secure}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        autoComplete={autoComplete}
        maxLength={maxLength}
      />
    </View>
  )
}
