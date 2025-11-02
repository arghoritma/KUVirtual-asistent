
'use client';

import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from '@/components/chat-message';
import { ChatInputForm } from '@/components/chat-input-form';
import type { Message } from './virtual-assistant-page';

type Props = {
  messages: Message[];
  onSendMessage: (message: string) => Promise<void>;
  isResponding: boolean;
};

export function ChatInterface({ messages, onSendMessage, isResponding }: Props) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-[60vh] border rounded-lg bg-card">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          <div ref={endOfMessagesRef} />
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <ChatInputForm onSendMessage={onSendMessage} isResponding={isResponding} />
      </div>
    </div>
  );
}
