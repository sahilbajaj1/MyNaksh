import {StyleSheet} from 'react-native';

export const ratingOverlayStyles = StyleSheet.create({
  overlayRoot: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  ratingCard: {
    width: '100%',
    borderRadius: 18,
    backgroundColor: '#21162F',
    borderWidth: 1,
    borderColor: '#3E2A58',
    padding: 18,
  },
  ratingTitle: {
    color: '#F7F2FF',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  ratingSubtitle: {
    color: '#C9BEDA',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
  starsRow: {
    marginTop: 20,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  starTap: {
    padding: 4,
  },
  starText: {
    fontSize: 40,
    color: '#72638A',
  },
  starSelected: {
    color: '#FFC95A',
  },
  submitRatingBtn: {
    backgroundColor: '#A84DFF',
    borderRadius: 14,
    paddingVertical: 12,
  },
  submitRatingBtnDisabled: {
    opacity: 0.45,
  },
  submitRatingText: {
    textAlign: 'center',
    color: '#FFF',
    fontWeight: '700',
  },
});
