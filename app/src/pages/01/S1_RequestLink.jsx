// S1 · Request link — email and terms to receive the one-time link.
import { useState } from 'react'
import Button from '../../components/atoms/Button'
import CheckboxRow from '../../components/molecules/CheckboxRow'
import LabeledField from '../../components/molecules/LabeledField'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { hasErrors, validateLinkRequest } from '../../lib/validation'

export default function S1RequestLink({ navigate, linkForm, setLinkForm }) {
  const [submitted, setSubmitted] = useState(false)
  const errors = validateLinkRequest(linkForm)
  return (
    <ScreenTemplate id="S1 · Request link" title="Request link" brand="SportClub" tagline="Your reliable club managing app" name="SportClub" footer={<Button label="Send link" onPress={() => { setSubmitted(true); navigate(hasErrors(errors) ? 'E1' : 'S2') }} />}>
      <LabeledField label="Enter email:" value={linkForm.email} error={submitted ? errors.email : null} onChange={(v) => setLinkForm({ ...linkForm, email: v })} />
      <CheckboxRow label="accept Terms" checked={linkForm.terms} error={submitted ? errors.terms : null} onPress={() => setLinkForm({ ...linkForm, terms: !linkForm.terms })} />
    </ScreenTemplate>
  )
}
