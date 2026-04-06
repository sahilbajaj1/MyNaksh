import {ChatMessage} from '../types/chat';

export const formatTime = (timestamp: number) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
};

/** O(n) scan — prefer {@link buildMessageLookup} for repeated lookups in lists. */
export const findMessageById = (messages: ChatMessage[], id?: string) =>
  id ? messages.find(message => message.id === id) : undefined;

/**
 * Builds a Map for O(1) reply-preview resolution per row (avoids O(n²) with FlatList).
 */
export function buildMessageLookup(messages: ChatMessage[]): Map<string, ChatMessage> {
  const map = new Map<string, ChatMessage>();
  for (const message of messages) {
    map.set(message.id, message);
  }
  return map;
}
