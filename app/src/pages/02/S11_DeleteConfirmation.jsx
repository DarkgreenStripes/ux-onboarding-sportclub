// S11 · Delete confirmation — Cancel above Confirm; Confirm deletes and returns to S2.
import BottomTabs from '../../components/organisms/BottomTabs'
import ConfirmDialog from '../../components/organisms/ConfirmDialog'
import ScreenTemplate from '../../components/templates/ScreenTemplate'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S11DeleteConfirmation({ navigate, selectedCount, confirmMassDelete }) {
  return (
    <ScreenTemplate
      id="S11 · Delete confirmation"
      title="Delete confirmation"
      compactBrand
      note="delete"
      tabs={
        <BottomTabs items={TABS} active="MyUsers" onSelect={(tab) => {
          if (tab === 'MyUsers') navigate('S2')
          if (tab === 'Profile') navigate('S4')
          if (tab === 'Dashboard') navigate('S1')
        }} />
      }
    >
      <ConfirmDialog
        visible
        title="Delete selected users?"
        message={`${selectedCount} users will be removed.`}
        onConfirm={confirmMassDelete}
        onCancel={() => navigate('S9')}
      />
    </ScreenTemplate>
  )
}
