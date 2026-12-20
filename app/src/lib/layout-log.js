// Runtime layout instrumentation for emulator verification. Presentational components only log.
let currentScreen = 'unknown'

export function setLayoutScreen(screen) {
  currentScreen = screen
}

export function logLayout(part, event) {
  if (!__DEV__) return
  const { x, y, width, height } = event.nativeEvent.layout
  console.log(
    '[LAYOUT] ' +
      JSON.stringify({
        screen: currentScreen,
        part,
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        width: Math.round(width * 10) / 10,
        height: Math.round(height * 10) / 10,
      }),
  )
}
