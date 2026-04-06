import React, {memo} from 'react';
import {Pressable, Text, View} from 'react-native';
import {GestureDetector} from 'react-native-gesture-handler';
import Animated, {FadeIn, FadeOut, LinearTransition} from 'react-native-reanimated';

import {FEEDBACK_CHIPS, REACTION_SET} from '../../../constants/chat';
import {ChatMessage, FeedbackReason, FeedbackType} from '../../../types/chat';
import {formatTime} from '../../../utils/chat';
import {messageBubbleStyles as styles} from './messageBubble.styles';
import {useMessageBubbleGesture} from './useMessageBubbleGesture';

export type MessageBubbleProps = {
  message: ChatMessage;
  replyPreview?: ChatMessage;
  onTriggerReply: (id: string) => void;
  onSelectReaction: (id: string, reaction: string) => void;
  isReactionOpen: boolean;
  onOpenReactionBar: (id: string | null) => void;
  onUpdateFeedback: (id: string, nextFeedback: FeedbackType, reason?: FeedbackReason) => void;
};

function arePropsEqual(prev: MessageBubbleProps, next: MessageBubbleProps): boolean {
  const a = prev.message;
  const b = next.message;
  if (a.id !== b.id) {
    return false;
  }
  if (
    a.text !== b.text ||
    a.timestamp !== b.timestamp ||
    a.reaction !== b.reaction ||
    a.feedbackType !== b.feedbackType ||
    a.feedbackReason !== b.feedbackReason ||
    a.replyTo !== b.replyTo
  ) {
    return false;
  }
  if (prev.isReactionOpen !== next.isReactionOpen) {
    return false;
  }
  const pr = prev.replyPreview;
  const nr = next.replyPreview;
  if ((pr?.id ?? '') !== (nr?.id ?? '') || (pr?.text ?? '') !== (nr?.text ?? '')) {
    return false;
  }
  return (
    prev.onTriggerReply === next.onTriggerReply &&
    prev.onSelectReaction === next.onSelectReaction &&
    prev.onOpenReactionBar === next.onOpenReactionBar &&
    prev.onUpdateFeedback === next.onUpdateFeedback
  );
}

