import {useMemo} from 'react';

type UseChatComposerParams = {
  input: string;
  onSend: () => void;
};

export function useChatComposer({input, onSend}: UseChatComposerParams) {
  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const onPressSend = () => {
    if (!canSend) {
      return;
    }

    onSend();
  };

  return {
    canSend,
    onPressSend,
  };
}
