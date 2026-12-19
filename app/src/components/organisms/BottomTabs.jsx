// Organism: four-tab bar with MyUsers active. Props only.
import { Pressable, Text, View } from 'react-native'
import Icon from '../atoms/Icon'
import { s, colors } from '../../theme'

const ICONS = { Dashboard: 'dashboard', Notifications: 'bell', Profile: 'user', MyUsers: 'team' }

export default function BottomTabs({ items, active, onSelect }) {
  return (
    <View style={s.tabs}>
      {items.map((item) => {
        const enabled = item === 'MyUsers'
        return (
          <Pressable
            key={item}
            onPress={enabled ? () => {
              if (item === 'MyUsers') onSelect(item)
            } : undefined}
            disabled={!enabled}
            accessibilityRole="tab"
            accessibilityState={{ selected: active === item, disabled: !enabled }}
            style={{
              alignItems: 'center',
              minWidth: 68,
              borderRadius: 12,
              backgroundColor: enabled && active === item ? colors.accentSoft : 'transparent',
              paddingHorizontal: 8,
              paddingVertical: 5,
              opacity: enabled ? 1 : 0.45,
            }}
          >
            <Icon name={ICONS[item] ?? 'check'} size={16} color={enabled && active === item ? colors.primary : colors.neutralVariant} />
            <Text style={[s.tabText, enabled && active === item ? null : s.tabInactive]}>{item}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}
