// Organism: 3-column scrollable grid. Tap or long-press marks tiles; props only.
import { useRef } from 'react'
import { ScrollView, Text, View } from 'react-native'
import SelectableTile from '../molecules/SelectableTile'
import { s } from '../../theme'
import { logLayout } from '../../lib/layout-log'

export default function SelectionGrid({
  users,
  selected,
  selectionMode,
  onToggle,
  onLongPress,
  dragActive,
  height = 420,
  nestedScrollEnabled = false,
}) {
  const tileRefs = useRef([])

  const handleDragMove = (event) => {
    if (!dragActive) return
    const { pageX, pageY } = event.nativeEvent
    users.forEach((user, index) => {
      const host = tileRefs.current[index]
      if (!host?.measureInWindow) return
      host.measureInWindow((x, y, width, height) => {
        if (pageX >= x && pageX <= x + width && pageY >= y && pageY <= y + height) {
          onLongPress?.(user.id)
        }
      })
    })
  }

  return (
    <ScrollView
      style={{ height, maxHeight: height }}
      nestedScrollEnabled={nestedScrollEnabled}
      onLayout={(e) => logLayout('grid-scroll', e)}
      onTouchMove={handleDragMove}
      showsVerticalScrollIndicator
    >
      <View style={s.grid} onLayout={(e) => logLayout('grid-host', e)}>
        {users.map((user, index) => {
          const tile = (
            <SelectableTile
              user={user}
              selected={selected.includes(user.id)}
              selectionMode={selectionMode}
              onPress={() => onToggle(user.id)}
              onLongPress={() => onLongPress(user.id)}
              onDragEnter={() => (dragActive ? onLongPress(user.id) : null)}
            />
          )
          const host = (
            <View
              ref={(ref) => { tileRefs.current[index] = ref }}
              style={{ width: '31%', minWidth: 0, flexShrink: 0 }}
              key={user.id}
              onLayout={index === 0 ? (e) => logLayout('first-tile-host', e) : undefined}
            >
              {tile}
            </View>
          )
          return host
        })}
      </View>
      {users.length === 0 ? <Text style={s.muted}>0 users</Text> : null}
    </ScrollView>
  )
}
