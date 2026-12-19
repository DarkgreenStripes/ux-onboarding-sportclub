// S3 · Add user — validated form; invalid goes to E1, valid returns to S2.
import { View } from 'react-native'
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import UserForm from '../../components/organisms/UserForm'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import roles from '../../data/roles.json'
import { validateUser, hasErrors } from '../../lib/validation'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S3AddUser({ navigate, users, form, setForm, saveUser }) {
  const errors = validateUser(form, users)
  return (
    <ScreenTemplate
      id="S3 · Add user"
      title="Add user"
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
            <Button label="Cancel" variant="secondary" onPress={() => navigate('S2')} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Create" onPress={() => (hasErrors(errors) ? navigate('E1') : saveUser(form))} />
          </View>
        </View>
      }
    >
      <UserForm values={form} errors={{}} roleOptions={roles.filter((r) => r !== 'Owner' && r !== 'Regular user')} onChange={(k, v) => setForm({ ...form, [k]: v })} />
      <View />
    </ScreenTemplate>
  )
}
