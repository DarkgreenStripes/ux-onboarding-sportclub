// Molecule: actions aligned side by side with equal height. Presentational, props only.
// Each action is { label, variant, onPress } or { node } for an existing control.
import { View } from 'react-native'
import Button from '../atoms/Button'

export default function ActionRow({ actions }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, width: '100%' }}>
      {actions.map((action, index) => (
        <View
          key={action.label ?? index}
          style={{ flex: action.flex ?? 1, minWidth: 0, justifyContent: 'center' }}
        >
          {action.node ?? (
            <Button
              label={action.label}
              variant={action.variant ?? 'primary'}
              onPress={action.onPress}
              disabled={action.disabled}
            />
          )}
        </View>
      ))}
    </View>
  )
}
