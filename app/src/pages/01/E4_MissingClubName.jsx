// E4 · Missing club name — required-field error.
import Button from '../../components/atoms/Button'
import LabeledField from '../../components/molecules/LabeledField'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { validateClubName } from '../../lib/validation'

export default function E4MissingClubName({ navigate, club, setClub }) {
  const error = validateClubName(club.name)
  return (
    <ScreenTemplate id="E4 · Missing club name" title="Missing club name" brand="SportClub" compactBrand footer={<Button label="Create club" onPress={() => (!error ? navigate('S5') : null)} />}>
      <LabeledField label="Enter club name:" value={club.name} error={error} onChange={(v) => setClub({ ...club, name: v })} />
      <LabeledField label="Enter description:" value={club.description} onChange={(v) => setClub({ ...club, description: v })} />
    </ScreenTemplate>
  )
}
