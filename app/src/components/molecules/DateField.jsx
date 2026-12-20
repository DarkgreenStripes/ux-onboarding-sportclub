// Molecule: date field with a Monday-first bottom-sheet calendar. Presentational, props only.
import { useMemo, useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import Label from '../atoms/Label'
import Button from '../atoms/Button'
import { colors, s } from '../../theme'
import { isFutureDate } from '../../lib/validation'

const DAY_NAMES = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export default function DateField({ label, value, onChange, error, placeholder = 'Select date' }) {
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState(() => {
    const picked = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
    return picked ? new Date(Number(picked[3]), Number(picked[2]) - 1, 1) : new Date()
  })

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const cells = useMemo(() => {
    const count = new Date(year, month + 1, 0).getDate()
    // Monday first: JS getDay() is Sunday=0, so shift by 6.
    const offset = (new Date(year, month, 1).getDay() + 6) % 7
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
  }, [year, month])

  const choose = (day) => {
    onChange(`${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`)
    setOpen(false)
  }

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
          <View style={[s.modalCard, { maxHeight: '85%' }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Pressable
                onPress={() => setCursor(new Date(year, month - 1, 1))}
                accessibilityRole="button"
                accessibilityLabel="Previous month"
                style={{ padding: 10 }}
              >
                <Text style={s.subtitle}>‹</Text>
              </Pressable>
              <Text style={s.title}>{MONTHS[month]} {year}</Text>
              <Pressable
                onPress={() => setCursor(new Date(year, month + 1, 1))}
                accessibilityRole="button"
                accessibilityLabel="Next month"
                style={{ padding: 10 }}
              >
                <Text style={s.subtitle}>›</Text>
              </Pressable>
            </View>
            <View style={{ flexDirection: 'row' }}>
              {DAY_NAMES.map((day) => (
                <Text key={day} style={[s.label, { width: '14.285%', textAlign: 'center', fontSize: 12, marginBottom: 4 }]}>
                  {day}
                </Text>
              ))}
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {cells.map((day, index) => {
                if (!day) return <View key={`empty-${index}`} style={{ width: '14.285%' }} />
                const date = `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`
                const disabled = isFutureDate(date)
                return (
                  <Pressable
                    key={date}
                    onPress={() => choose(day)}
                    disabled={disabled}
                    accessibilityRole="button"
                    accessibilityLabel={date}
                    accessibilityState={{ disabled }}
                    style={{
                      width: '14.285%',
                      aspectRatio: 1,
                      padding: 2,
                      opacity: disabled ? 0.35 : 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 12,
                      backgroundColor: colors.accentSoft,
                    }}
                  >
                    <Text style={s.subtitle}>{day}</Text>
                  </Pressable>
                )
              })}
            </View>
            <Button label="Cancel" variant="secondary" onPress={() => setOpen(false)} />
          </View>
        </Pressable>
      </Modal>
    </View>
  )
}
