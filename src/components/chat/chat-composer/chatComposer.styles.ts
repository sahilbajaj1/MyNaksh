import {StyleSheet} from 'react-native';

export const chatComposerStyles = StyleSheet.create({
  inputWrap: {
    borderTopWidth: 1,
    borderTopColor: '#241A36',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: '#171022',
  },
  replyComposer: {
    backgroundColor: '#221833',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  replyComposerMain: {
    flex: 1,
  },
  replyComposerLabel: {
    color: '#B9ADCA',
    fontSize: 11,
  },
  replyComposerText: {
    color: '#E9DEFA',
    marginTop: 2,
    fontSize: 13,
  },
  cancelReply: {
    color: '#D99BFF',
    fontWeight: '700',
    fontSize: 12,
  },
  composerRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#261D37',
    borderRadius: 18,
    color: '#F4EDFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  sendBtn: {
    backgroundColor: '#A74BFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
    opacity: 1,
  },
  sendBtnDisabled: {
    opacity: 0.65,
  },
  sendBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
});
