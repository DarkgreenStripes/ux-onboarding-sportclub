// O1 tooltip and steps for react-native-spotlight-tour. Presentational only.
import { Pressable, Text, View } from 'react-native'
import { s } from '../theme'

export const O1_STEPS = [
  { text: '1 of 3 · Add your first user here. They get an email to log in.', last: false },
  { text: '2 of 3 · Press and hold a tile to select several users.', last: false },
  { text: '3 of 3 · Use filters when the club grows.', last: true },
]

export function O1Tooltip({ current, next, stop }) {
  const step = O1_STEPS[current] ?? O1_STEPS[0]
  return (
    <View style={s.tooltip}>
      <Text style={{ color: s.tooltipTextColor, fontSize: 16, lineHeight: 23, fontWeight: '700' }}>{step.text}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
        <Pressable onPress={stop} accessibilityRole="button" accessibilityLabel="Skip tour">
          <Text style={{ color: s.tooltipTextColor, fontSize: 15, fontWeight: '700' }}>Skip tour</Text>
        </Pressable>
        <Pressable
          onPress={step.last ? stop : next}
          accessibilityRole="button"
          accessibilityLabel={step.last ? 'Done' : 'Next'}
        >
          <Text style={{ color: s.tooltipTextColor, fontSize: 15, fontWeight: '700' }}>{step.last ? 'Done' : 'Next'}</Text>
        </Pressable>
      </View>
    </View>
  )
}

export function buildO1Steps() {
  return O1_STEPS.map((step, index) => ({
    render: ({ current, next, stop }) => <O1Tooltip current={index} next={next} stop={stop} />,
    onBackdropPress: 'stop',
  }))
}
