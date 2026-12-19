// Organism: add/edit form with literal field titles. Errors come from the page.
import { View } from 'react-native'
import LabeledField from '../molecules/LabeledField'

export default function UserForm({ values, errors, roleOptions, onChange, showJoinDate = true }) {
  return (
    <View style={{ gap: 12 }}>
      <LabeledField label="Enter first name:" value={values.name} error={errors.name} placeholder="e.g. Alex" onChange={(v) => onChange('name', v)} />
      <LabeledField label="Enter last name:" value={values.lastName} error={errors.lastName} placeholder="e.g. Morgan" onChange={(v) => onChange('lastName', v)} />
      <LabeledField label="Enter email:" value={values.email} error={errors.email} placeholder="name@example.com" onChange={(v) => onChange('email', v)} />
      {showJoinDate ? (
        <LabeledField label="Enter join date:" value={values.joinDate} error={errors.joinDate} placeholder="DD/MM/YYYY" onChange={(v) => onChange('joinDate', v)} />
      ) : null}
      <LabeledField label="Select role:" value={values.role} error={errors.role} placeholder="e.g. Coach or Athlete" onChange={(v) => onChange('role', v)} />
    </View>
  )
}
