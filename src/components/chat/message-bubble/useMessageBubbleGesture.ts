import {Gesture} from 'react-native-gesture-handler';
import {Easing, runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming} from 'react-native-reanimated';

import {SWIPE_REPLY_THRESHOLD} from '../../../constants/chat';

type UseMessageBubbleGestureParams = {
  messageId: string;
  isSystem: boolean;
  isReactionOpen: boolean;
  onTriggerReply: (id: string) => void;
  onOpenReactionBar: (id: string | null) => void;
};

export function useMessageBubbleGesture({
  messageId,
  isSystem,
  isReactionOpen,
  onTriggerReply,
  onOpenReactionBar,
}: UseMessageBubbleGestureParams) {
  const translateX = useSharedValue(0);
  const reactionScale = useSharedValue(0.8);

  const swipeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}],
  }));

  const replyIconStyle = useAnimatedStyle(() => ({
    opacity: withTiming(translateX.value > 10 ? 1 : 0, {duration: 120}),
    transform: [{scale: withTiming(translateX.value > 10 ? 1 : 0.8, {duration: 120})}],
  }));

  const reactionBarStyle = useAnimatedStyle(() => ({
    transform: [{scale: reactionScale.value}],
    opacity: withTiming(isReactionOpen ? 1 : 0, {duration: 160, easing: Easing.out(Easing.cubic)}),
  }));

  const panGesture = Gesture.Pan()
    .enabled(!isSystem)
    .activeOffsetX([8, 9999])
    .failOffsetY([-14, 14])
    .onUpdate(event => {
      translateX.value = Math.max(0, Math.min(event.translationX, 92));
    })
    .onEnd(() => {
      if (translateX.value > SWIPE_REPLY_THRESHOLD) {
        runOnJS(onTriggerReply)(messageId);
      }
      translateX.value = withSpring(0, {
        damping: 16,
        stiffness: 220,
        mass: 0.7,
      });
    });

  const longPressGesture = Gesture.LongPress()
    .minDuration(240)
    .onStart(() => {
      reactionScale.value = withSpring(1, {damping: 14, stiffness: 220});
      runOnJS(onOpenReactionBar)(isReactionOpen ? null : messageId);
    });

  const composedGesture = Gesture.Simultaneous(panGesture, longPressGesture);

  return {
    swipeAnimatedStyle,
    replyIconStyle,
    reactionBarStyle,
    composedGesture,
  };
}
