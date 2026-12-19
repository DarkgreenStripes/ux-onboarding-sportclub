// Organism: Cancel above Confirm. Shared by S8 and S11. No deletion inside.
import { Modal, Text, View } from 'react-native'
import Button from '../atoms/Button'
import { s } from '../../theme'

export default function ConfirmDialog({ visible, title, message, onConfirm, onCancel }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={s.modalOverlay}>
        <View style={s.modalCard}>
          <Text style={[s.title, { textAlign: 'center' }]}>{title}</Text>
          <Text style={s.subtitle}>{message}</Text>
          <Button label="Cancel" variant="secondary" onPress={onCancel} />
          <Button label="Confirm" variant="destructive" onPress={onConfirm} />
        </View>
      </View>
    </Modal>
  )
}
