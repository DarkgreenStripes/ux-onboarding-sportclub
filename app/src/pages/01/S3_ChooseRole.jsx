// S3 · Choose role — five roles; Owner is preselected.
import Button from '../../components/atoms/Button'
import RoleOption from '../../components/molecules/RoleOption'
import ScreenTemplate from '../../components/templates/ScreenTemplate'
import roles from '../../data/roles.json'

export default function S3ChooseRole({ navigate, club, setClub }) {
  return (
    <ScreenTemplate id="S3 · Choose role" title="Choose role" brand="SportClub" compactBrand footer={<Button label="Continue" onPress={() => navigate('S4')} />}>
      {roles.map((role) => (
        <RoleOption key={role} role={role} selected={club.role === role} onPress={(r) => setClub({ ...club, role: r })} />
      ))}
    </ScreenTemplate>
  )
}
