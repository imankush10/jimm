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
  exerciseList: {
    flex: 1,
  },
  exerciseListContent: {
    paddingBottom: 120,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: '#888',
    fontSize: 13,
  },
  infoRow: {
    marginTop: 10,
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 10,
    padding: 12,
  },
  infoText: {
    color: '#9ca3af',
    fontSize: 12,
  },
  modeHint: {
    color: '#6b7280',
    fontSize: 12,
    marginBottom: 12,
  },

  daySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dayNavButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNavButtonDisabled: {
    opacity: 0.4,
  },
  dayCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayTitle: {
    color: '#e5e7eb',
    fontSize: 14,
    fontWeight: '800',
  },
  daySubtitle: {
    color: '#9ca3af',
    fontSize: 11,
    marginTop: 2,
  },

  bottomCta: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 16,
  },
  bottomCtaRow: {
    flexDirection: 'row',
    gap: 10,
  },
  bottomCtaButton: {
    flex: 1,
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  bottomCtaButtonDisabled: {
    backgroundColor: '#1f1f1f',
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  endWorkoutButton: {
    flex: 1,
    backgroundColor: '#2a1515',
    borderWidth: 1,
    borderColor: '#3a1a1a',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  bottomCtaText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  bottomCtaTextDisabled: {
    color: '#9ca3af',
  },
  endWorkoutText: {
    color: '#fca5a5',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  bottomCtaSpacer: {
    height: 90,
  },

  summaryCard: {
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  summaryTitle: {
    color: '#e5e7eb',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 6,
  },
  summaryText: {
    color: '#9ca3af',
    fontSize: 12,
  },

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

  restCard: {
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  restTitle: {
    color: '#e5e7eb',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  restBody: {
    color: '#9ca3af',
    fontSize: 12,
    textAlign: 'center',
  },

  startWorkoutButton: {
    alignSelf: 'center',
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 999,
    marginBottom: 16,
  },
  startWorkoutButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  workoutPill: {
    alignSelf: 'center',
    backgroundColor: '#0f1f15',
    borderColor: '#22c55e',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 14,
  },
  workoutPillText: {
    color: '#22c55e',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#888',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  sectionSubtitle: {
    color: '#6b7280',
    fontSize: 12,
  },

  card: {
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    paddingRight: 8,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  metaPill: {
    backgroundColor: '#1f1f1f',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  metaPillText: {
    color: '#9ca3af',
    fontSize: 11,
    fontWeight: '700',
  },
  targetText: {
    color: '#cbd5f5',
    fontSize: 12,
    fontWeight: '600',
  },

  startButton: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  startButtonText: {
    color: '#000',
    fontSize: 12,
    fontWeight: '800',
  },
  chevron: {
    marginLeft: 8,
  },
  workoutCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: '#141414',
  },
  workoutCheckDone: {
    borderColor: '#22c55e',
    backgroundColor: '#22c55e',
  },
  workoutCheckText: {
    color: '#9ca3af',
    fontSize: 14,
    fontWeight: '900',
  },
  workoutCheckTextDone: {
    color: '#000',
  },

  setList: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#1f1f1f',
    paddingTop: 10,
    gap: 6,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  setLabel: {
    color: '#6b7280',
    fontSize: 12,
    fontWeight: '700',
  },
  setValue: {
    color: '#e5e7eb',
    fontSize: 12,
    fontWeight: '700',
  },
});
