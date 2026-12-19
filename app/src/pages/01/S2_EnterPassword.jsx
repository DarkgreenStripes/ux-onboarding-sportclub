// S2 · Enter password — one-time link context and validated password.
import { Text } from 'react-native'
import Button from '../../components/atoms/Button'
import LabeledField from '../../components/molecules/LabeledField'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { validatePassword } from '../../lib/validation'
import { s } from '../../theme'

export default function S2EnterPassword({ navigate, password, setPassword }) {
  const error = validatePassword(password)
  return (
    <ScreenTemplate id="S2 · Enter password" title="Enter password" name="SportClub" footer={<Button label="Continue" onPress={() => navigate(error ? 'E2' : 'S3')} />}>
      <Text style={s.muted}>One-time link sent to your email.</Text>
      <LabeledField label="Enter password:" value={password} error={error} secure onChange={setPassword} />
    </ScreenTemplate>
  )
}
