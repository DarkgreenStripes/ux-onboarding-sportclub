// S2 · User list — filters, scrollable grid of all users and O1 spotlight targets.
import { useState } from 'react'
import { Modal, Pressable, Text, useWindowDimensions, View } from 'react-native'
import { AttachStep } from 'react-native-spotlight-tour'
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import SearchFilters from '../../components/molecules/SearchFilters'
import SelectionGrid from '../../components/organisms/SelectionGrid'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { s, colors, layout } from '../../theme'
import { logLayout } from '../../lib/layout-log'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S2UserList({
  navigate,
  users,
  query,
  setQuery,
  setSelectedId,
  onAdd,
  onNoResults,
  onLongPress,
  o1Active,
  onOpenO1,
}) {
  const { width: windowWidth } = useWindowDimensions()
  const hostWidth = Math.max(0, windowWidth - layout.pageGutter * 2)
  const [helpMenuOpen, setHelpMenuOpen] = useState(false)
  const [draftRole, setDraftRole] = useState('')
  const [draftDate, setDraftDate] = useState('')
  const [appliedQuery, setAppliedQuery] = useState('')
  const [appliedRole, setAppliedRole] = useState('')
  const [appliedDate, setAppliedDate] = useState('')

  const filtered = users.filter((user) => {
    const nameMatch = !appliedQuery || `${user.name} ${user.lastName} ${user.email}`.toLowerCase().includes(appliedQuery.toLowerCase())
    const roleMatch = !appliedRole || user.role === appliedRole
    const dateMatch = !appliedDate || user.joinDate === appliedDate
    return nameMatch && roleMatch && dateMatch
  })

  const runSearch = () => {
    setAppliedQuery(query)
    setAppliedRole(draftRole)
    setAppliedDate(draftDate)
    const matches = users.filter((user) => {
      const nameMatch = !query || `${user.name} ${user.lastName} ${user.email}`.toLowerCase().includes(query.toLowerCase())
      const roleMatch = !draftRole || user.role === draftRole
      const dateMatch = !draftDate || user.joinDate === draftDate
      return nameMatch && roleMatch && dateMatch
    })
    if (matches.length === 0) onNoResults()
  }

  return (
    <ScreenTemplate
      id="S2 · User list"
      title="My Users"
      compactBrand
      note="open / add"
      tabs={
        <BottomTabs
          items={TABS}
          active="MyUsers"
          onSelect={(tab) => {
            if (tab === 'MyUsers') navigate('S2')
          }}
        />
      }
      footer={
        <AttachStep index={0} fill style={{ width: hostWidth }}>
          <View style={{ width: '100%' }} onLayout={(e) => logLayout('attach-footer', e)}>
            <Button label="+ Add New User" onPress={onAdd} />
          </View>
        </AttachStep>
      }
    >
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', zIndex: 20 }}>
        <Pressable
          onPress={() => setHelpMenuOpen((open) => !open)}
          accessibilityRole="button"
          accessibilityLabel="Open help options"
          style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.outline }}
        >
          <Text style={{ color: colors.primary, fontSize: 20, fontWeight: '800' }}>?</Text>
        </Pressable>
        <Modal visible={helpMenuOpen} transparent animationType="fade" onRequestClose={() => setHelpMenuOpen(false)}>
          <Pressable style={s.modalOverlay} onPress={() => setHelpMenuOpen(false)}>
            <View style={[s.modalCard, { alignSelf: 'flex-end', width: 260 }]}>
              <Pressable
                onPress={async () => {
                  setHelpMenuOpen(false)
                  await onOpenO1?.()
                }}
                style={{ minHeight: 48, justifyContent: 'center', paddingHorizontal: 10 }}
                accessibilityRole="button"
                accessibilityLabel="Restart O1 user-list tour"
              >
                <Text style={s.subtitle}>Restart O1 user-list tour</Text>
              </Pressable>
            </View>
          </Pressable>
        </Modal>
      </View>
      <AttachStep index={2} fill style={{ width: hostWidth }}>
        <View onLayout={(e) => logLayout('attach-filter', e)}>
          <SearchFilters
            query={query}
            onQuery={setQuery}
            onDate={setDraftDate}
            onRole={setDraftRole}
            selectedRole={draftRole}
            selectedDate={draftDate}
            roleOptions={['Owner', 'Coach', 'Athlete', 'Staff', 'Admin', 'Regular user']}
            onSearch={runSearch}
            onDeleteFilters={() => {
              setQuery('')
              setDraftRole('')
              setDraftDate('')
              setAppliedQuery('')
              setAppliedRole('')
              setAppliedDate('')
            }}
          />
        </View>
      </AttachStep>
      <AttachStep index={1} fill style={{ width: hostWidth }}>
        <View style={{ width: '100%' }} onLayout={(e) => logLayout('attach-grid', e)}>
          <SelectionGrid
            users={filtered}
            selected={[]}
            selectionMode={false}
            height={380}
            nestedScrollEnabled
            onToggle={(id) => { setSelectedId(id); navigate('S4') }}
            onLongPress={onLongPress}
          />
        </View>
      </AttachStep>
      <Text style={s.muted}>{`${filtered.length} users`}</Text>
    </ScreenTemplate>
  )
}
