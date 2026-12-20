// Molecule: filter controls for name, join date and role. Props only.
import { Text, View } from 'react-native'
import { s } from '../../theme'
import TextField from '../atoms/TextField'
import Button from '../atoms/Button'
import SelectField from './SelectField'
import DateField from './DateField'
import roles from '../../data/roles.json'
import { logLayout } from '../../lib/layout-log'

export default function SearchFilters({
  query,
  onQuery,
  onDate,
  onRole,
  onSearch,
  filterNote,
  selectedRole = '',
  selectedDate = '',
  onDeleteFilters,
}) {
  return (
    <View style={{ gap: 10 }}>
      <TextField value={query} onChange={onQuery} placeholder="Search by name/lastname" />
      <DateField
        label="Select date:"
        value={selectedDate}
        placeholder="Select Date"
        onChange={(value) => onDate?.(value)}
      />
      <View
        style={{ flexDirection: 'row', gap: 8, width: '100%', alignItems: 'flex-end' }}
        onLayout={(e) => logLayout('filter-row', e)}
      >
        <View style={{ flexBasis: 0, flexGrow: 1, flexShrink: 1, minWidth: 0 }}>
          <SelectField
            label="Select role:"
            value={selectedRole}
            options={roles}
            placeholder="Select Role"
            onChange={(value) => onRole?.(value)}
          />
        </View>
        <View style={{ flexBasis: 0, flexGrow: 1, flexShrink: 1, minWidth: 0 }}>
          <Button label="Search" onPress={onSearch} />
        </View>
      </View>
      {filterNote ? <Text style={s.muted}>{filterNote}</Text> : null}
      {query || selectedRole || selectedDate ? (
        <View style={{ width: '100%' }}>
          <Button
            label="Delete search filters"
            variant="secondary"
            onPress={() => {
              onRole?.('')
              onDate?.('')
              onDeleteFilters?.()
            }}
          />
        </View>
      ) : null}
    </View>
  )
}
