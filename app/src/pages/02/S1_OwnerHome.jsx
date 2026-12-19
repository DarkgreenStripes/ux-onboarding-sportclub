// S1 · Owner home — big brand, pulsing mint circle and three literal actions.
import { Text, View } from 'react-native'
import Button from '../../components/atoms/Button'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import club from '../../data/club.json'
import { s } from '../../theme'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S1OwnerHome({ navigate, onManage }) {
  return (
    <ScreenTemplate
      id="S1 · Owner home"
      title="Owner home"
      name={club.name}
      tagline={club.tagline}
      compactBrand={false}
      footer={<Text style={s.muted}>LOGO · SportClub</Text>}
    >
      <View style={s.pulsingCircle} />
      <Text style={s.subtitle}>Hello {club.owner}. What do you feel like doing today?</Text>
      <Button label="I want to manage my users" onPress={onManage} />
      <Button label="I want to check my profile" variant="secondary" onPress={() => null} disabled />
      <Button label="Take me to dashboard" variant="link" onPress={() => null} disabled />
      <Text style={s.muted}>Tabs: {TABS.join(' / ')}</Text>
    </ScreenTemplate>
  )
}
