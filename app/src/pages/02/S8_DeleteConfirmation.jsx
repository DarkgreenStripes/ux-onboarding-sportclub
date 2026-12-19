// S8 · Delete confirmation — shared ConfirmDialog, Cancel above Confirm.
import BottomTabs from '../../components/organisms/BottomTabs'
import ConfirmDialog from '../../components/organisms/ConfirmDialog'
import ScreenTemplate from '../../components/templates/ScreenTemplate'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S8DeleteConfirmation({ navigate, users, pendingDelete, confirmDelete }) {
  const user = users.find((item) => item.id === pendingDelete?.id)
  return (
    <ScreenTemplate
      id="S8 · Delete confirmation"
      title="Delete confirmation"
      compactBrand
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
        title="Delete this user?"
        message={user ? `Delete ${user.name} ${user.lastName}?` : 'Delete this user?'}
        onConfirm={confirmDelete}
        onCancel={() => navigate('S4')}
      />
    </ScreenTemplate>
  )
}
