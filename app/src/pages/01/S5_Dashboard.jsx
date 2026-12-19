// S5 · Dashboard — three news cards, five dots and tabs only on this US1 screen.
import BottomTabs from '../../components/organisms/BottomTabs'
import NewsCarousel from '../../components/organisms/NewsCarousel'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { Text } from 'react-native'
import { s } from '../../theme'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S5Dashboard({ onOpenUsers }) {
  return (
    <ScreenTemplate
      id="S5 · Dashboard"
      title="Dashboard"
      brand="SportClub"
      compactBrand
      name="Club name"
      tabs={<BottomTabs items={TABS} active="Dashboard" onSelect={(tab) => (tab === 'MyUsers' ? onOpenUsers() : null)} />}
    >
      <NewsCarousel count={3} dots={5} activeDot={1} />
      <Text style={s.muted}>SportClub</Text>
    </ScreenTemplate>
  )
}
