// Molecule: pressable select with a bottom-sheet list. Presentational, props only.
import { useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import Label from '../atoms/Label'
import Button from '../atoms/Button'
import { colors, s } from '../../theme'

export default function SelectField({ label, value, onChange, options = [], error, placeholder = 'Select' }) {
  const [open, setOpen] = useState(false)
  return (
    <View>
      <Label>{label}</Label>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => setOpen(true)}
        style={[s.input, error ? s.inputError : null, { justifyContent: 'center' }]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={[s.subtitle, !value ? { color: colors.muted } : null]}>{value || placeholder}</Text>
          <Text style={[s.subtitle, { color: colors.muted }]}>▾</Text>
        </View>
      </Pressable>
      {error ? <Text style={s.errorText}>! {error}</Text> : null}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={s.modalOverlay} onPress={() => setOpen(false)}>
          <View style={s.modalCard}>
            <Text style={s.title}>{label}</Text>
            {options.map((option) => (
              <Pressable
                key={option}
                onPress={() => { onChange(option); setOpen(false) }}
                accessibilityRole="button"
                accessibilityLabel={option}
                style={{
                  minHeight: 48,
                  justifyContent: 'center',
                  borderBottomWidth: 1,
                  borderBottomColor: colors.line,
                }}
              >
                <Text style={s.subtitle}>{option}</Text>
              </Pressable>
            ))}
            <Button label="Cancel" variant="secondary" onPress={() => setOpen(false)} />
          </View>
        </Pressable>
      </Modal>
    </View>
  )
}
