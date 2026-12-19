// Template: full-width native mobile surface. Layout only.
import { ScrollView, View } from 'react-native'
import { s } from '../../theme'
import { logLayout } from '../../lib/layout-log'

export default function PhoneShell({ children, footer, tabs, scroll = true }) {
  const Body = scroll ? ScrollView : View
  return (
    <View style={s.frame} onLayout={(e) => logLayout('root', e)}>
      <Body style={[s.content, { flex: 1 }]} contentContainerStyle={scroll ? { flexGrow: 1 } : undefined}>
        {children}
      </Body>
      {footer ? <View style={s.footer}>{footer}</View> : null}
      {tabs ? tabs : null}
    </View>
  )
}
