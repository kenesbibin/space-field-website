'use client';

import ChatButton from './ChatButton';
import TranslationProvider from './TranslationProvider';

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TranslationProvider>
      {children}
      <ChatButton />
    </TranslationProvider>
  );
}
