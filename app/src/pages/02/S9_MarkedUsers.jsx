// S9 · Marked users — 3-column grid with circular checks, Select all and red Delete. O2 tip here.
import { Modal, Pressable, Text, View } from 'react-native'
import ActionRow from '../../components/molecules/ActionRow'
import BottomTabs from '../../components/organisms/BottomTabs'
import SearchFilters from '../../components/molecules/SearchFilters'
import SelectAllButton from '../../components/molecules/SelectAllButton'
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
      tabs={
        <BottomTabs items={TABS} active="MyUsers" onSelect={(tab) => {
          if (tab === 'MyUsers') navigate('S2')
          if (tab === 'Profile') navigate('S4')
          if (tab === 'Dashboard') navigate('S1')
        }} />
      }
      footer={
        <ActionRow actions={[
          ...(selected.length > 0 ? [{ label: 'Delete', variant: 'destructive', onPress: onMassDelete }] : []),
          { label: '+ Add New User', onPress: () => navigate('S3') },
        ]} />
      }
    >
      <SearchFilters
        query=""
        onQuery={() => null}
        onDate={() => null}
        onRole={() => null}
        onSearch={() => null}
      />
      {selected.length > 0 ? (
        <ActionRow actions={[
          { node: <SelectAllButton allSelected={allSelected} onPress={onSelectAll} /> },
          { label: 'Cancel', variant: 'secondary', onPress: onCancelSelection },
        ]} />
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
            <ActionRow actions={[{ label: 'Got it', onPress: onDismissO2 }]} />
          </View>
        </Pressable>
      </Modal>
    </ScreenTemplate>
  )
}
