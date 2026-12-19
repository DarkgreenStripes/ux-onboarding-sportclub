// S7 · No users — O3 example-data banner appears here, never on S2.
import { useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { s, colors } from '../../theme'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S7NoUsers({ navigate, showO3, onLoadExamples, onStartEmpty, onOpenO3 }) {
  const [helpMenuOpen, setHelpMenuOpen] = useState(false)
  return (
    <ScreenTemplate
      id="S7 · No users"
      title="No users"
      compactBrand
      tabs={
        <BottomTabs items={TABS} active="MyUsers" onSelect={(tab) => {
          if (tab === 'MyUsers') navigate('S2')
          if (tab === 'Profile') navigate('S4')
          if (tab === 'Dashboard') navigate('S1')
        }} />
      }
      footer={<Button label="+ Add New User" onPress={() => navigate('S3')} />}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', zIndex: 20 }}>
        <Pressable
          onPress={() => setHelpMenuOpen((open) => !open)}
          accessibilityRole="button"
          accessibilityLabel="Open help options"
          style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.outline }}
        >
          <Text style={{ color: colors.primary, fontSize: 20, fontWeight: '800' }}>?</Text>
        </Pressable>
        <Modal visible={helpMenuOpen} transparent animationType="fade" onRequestClose={() => setHelpMenuOpen(false)}>
          <Pressable style={s.modalOverlay} onPress={() => setHelpMenuOpen(false)}>
            <View style={[s.modalCard, { alignSelf: 'flex-end', width: 280 }]}>
              <Pressable
                onPress={async () => {
                  setHelpMenuOpen(false)
                  await onOpenO3?.()
                }}
                style={{ minHeight: 48, justifyContent: 'center', paddingHorizontal: 10 }}
                accessibilityRole="button"
                accessibilityLabel="Show O3 example data help"
              >
                <Text style={s.subtitle}>Show O3 example data help</Text>
              </Pressable>
            </View>
          </Pressable>
        </Modal>
      </View>
      <Text style={[s.title, { textAlign: 'center' }]}>No users still. Add a new one!</Text>
      {showO3 ? (
        <View style={s.banner}>
          <Text style={s.subtitle}>Example data · Load 8 sample users to see how the grid works.</Text>
          <Button label="Load examples" onPress={onLoadExamples} />
          <Button label="Start empty" variant="secondary" onPress={onStartEmpty} />
        </View>
      ) : null}
    </ScreenTemplate>
  )
}
