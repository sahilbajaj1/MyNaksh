import {StyleSheet} from 'react-native';

export const messageBubbleStyles = StyleSheet.create({
  /** Full-width row: incoming left, outgoing right — keeps reactions under the bubble. */
  messageColumn: {
    maxWidth: '86%',
    marginBottom: 2,
  },
  messageColumnUser: {
    alignSelf: 'flex-end',
  },
  messageColumnOther: {
    alignSelf: 'flex-start',
  },
  /** Space below bubble so the chip does not collide with the next row. */
  messageColumnWithReaction: {
    marginBottom: 14,
  },
  /** Hugs bubble width so reply icon + swipe stay aligned with the bubble edge. */
  bubbleWrap: {
    position: 'relative',
  },
  bubbleWrapUser: {
    alignSelf: 'flex-end',
  },
  bubbleWrapOther: {
    alignSelf: 'flex-start',
  },
  bubbleBase: {
    maxWidth: '100%',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  userBubble: {
    backgroundColor: '#4C1D95',
    borderBottomRightRadius: 6,
  },
  astrologerBubble: {
    backgroundColor: '#251A37',
    borderBottomLeftRadius: 6,
  },
  /** Anchor for absolutely positioned reaction chip. */
  bubbleOuter: {
    position: 'relative',
  },
  systemMessageWrap: {
    alignSelf: 'center',
    backgroundColor: '#2A2237',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  systemMessageText: {
    color: '#C7BCD7',
    fontSize: 12,
  },
  messageText: {
    color: '#F6F0FF',
    fontSize: 15,
    lineHeight: 21,
  },
  timestamp: {
    color: '#CFC4DF',
    alignSelf: 'flex-end',
    marginTop: 6,
    fontSize: 10,
  },
  replyIconWrap: {
    position: 'absolute',
    left: -24,
    top: '35%',
    zIndex: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#A84DFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  replyIcon: {
    color: '#fff',
    fontSize: 11,
  },
  replySnippet: {
    backgroundColor: '#130F1B',
    borderLeftWidth: 2,
    borderLeftColor: '#B678FF',
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  replySnippetLabel: {
    color: '#B4A7C7',
    fontSize: 11,
    marginBottom: 2,
  },
  replySnippetText: {
    color: '#DDD2EF',
    fontSize: 12,
  },
  reactionBar: {
    marginTop: 8,
    marginBottom: 2,
    backgroundColor: '#231833',
    borderRadius: 24,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    gap: 6,
    alignSelf: 'flex-start',
  },
  reactionBarUser: {
    alignSelf: 'flex-end',
  },
  reactionChip: {
    backgroundColor: '#2F2244',
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  reactionChipText: {
    fontSize: 16,
  },
  /** Sits on bottom edge of bubble (WhatsApp-style). */
  attachedReactionWrap: {
    position: 'absolute',
    bottom: -14,
    zIndex: 2,
    minWidth: 32,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: '#1E1530',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#3D2F55',
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachedReactionIncoming: {
    left: 2,
  },
  attachedReactionOutgoing: {
    right: 2,
  },
  attachedReaction: {
    fontSize: 18,
    lineHeight: 22,
  },
  feedbackSection: {
    marginTop: 8,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  feedbackActions: {
    flexDirection: 'row',
    gap: 8,
  },
  feedbackBtn: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#4A3A62',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  feedbackBtnActive: {
    borderColor: '#A84DFF',
    backgroundColor: '#2B1A41',
  },
  feedbackBtnText: {
    color: '#BDB1D0',
    fontSize: 12,
  },
  feedbackBtnTextActive: {
    color: '#E8D6FF',
    fontWeight: '700',
  },
  feedbackChipRow: {
    marginTop: 8,
    flexDirection: 'row',
    gap: 7,
  },
  feedbackReasonChip: {
    backgroundColor: '#2B2239',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  feedbackReasonChipActive: {
    borderColor: '#BD8CFF',
    backgroundColor: '#3A2752',
  },
  feedbackReasonText: {
    color: '#D4C6E7',
    fontSize: 12,
  },
  feedbackReasonTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
});
