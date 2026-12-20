// Organism: add/edit form with literal field titles. Errors come from the page.
import { View } from 'react-native'
import LabeledField from '../molecules/LabeledField'
import SelectField from '../molecules/SelectField'
import DateField from '../molecules/DateField'
import roles from '../../data/roles.json'

export default function UserForm({ values, errors, onChange, showJoinDate = true }) {
  return (
    <View style={{ gap: 12 }}>
      <LabeledField
        label="Enter first name:"
        value={values.name}
        error={errors.name}
        placeholder="e.g. Alex"
        autoCapitalize="words"
        onChange={(v) => onChange('name', v)}
      />
      <LabeledField
        label="Enter last name:"
        value={values.lastName}
        error={errors.lastName}
        placeholder="e.g. Morgan"
        autoCapitalize="words"
        onChange={(v) => onChange('lastName', v)}
      />
      <LabeledField
        label="Enter email:"
        value={values.email}
        error={errors.email}
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        onChange={(v) => onChange('email', v)}
      />
      {showJoinDate ? (
        <DateField
          label="Enter join date:"
          value={values.joinDate}
          error={errors.joinDate}
          placeholder="DD/MM/YYYY"
          onChange={(v) => onChange('joinDate', v)}
        />
      ) : null}
      <SelectField
        label="Select role:"
        value={values.role}
        error={errors.role}
        options={roles}
        placeholder="e.g. Coach or Athlete"
        onChange={(v) => onChange('role', v)}
      />
    </View>
  )
}
