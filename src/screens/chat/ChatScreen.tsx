import React, {useCallback, useRef} from 'react';
import {
  KeyboardAvoidingView,
  ListRenderItemInfo,
  Platform,
  Pressable,
  StatusBar,
  Text,
  UIManager,
  View,
} from 'react-native';
import {FlatList, GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

import {ChatComposer} from '../../components/chat/chat-composer';
import {MessageBubble} from '../../components/chat/message-bubble';
import {RatingOverlay} from '../../components/chat/rating-overlay';
import {CHAT_SCREEN_COPY} from '../../constants/chatScreen';
import {ChatMessage} from '../../types/chat';
import {chatScreenStyles as styles} from './chatScreen.styles';
import {useChatSession} from './useChatSession';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

const keyExtractor = (item: ChatMessage) => item.id;

export function ChatScreen() {
  const listRef = useRef<FlatList<ChatMessage>>(null);

  const {
    messages,
    messageLookup,
    input,
    replyingTo,
    reactionBarForId,
    showEndRating,
    sessionRating,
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
  } = useChatSession();

  const handleSend = useCallback(() => {
    onSend();
    requestAnimationFrame(() => {
      listRef.current?.scrollToEnd({animated: true});
    });
  }, [onSend]);

  const renderItem = useCallback(
    ({item}: ListRenderItemInfo<ChatMessage>) => (
      <MessageBubble
        message={item}
        replyPreview={item.replyTo ? messageLookup.get(item.replyTo) : undefined}
        onTriggerReply={onTriggerReply}
        onSelectReaction={onSelectReaction}
        isReactionOpen={reactionBarForId === item.id}
        onOpenReactionBar={onOpenReactionBar}
        onUpdateFeedback={onUpdateFeedback}
      />
    ),
    [
      messageLookup,
      reactionBarForId,
      onTriggerReply,
      onSelectReaction,
      onOpenReactionBar,
      onUpdateFeedback,
    ],
  );

  return (
    <GestureHandlerRootView style={styles.flex}>
      <StatusBar barStyle="light-content" backgroundColor="#181125" />
      <SafeAreaProvider>
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
            <View style={styles.header}>
              <View>
                <Text style={styles.headerTitle}>{CHAT_SCREEN_COPY.headerTitle}</Text>
                <Text style={styles.headerSubtitle}>{CHAT_SCREEN_COPY.headerSubtitle}</Text>
              </View>
              <Pressable
                onPress={onEndChat}
                style={styles.endChatBtn}
                accessibilityRole="button"
                accessibilityLabel={CHAT_SCREEN_COPY.endChat}
                hitSlop={8}>
                <Text style={styles.endChatText}>{CHAT_SCREEN_COPY.endChat}</Text>
              </Pressable>
            </View>

            <FlatList
              ref={listRef}
              style={styles.flex}
              data={messages}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              extraData={reactionBarForId}
              contentContainerStyle={styles.listContent}
              keyboardShouldPersistTaps="handled"
              initialNumToRender={14}
              maxToRenderPerBatch={10}
              windowSize={10}
              removeClippedSubviews={Platform.OS === 'android'}
            />

            <ChatComposer
              input={input}
              onChangeInput={setInput}
              onSend={handleSend}
              replyingTo={replyingTo}
              onCancelReply={onCancelReply}
            />

            <RatingOverlay
              visible={showEndRating}
              rating={sessionRating}
              onRate={setSessionRating}
              onSubmit={onSubmitRating}
            />
          </KeyboardAvoidingView>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
