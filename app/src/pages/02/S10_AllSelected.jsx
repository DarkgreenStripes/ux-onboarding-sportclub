// S10 · All selected — same grid with every visible tile marked and Select all active.
import ActionRow from '../../components/molecules/ActionRow'
import BottomTabs from '../../components/organisms/BottomTabs'
import SearchFilters from '../../components/molecules/SearchFilters'
import SelectAllButton from '../../components/molecules/SelectAllButton'
import SelectionGrid from '../../components/organisms/SelectionGrid'
import ScreenTemplate from '../../components/templates/ScreenTemplate'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S10AllSelected({ navigate, users, selected, onToggle, onLongPress, onSelectAll, onMassDelete, allSelected }) {
  return (
    <ScreenTemplate
      id="S10 · All selected"
      title="All selected"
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
          { label: 'Delete', variant: 'destructive', onPress: onMassDelete },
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
      <ActionRow actions={[{ node: <SelectAllButton allSelected={allSelected} onPress={onSelectAll} /> }]} />
      <SelectionGrid users={users} selected={selected} selectionMode onToggle={onToggle} onLongPress={onLongPress} />
    </ScreenTemplate>
  )
}
