export type Sender = 'system' | 'user' | 'ai_astrologer' | 'human_astrologer';

export type MessageType = 'event' | 'text' | 'ai' | 'human';

export type FeedbackType = 'liked' | 'disliked' | null;

export type FeedbackReason = 'Inaccurate' | 'Too Vague' | 'Too Long' | null;

export type ChatMessage = {
  id: string;
  sender: Sender;
  text: string;
  timestamp: number;
  type: MessageType;
  replyTo?: string;
  hasFeedback?: boolean;
  feedbackType?: FeedbackType;
  reaction?: string;
  feedbackReason?: FeedbackReason;
};
