import React from 'react';
import {Pressable, Text, TextInput, View} from 'react-native';
import Animated, {FadeIn, FadeOut, LinearTransition} from 'react-native-reanimated';

import {ChatMessage} from '../../../types/chat';
import {chatComposerStyles as styles} from './chatComposer.styles';
import {useChatComposer} from './useChatComposer';

type ChatComposerProps = {
  input: string;
  onChangeInput: (value: string) => void;
  onSend: () => void;
  replyingTo: ChatMessage | undefined;
  onCancelReply: () => void;
};

export function ChatComposer({
  input,
  onChangeInput,
  onSend,
  replyingTo,
  onCancelReply,
}: ChatComposerProps) {
  const {canSend, onPressSend} = useChatComposer({input, onSend});

  return (
    <Animated.View layout={LinearTransition.springify()} style={styles.inputWrap}>
      {!!replyingTo && (
        <Animated.View
          entering={FadeIn.duration(150)}
          exiting={FadeOut.duration(120)}
          style={styles.replyComposer}
          accessibilityLabel={`Replying to ${replyingTo.text}`}>
          <View style={styles.replyComposerMain}>
            <Text style={styles.replyComposerLabel}>Replying to...</Text>
            <Text style={styles.replyComposerText} numberOfLines={1}>
              {replyingTo.text}
            </Text>
          </View>
          <Pressable
            onPress={onCancelReply}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Cancel reply">
            <Text style={styles.cancelReply}>Cancel</Text>
          </Pressable>
        </Animated.View>
      )}

      <View style={styles.composerRow}>
        <TextInput
          value={input}
          onChangeText={onChangeInput}
          placeholder="Type your message..."
          placeholderTextColor="#8F869B"
          style={styles.input}
          multiline
          maxLength={4000}
          returnKeyType="default"
          blurOnSubmit={false}
          accessibilityLabel="Message input"
          accessibilityHint="Type your message to the astrologer"
        />
        <Pressable
          onPress={onPressSend}
          disabled={!canSend}
          style={[styles.sendBtn, !canSend && styles.sendBtnDisabled]}
          accessibilityRole="button"
          accessibilityState={{disabled: !canSend}}
          accessibilityLabel="Send message">
          <Text style={styles.sendBtnText}>Send</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}
