// E1 · Invalid request — inline errors; values are preserved.
import Button from '../../components/atoms/Button'
import CheckboxRow from '../../components/molecules/CheckboxRow'
import LabeledField from '../../components/molecules/LabeledField'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { hasErrors, validateLinkRequest } from '../../lib/validation'

export default function E1InvalidRequest({ navigate, linkForm, setLinkForm }) {
  const errors = validateLinkRequest(linkForm)
  return (
    <ScreenTemplate id="E1 · Invalid request" title="Invalid request" name="SportClub" footer={<Button label="Send link" onPress={() => (!hasErrors(errors) ? navigate('S2') : null)} />}>
      <LabeledField label="Enter email:" value={linkForm.email} error={errors.email} onChange={(v) => setLinkForm({ ...linkForm, email: v })} />
      <CheckboxRow label="accept Terms" checked={linkForm.terms} error={errors.terms} onPress={() => setLinkForm({ ...linkForm, terms: !linkForm.terms })} />
    </ScreenTemplate>
  )
}