function MessageBubbleBase({
  message,
  replyPreview,
  onTriggerReply,
  onSelectReaction,
  isReactionOpen,
  onOpenReactionBar,
  onUpdateFeedback,
}: MessageBubbleProps) {
  const isUser = message.sender === 'user';
  const isSystem = message.sender === 'system';
  const canShowFeedback = message.sender === 'ai_astrologer';

  const {swipeAnimatedStyle, replyIconStyle, reactionBarStyle, composedGesture} =
    useMessageBubbleGesture({
      messageId: message.id,
      isSystem,
      isReactionOpen,
      onTriggerReply,
      onOpenReactionBar,
    });

  const bubbleContainerStyle = isSystem
    ? styles.systemMessageWrap
    : [styles.bubbleBase, isUser ? styles.userBubble : styles.astrologerBubble];

  if (isSystem) {
    return (
      <GestureDetector gesture={composedGesture}>
        <Animated.View layout={LinearTransition.springify()}>
          <View style={bubbleContainerStyle}>
            <Text style={styles.systemMessageText}>{message.text}</Text>
          </View>
        </Animated.View>
      </GestureDetector>
    );
  }

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View layout={LinearTransition.springify()}>
        <View
          style={[
            styles.messageColumn,
            isUser ? styles.messageColumnUser : styles.messageColumnOther,
            !!message.reaction && styles.messageColumnWithReaction,
          ]}>
          <View style={[styles.bubbleWrap, isUser ? styles.bubbleWrapUser : styles.bubbleWrapOther]}>
            <Animated.View style={[styles.replyIconWrap, replyIconStyle]} accessible={false}>
              <Text style={styles.replyIcon}>↩</Text>
            </Animated.View>
            <Animated.View style={swipeAnimatedStyle}>
              <View style={styles.bubbleOuter}>
                <View style={bubbleContainerStyle}>
                  {!!replyPreview && (
                    <View style={styles.replySnippet}>
                      <Text style={styles.replySnippetLabel}>Replying to</Text>
                      <Text style={styles.replySnippetText} numberOfLines={2}>
                        {replyPreview.text}
                      </Text>
                    </View>
                  )}
                  <Text style={styles.messageText}>{message.text}</Text>
                  <Text style={styles.timestamp}>{formatTime(message.timestamp)}</Text>
                </View>
                {!!message.reaction && (
                  <Animated.View
                    entering={FadeIn.duration(140)}
                    style={[
                      styles.attachedReactionWrap,
                      isUser ? styles.attachedReactionOutgoing : styles.attachedReactionIncoming,
                    ]}>
                    <Text
                      style={styles.attachedReaction}
                      accessibilityLabel={`Reaction ${message.reaction}`}>
                      {message.reaction}
                    </Text>
                  </Animated.View>
                )}
              </View>
            </Animated.View>
          </View>

          {isReactionOpen && (
            <Animated.View
              entering={FadeIn.duration(130)}
              exiting={FadeOut.duration(110)}
              style={[styles.reactionBar, isUser && styles.reactionBarUser, reactionBarStyle]}
              accessibilityRole="toolbar"
              accessibilityLabel="Emoji reactions">
              {REACTION_SET.map(emoji => (
                <Pressable
                  key={emoji}
                  onPress={() => {
                    onSelectReaction(message.id, emoji);
                    onOpenReactionBar(null);
                  }}
                  style={styles.reactionChip}
                  accessibilityRole="button"
                  accessibilityLabel={`React with ${emoji}`}>
                  <Text style={styles.reactionChipText}>{emoji}</Text>
                </Pressable>
              ))}
            </Animated.View>
          )}
        </View>

        {canShowFeedback && (
          <Animated.View layout={LinearTransition.springify()} style={styles.feedbackSection}>
            <View style={styles.feedbackActions}>
              <Pressable
                onPress={() => onUpdateFeedback(message.id, 'liked')}
                style={[styles.feedbackBtn, message.feedbackType === 'liked' && styles.feedbackBtnActive]}
                accessibilityRole="button"
                accessibilityState={{selected: message.feedbackType === 'liked'}}
                accessibilityLabel="Like this AI response">
                <Text
                  style={[
                    styles.feedbackBtnText,
                    message.feedbackType === 'liked' && styles.feedbackBtnTextActive,
                  ]}>
                  Like
                </Text>
              </Pressable>
              <Pressable
                onPress={() => onUpdateFeedback(message.id, 'disliked')}
                style={[styles.feedbackBtn, message.feedbackType === 'disliked' && styles.feedbackBtnActive]}
                accessibilityRole="button"
                accessibilityState={{selected: message.feedbackType === 'disliked'}}
                accessibilityLabel="Dislike this AI response">
                <Text
                  style={[
                    styles.feedbackBtnText,
                    message.feedbackType === 'disliked' && styles.feedbackBtnTextActive,
                  ]}>
                  Dislike
                </Text>
              </Pressable>
            </View>

            {message.feedbackType === 'disliked' && (
              <Animated.View
                layout={LinearTransition.springify().damping(18)}
                entering={FadeIn.duration(160)}
                style={styles.feedbackChipRow}
                accessibilityRole="radiogroup"
                accessibilityLabel="Feedback reason">
                {FEEDBACK_CHIPS.map(chip => (
                  <Pressable
                    key={chip}
                    onPress={() => onUpdateFeedback(message.id, 'disliked', chip)}
                    style={[
                      styles.feedbackReasonChip,
                      message.feedbackReason === chip && styles.feedbackReasonChipActive,
                    ]}
                    accessibilityRole="radio"
                    accessibilityState={{checked: message.feedbackReason === chip}}
                    accessibilityLabel={chip ?? ''}>
                    <Text
                      style={[
                        styles.feedbackReasonText,
                        message.feedbackReason === chip && styles.feedbackReasonTextActive,
                      ]}>
                      {chip}
                    </Text>
                  </Pressable>
                ))}
              </Animated.View>
            )}
          </Animated.View>
        )}
      </Animated.View>
    </GestureDetector>
  );
}

export const MessageBubble = memo(MessageBubbleBase, arePropsEqual);
