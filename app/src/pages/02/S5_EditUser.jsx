// S5 · Edit user — pre-filled form including join date.
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import UserForm from '../../components/organisms/UserForm'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import roles from '../../data/roles.json'
import { validateUser, hasErrors } from '../../lib/validation'
import { View } from 'react-native'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S5EditUser({ navigate, users, form, setForm, editingId, saveUser }) {
  const errors = validateUser(form, users, editingId)
  return (
    <ScreenTemplate
      id="S5 · Edit user"
      title="Edit user"
      compactBrand
      tabs={
        <BottomTabs items={TABS} active="MyUsers" onSelect={(tab) => {
          if (tab === 'MyUsers') navigate('S2')
          if (tab === 'Profile') navigate('S4')
          if (tab === 'Dashboard') navigate('S1')
        }} />
      }
      footer={
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Button label="Cancel" variant="secondary" onPress={() => navigate('S4')} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Save changes" onPress={() => (hasErrors(errors) ? navigate('E1') : saveUser(form))} />
          </View>
        </View>
      }
    >
      <UserForm values={form} errors={{}} roleOptions={roles.filter((r) => r !== 'Owner' && r !== 'Regular user')} showJoinDate onChange={(k, v) => setForm({ ...form, [k]: v })} />
    </ScreenTemplate>
  )
}
