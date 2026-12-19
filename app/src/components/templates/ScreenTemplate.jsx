// Template: brand header, ID/title, content, footer and tabs. No data or navigation.
import { Text, View } from 'react-native'
import BrandHeader from '../organisms/BrandHeader'
import PhoneShell from './PhoneShell'
import { s } from '../../theme'

export default function ScreenTemplate({
  id,
  title,
  brand = 'SportClub',
  name,
  tagline,
  compactBrand = false,
  note,
  children,
  footer,
  tabs,
}) {
  return (
    <PhoneShell footer={footer} tabs={tabs}>
      {!compactBrand ? <BrandHeader brand={brand} name={name} tagline={tagline} compact={compactBrand} /> : null}
      <View style={s.header}>
        <Text style={s.id}>{id}</Text>
        <Text style={s.title}>{title}</Text>
      </View>
      {note ? <Text style={s.muted}>{note}</Text> : null}
      {children}
    </PhoneShell>
  )
}
