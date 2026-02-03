import { Modal, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { styles } from './ActiveSetScreen.styles';

type DiscardChangesModalProps = {
  visible: boolean;
  onClose: () => void;
  onDiscard: () => void;
};

export default function DiscardChangesModal({
  visible,
  onClose,
  onDiscard,
}: DiscardChangesModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalBackdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Discard changes?</Text>
              <Text style={styles.modalBody}>
                This will clear the current set inputs and progress.
              </Text>
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.modalButton} onPress={onClose}>
                  <Text style={styles.modalButtonText}>Keep Editing</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalButtonDanger]}
                  onPress={onDiscard}>
                  <Text style={styles.modalButtonTextDanger}>Discard</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
