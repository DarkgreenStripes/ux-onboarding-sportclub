// S4 · User profile — detail with Edit, Delete and Back.
import { Text, View } from 'react-native'
import ActionRow from '../../components/molecules/ActionRow'
import BottomTabs from '../../components/organisms/BottomTabs'
import UserRow from '../../components/molecules/UserRow'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { s } from '../../theme'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S4UserProfile({ navigate, users, selectedId, setPendingDelete, startEdit }) {
  const user = users.find((item) => item.id === selectedId) ?? users[0]
  return (
    <ScreenTemplate
      id="S4 · User profile"
      title="User profile"
      compactBrand
      tabs={
        <BottomTabs items={TABS} active="MyUsers" onSelect={(tab) => {
          if (tab === 'MyUsers') navigate('S2')
          if (tab === 'Profile') navigate('S4')
          if (tab === 'Dashboard') navigate('S1')
        }} />
      }
      footer={<ActionRow actions={[{ label: 'Back', variant: 'secondary', onPress: () => navigate('S2') }]} />}
    >
      {user ? (
        <>
          <UserRow user={user} compact />
          <View>
            <Text style={s.subtitle}>{`${user.name} ${user.lastName}`}</Text>
            <Text style={s.subtitle}>{user.email}</Text>
            <Text style={s.subtitle}>{`Role: ${user.role}`}</Text>
            <Text style={s.subtitle}>{`Join: ${user.joinDate}`}</Text>
          </View>
          <ActionRow actions={[
            { label: 'Edit', onPress: () => startEdit(user) },
            {
              label: 'Delete',
              variant: 'destructive',
              onPress: () => { setPendingDelete({ type: 'single', id: user.id }); navigate('S8') },
            },
          ]} />
        </>
      ) : (
        <Text style={s.muted}>No user selected</Text>
      )}
    </ScreenTemplate>
  )
}
