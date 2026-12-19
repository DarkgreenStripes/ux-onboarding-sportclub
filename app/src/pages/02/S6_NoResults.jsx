// S6 · No results — same filters as S2, the searched term and recovery actions.
import { useState } from 'react'
import { Text } from 'react-native'
import Button from '../../components/atoms/Button'
import BottomTabs from '../../components/organisms/BottomTabs'
import SearchFilters from '../../components/molecules/SearchFilters'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import { s } from '../../theme'

const TABS = ['Dashboard', 'Notifications', 'Profile', 'MyUsers']

export default function S6NoResults({ navigate, query, setQuery }) {
  const [term, setTerm] = useState(query || 'zzz')
  const clear = () => { setTerm(''); setQuery(''); navigate('S2') }
  return (
    <ScreenTemplate
      id="S6 · No results"
      title="No results"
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
      <SearchFilters
        query={term}
        onQuery={setTerm}
        onDate={() => null}
        onRole={() => null}
        onSearch={() => null}
        onDeleteFilters={clear}
        roleOptions={['Owner', 'Coach', 'Athlete', 'Staff', 'Admin', 'Regular user']}
      />
      <Text style={s.subtitle}>{`0 resultados para «${term || 'zzz'}»`}</Text>
    </ScreenTemplate>
  )
}
