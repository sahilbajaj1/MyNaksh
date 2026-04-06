import {FeedbackReason} from '../types/chat';

export const REACTION_SET = ['🙏', '✨', '🌙', '🕉️', '💫'] as const;

export const FEEDBACK_CHIPS: FeedbackReason[] = ['Inaccurate', 'Too Vague', 'Too Long'];

export const SWIPE_REPLY_THRESHOLD = 72;
