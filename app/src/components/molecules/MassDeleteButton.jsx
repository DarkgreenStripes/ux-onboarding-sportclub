// Molecule: red Mass delete action. The page decides what to delete.
import Button from '../atoms/Button'

export default function MassDeleteButton({ onPress }) {
  return <Button label="Delete" variant="destructive" onPress={onPress} />
}
