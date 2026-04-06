import React from 'react';
import {ChatScreen} from './src/screens';
import {ErrorBoundary} from './src/components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <ChatScreen />
    </ErrorBoundary>
  );
}
