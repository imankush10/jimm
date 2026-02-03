import { Modal, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { styles } from './ExercisesListScreen.styles';

type EndWorkoutModalProps = {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function EndWorkoutModal({
  visible,
  onClose,
  onConfirm,
}: EndWorkoutModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalBackdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>End workout?</Text>
              <Text style={styles.modalBody}>
                You still have incomplete exercises. End anyway?
              </Text>
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.modalButton} onPress={onClose}>
                  <Text style={styles.modalButtonText}>Keep Going</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.modalButton, styles.modalButtonDanger]} onPress={onConfirm}>
                  <Text style={styles.modalButtonTextDanger}>End Workout</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
