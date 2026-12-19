// Molecule: filter controls for name, join date and role. Props only.
import { useMemo, useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import { colors, s } from '../../theme'
import TextField from '../atoms/TextField'
import Button from '../atoms/Button'
import { logLayout } from '../../lib/layout-log'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export default function SearchFilters({
  query,
  onQuery,
  onDate,
  onRole,
  onSearch,
  roleOptions = [],
  filterNote,
  selectedRole = '',
  selectedDate = '',
  onDeleteFilters,
}) {
  const [roleOpen, setRoleOpen] = useState(false)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [draftRole, setDraftRole] = useState(selectedRole)
  const [draftDate, setDraftDate] = useState(selectedDate)
  const [calendarDate, setCalendarDate] = useState(() => new Date())

  const roleValue = selectedRole || draftRole
  const dateValue = selectedDate || draftDate

  const year = calendarDate.getFullYear()
  const month = calendarDate.getMonth()
  const days = useMemo(() => {
    const count = new Date(year, month + 1, 0).getDate()
    const first = new Date(year, month, 1).getDay()
    return [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
  }, [year, month])

  const chooseDate = (day) => {
    const date = `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`
    setDraftDate(date)
    onDate?.(date)
    setCalendarOpen(false)
  }

  const moveMonth = (delta) => setCalendarDate(new Date(year, month + delta, 1))

  return (
    <View style={{ gap: 10 }}>
      <View>
        <Text style={sLabel}>Enter name:</Text>
        <TextField value={query} onChange={onQuery} placeholder="Search by name/lastname" />
      </View>
      <View>
        <Text style={sLabel}>Select date:</Text>
        <Button label={dateValue || 'Select Date'} variant="secondary" onPress={() => setCalendarOpen(true)} />
      </View>
      <View>
        <Text style={sLabel}>Select role:</Text>
        <View style={{ flexDirection: 'row', gap: 8, width: '100%' }} onLayout={(e) => logLayout('filter-row', e)}>
          <View style={{ flexBasis: 0, flexGrow: 1, flexShrink: 1, minWidth: 0, height: 54, overflow: 'hidden' }}>
            <Button label={roleValue || 'Select Role'} variant="secondary" onPress={() => setRoleOpen(true)} />
          </View>
          <View style={{ flexBasis: 0, flexGrow: 1, flexShrink: 1, minWidth: 0, height: 54, overflow: 'hidden' }}>
            <Button label="Search" onPress={onSearch} />
          </View>
        </View>
      </View>
      {filterNote ? <Text style={sNote}>{filterNote}</Text> : null}
      {query || roleValue || dateValue ? (
        <View style={{ width: '100%' }}>
          <Button
            label="Delete search filters"
            variant="secondary"
            onPress={() => {
              setDraftRole('')
              setDraftDate('')
              onDeleteFilters?.()
            }}
          />
        </View>
      ) : null}

      <Modal visible={roleOpen} transparent animationType="fade" onRequestClose={() => setRoleOpen(false)}>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <Text style={s.title}>Select role</Text>
            {roleOptions.map((role) => (
              <Pressable
                key={role}
                onPress={() => {
                  setDraftRole(role)
                  onRole?.(role)
                  setRoleOpen(false)
                }}
                style={{ minHeight: 46, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: colors.line }}
              >
                <Text style={s.subtitle}>{role}</Text>
              </Pressable>
            ))}
            <Button label="Cancel" variant="secondary" onPress={() => setRoleOpen(false)} />
          </View>
        </View>
      </Modal>

      <Modal visible={calendarOpen} transparent animationType="fade" onRequestClose={() => setCalendarOpen(false)}>
        <View style={s.modalOverlay}>
          <View style={[s.modalCard, { maxHeight: '85%' }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Pressable onPress={() => moveMonth(-1)} style={{ padding: 10 }}><Text style={s.subtitle}>‹</Text></Pressable>
              <Text style={s.title}>{MONTHS[month]} {year}</Text>
              <Pressable onPress={() => moveMonth(1)} style={{ padding: 10 }}><Text style={s.subtitle}>›</Text></Pressable>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {days.map((day, index) => (
                <View key={`${index}-${day}`} style={{ width: '14.285%', aspectRatio: 1, padding: 2 }}>
                  {day ? (
                    <Pressable
                      onPress={() => chooseDate(day)}
                      style={{ flex: 1, borderRadius: 12, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Text style={s.subtitle}>{day}</Text>
                    </Pressable>
                  ) : null}
                </View>
              ))}
            </View>
            <Button label="Cancel" variant="secondary" onPress={() => setCalendarOpen(false)} />
          </View>
        </View>
      </Modal>
    </View>
  )
}

const sLabel = { fontSize: 12, fontWeight: '600', color: colors.onSurface, marginBottom: 4 }
const sNote = { fontSize: 11, color: colors.neutralVariant }
