// S9 · Marked users — 3-column grid with circular checks, Select all and red Delete. O2 tip here.
import { Modal, Pressable, Text, View } from 'react-native'
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import SearchFilters from '../../components/molecules/SearchFilters'
import SelectAllButton from '../../components/molecules/SelectAllButton'
import MassDeleteButton from '../../components/molecules/MassDeleteButton'
import SelectionGrid from '../../components/organisms/SelectionGrid'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { s } from '../../theme'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S9MarkedUsers({
  navigate,
  users,
  selected,
  onToggle,
  onLongPress,
  dragActive,
  onSelectAll,
  allSelected,
  onMassDelete,
  onCancelSelection,
  showO2,
  onDismissO2,
}) {
  return (
    <ScreenTemplate
      id="S9 · Marked users"
      title="Marked users"
      compactBrand
      note="O2 ends with Got it or the first selection; only Help can show it again."
      tabs={
        <BottomTabs items={TABS} active="MyUsers" onSelect={(tab) => {
          if (tab === 'MyUsers') navigate('S2')
          if (tab === 'Profile') navigate('S4')
          if (tab === 'Dashboard') navigate('S1')
        }} />
      }
      footer={
        <View
          style={{
            flexDirection: 'row',
            gap: 8,
            justifyContent: selected.length > 0 ? 'space-between' : 'center',
          }}
        >
          {selected.length > 0 ? <MassDeleteButton onPress={onMassDelete} /> : null}
          <View style={selected.length > 0 ? null : { width: '100%' }}>
            <Button label="+ Add New User" onPress={() => navigate('S3')} />
          </View>
        </View>
      }
    >
      <Text style={s.title}>My Users</Text>
      <SearchFilters
        query=""
        onQuery={() => null}
        onDate={() => null}
        onRole={() => null}
        onSearch={() => null}
        roleOptions={['Owner', 'Coach', 'Athlete', 'Staff', 'Admin', 'Regular user']}
      />
      {selected.length > 0 ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <SelectAllButton allSelected={allSelected} onPress={onSelectAll} />
          <Button label="Cancel" variant="secondary" onPress={onCancelSelection} />
        </View>
      ) : null}
      <SelectionGrid
        users={users}
        selected={selected}
        selectionMode
        height={380}
        nestedScrollEnabled
        onToggle={(id) => { if (showO2) onDismissO2(); onToggle(id) }}
        onLongPress={onLongPress}
        dragActive={dragActive}
      />
      <Modal visible={showO2} transparent animationType="fade" onRequestClose={onDismissO2}>
        <Pressable style={s.modalOverlay} onPress={onDismissO2}>
          <View style={[s.modalCard, { alignSelf: 'center' }]} accessibilityLabel="O2 tip">
            <Text style={s.subtitle}>Press and hold to select users · drag to mark more.</Text>
            <Button label="Got it" onPress={onDismissO2} />
          </View>
        </Pressable>
      </Modal>
    </ScreenTemplate>
  )
}
