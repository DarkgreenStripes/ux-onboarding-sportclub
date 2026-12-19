// E2 · Password error — minimum length message.
import Button from '../../components/atoms/Button'
import LabeledField from '../../components/molecules/LabeledField'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { validatePassword } from '../../lib/validation'

export default function E2PasswordError({ navigate, password, setPassword }) {
  const error = validatePassword(password)
  return (
    <ScreenTemplate id="E2 · Password error" title="Password error" name="SportClub" footer={<Button label="Continue" onPress={() => (!error ? navigate('S3') : null)} />}>
      <LabeledField label="Enter password:" value={password} error={error} secure onChange={setPassword} />
    </ScreenTemplate>
  )
}
