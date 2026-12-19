// S4 · Create club — club name, description and logo.
import Button from '../../components/atoms/Button'
import LabeledField from '../../components/molecules/LabeledField'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { validateClubName } from '../../lib/validation'

export default function S4CreateClub({ navigate, club, setClub }) {
  const error = validateClubName(club.name)
  return (
    <ScreenTemplate id="S4 · Create club" title="Create club" brand="SportClub" compactBrand footer={<Button label="Create club" onPress={() => navigate(error ? 'E4' : 'S5')} />}>
      <LabeledField label="Enter club name:" value={club.name} error={error} onChange={(v) => setClub({ ...club, name: v })} />
      <LabeledField label="Enter description:" value={club.description} onChange={(v) => setClub({ ...club, description: v })} />
      <Button label="[pick logo]" variant="secondary" onPress={() => setClub({ ...club, logo: 'club-logo.png' })} />
      <Button label="Go back" variant="link" onPress={() => navigate('S3')} />
    </ScreenTemplate>
  )
}
