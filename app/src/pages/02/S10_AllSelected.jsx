// S10 · All selected — same grid with every visible tile marked and Select all active.
import { Text, View } from 'react-native'
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import SearchFilters from '../../components/molecules/SearchFilters'
import SelectAllButton from '../../components/molecules/SelectAllButton'
import MassDeleteButton from '../../components/molecules/MassDeleteButton'
import SelectionGrid from '../../components/organisms/SelectionGrid'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { s } from '../../theme'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S10AllSelected({ navigate, users, selected, onToggle, onLongPress, onSelectAll, onMassDelete, allSelected }) {
  return (
    <ScreenTemplate
      id="S10 · All selected"
      title="All selected"
      compactBrand
      note="selected / delete / add"
      tabs={
        <BottomTabs items={TABS} active="MyUsers" onSelect={(tab) => {
          if (tab === 'MyUsers') navigate('S2')
          if (tab === 'Profile') navigate('S4')
          if (tab === 'Dashboard') navigate('S1')
        }} />
      }
      footer={
        <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'space-between' }}>
          <MassDeleteButton onPress={onMassDelete} />
          <Button label="+ Add New User" onPress={() => navigate('S3')} />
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
      <SelectAllButton allSelected={allSelected} onPress={onSelectAll} />
      <SelectionGrid users={users} selected={selected} selectionMode onToggle={onToggle} onLongPress={onLongPress} />
    </ScreenTemplate>
  )
}
