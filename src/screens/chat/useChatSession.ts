import {useCallback, useMemo, useState} from 'react';
import {Alert, LayoutAnimation} from 'react-native';

import {MOCK_MESSAGES} from '../../data/mockMessages';
import {ChatMessage, FeedbackReason, FeedbackType} from '../../types/chat';
import {buildMessageLookup} from '../../utils/chat';

export function useChatSession() {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  const [input, setInput] = useState('');
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [reactionBarForId, setReactionBarForId] = useState<string | null>(null);
  const [showEndRating, setShowEndRating] = useState(false);
  const [sessionRating, setSessionRating] = useState(0);

  const messageLookup = useMemo(() => buildMessageLookup(messages), [messages]);

  const replyingTo = useMemo(
    () => (replyToId ? messageLookup.get(replyToId) : undefined),
    [messageLookup, replyToId],
  );

  const onTriggerReply = useCallback((id: string) => {
    setReplyToId(id);
  }, []);

  const onCancelReply = useCallback(() => {
    setReplyToId(null);
  }, []);

  const onOpenReactionBar = useCallback((id: string | null) => {
    setReactionBarForId(id);
  }, []);

  const onSelectReaction = useCallback((id: string, reaction: string) => {
    setMessages(prev =>
      prev.map(message =>
        message.id === id
          ? {
              ...message,
              reaction,
            }
          : message,
      ),
    );
  }, []);

  const onUpdateFeedback = useCallback(
    (id: string, nextFeedback: FeedbackType, reason?: FeedbackReason) => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setMessages(prev =>
        prev.map(message => {
          if (message.id !== id) {
            return message;
          }

          return {
            ...message,
            hasFeedback: true,
            feedbackType: nextFeedback,
            feedbackReason:
              nextFeedback === 'disliked' ? reason ?? message.feedbackReason ?? null : null,
          };
        }),
      );
    },
    [],
  );

  const onSend = useCallback(() => {
    if (!input.trim()) {
      return;
    }

    const nextMessage: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: input.trim(),
      timestamp: Date.now(),
      type: 'text',
      replyTo: replyToId ?? undefined,
    };

    setMessages(prev => [...prev, nextMessage]);
    setInput('');
    setReplyToId(null);
  }, [input, replyToId]);

  const onEndChat = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowEndRating(true);
  }, []);

  const onSubmitRating = useCallback(() => {
    Alert.alert('Rating Captured', `Your ${sessionRating || 0}-star feedback has been saved locally.`);
    setShowEndRating(false);
  }, [sessionRating]);

  return {
    messages,
    messageLookup,
    input,
    replyToId,
    reactionBarForId,
    showEndRating,
    sessionRating,
    replyingTo,
    setInput,
    setSessionRating,
    onTriggerReply,
    onCancelReply,
    onOpenReactionBar,
    onSelectReaction,
    onUpdateFeedback,
    onSend,
    onEndChat,
    onSubmitRating,
  };
}
