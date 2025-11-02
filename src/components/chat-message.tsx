
'use client';

import { Bot, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { Message } from './virtual-assistant-page';

type Props = {
  message: Message;
};

export function ChatMessage({ message }: Props) {
  const isAssistant = message.role === 'assistant';

  return (
    <div
      className={cn(
        'flex items-start gap-3',
        isAssistant ? 'justify-start' : 'justify-end'
      )}
    >
      {isAssistant && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-xs md:max-w-md rounded-lg p-3 text-sm shadow',
          isAssistant
            ? 'bg-muted rounded-bl-none'
            : 'bg-primary text-primary-foreground rounded-br-none'
        )}
      >
        <div className="prose prose-sm text-inherit whitespace-pre-wrap">{message.content}</div>
      </div>
      {!isAssistant && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-accent text-accent-foreground">
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
