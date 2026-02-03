import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  exerciseName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    flex: 1,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  headerButton: {
    backgroundColor: '#1f1f1f',
    borderWidth: 1,
    borderColor: '#333',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonDisabled: {
    backgroundColor: '#141414',
    borderColor: '#222',
  },
  // Target Card
  targetCard: {
    backgroundColor: '#141414',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#222',
  },
  targetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  targetLabel: {
    color: '#888',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  targetValue: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  lastWorkoutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#222',
  },
  lastLabel: {
    color: '#666',
    fontSize: 13,
  },
  lastValue: {
    color: '#999',
    fontSize: 13,
    fontWeight: '600',
  },

  // Sets Overview
  setsOverview: {
    marginBottom: 16,
    position: 'relative',
    paddingBottom: 16,
  },
  sectionTitle: {
    color: '#888',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141414',
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#222',
  },
  hintText: {
    position: 'absolute',
    right: 0,
    top: 0,
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '600',
  },
  setRowActive: {
    backgroundColor: '#1a1a2e',
    borderColor: '#3b82f6',
    borderWidth: 2,
  },
  setRowCompleted: {
    backgroundColor: '#0f1f15',
    borderColor: '#22c55e',
    opacity: 0.8,
  },
  setNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  setNumberText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '700',
  },
  setNumberTextCompleted: {
    color: '#22c55e',
  },
  setDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  setValueCompleted: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginRight: 8,
  },
  setValueActive: {
    color: '#3b82f6',
    fontSize: 15,
    fontWeight: '600',
  },
  setValueEmpty: {
    color: '#555',
    fontSize: 14,
  },
  rpeBadge: {
    backgroundColor: '#333',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  rpeBadgeText: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '700',
  },
  checkmark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkPending: {
    backgroundColor: '#1f1f1f',
    borderWidth: 1,
    borderColor: '#333',
  },
  checkmarkText: {
    color: '#999',
    fontSize: 16,
    fontWeight: '900',
  },
  checkmarkTextDone: {
    color: '#000',
  },

  // Input Section
  inputSection: {
    backgroundColor: '#141414',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#222',
    marginTop: 4,
  },
  inputGroup: {
    marginBottom: 12,
  },
  suggestedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#101010',
    borderWidth: 1,
    borderColor: '#1f1f1f',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  suggestedInfo: {
    flex: 1,
  },
  suggestedLabel: {
    color: '#888',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  suggestedValue: {
    color: '#22c55e',
    fontSize: 13,
    fontWeight: '700',
  },
  suggestedAction: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#2a2f3a',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    marginLeft: 10,
  },
  suggestedActionText: {
    color: '#e5e7eb',
    fontSize: 12,
    fontWeight: '700',
  },
  inputLabel: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  adjustBtn: {
    flex: 1,
    backgroundColor: '#222',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adjustBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  valueDisplay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
  },
  valueText: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    minWidth: 60,
  },

  // RPE Grid
  rpeGrid: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'space-between',
    gap: 6,
  },
  rpeBtn: {
    flex: 1,
    aspectRatio: 1.1,
    backgroundColor: '#1f1f1f',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#2a2a2a',
  },
  rpeBtnActive: {
    backgroundColor: '#fbbf24',
    borderColor: '#fbbf24',
  },
  rpeBtnText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '700',
  },
  rpeBtnTextActive: {
    color: '#000',
  },

  // Completed Card
  completedCard: {
    backgroundColor: '#0f1f15',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#22c55e',
  },
  completedTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  completedSubtitle: {
    color: '#999',
    fontSize: 15,
    marginBottom: 20,
  },
  nextExerciseBtn: {
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  nextExerciseBtnText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '800',
  },

  // Modal
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#141414',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#222',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  modalBody: {
    color: '#999',
    fontSize: 13,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    backgroundColor: '#1f1f1f',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalButtonDanger: {
    backgroundColor: '#2a1515',
    borderColor: '#3a1a1a',
  },
  modalButtonText: {
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: '700',
  },
  modalButtonTextDanger: {
    color: '#fca5a5',
    fontSize: 13,
    fontWeight: '800',
  },
});
