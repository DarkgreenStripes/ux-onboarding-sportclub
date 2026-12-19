// E1 · Validation errors — only error screen in US2; values are preserved.
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import UserForm from '../../components/organisms/UserForm'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import roles from '../../data/roles.json'
import { validateUser, hasErrors } from '../../lib/validation'
import { View } from 'react-native'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function E1ValidationErrors({ navigate, users, form, setForm, editingId, saveUser }) {
  const errors = validateUser(form, users, editingId)
  return (
    <ScreenTemplate
      id="E1 · Validation errors"
      title="Validation errors"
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
            <Button label="Cancel" variant="secondary" onPress={() => navigate(editingId ? 'S4' : 'S3')} />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              label={editingId ? 'Save changes' : 'Create'}
              onPress={() => (!hasErrors(errors) ? saveUser(form) : null)}
            />
          </View>
        </View>
      }
    >
      <UserForm values={form} errors={errors} roleOptions={roles.filter((r) => r !== 'Owner' && r !== 'Regular user')} onChange={(k, v) => setForm({ ...form, [k]: v })} />
    </ScreenTemplate>
  )
}
