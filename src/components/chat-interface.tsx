"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatMessage } from "@/components/chat-message";
import { ChatInputForm } from "@/components/chat-input-form";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Message } from "./virtual-assistant-page";

type Props = {
  messages: Message[];
  onSendMessage: (message: string) => Promise<void>;
  isResponding: boolean;
};

export function ChatInterface({
  messages,
  onSendMessage,
  isResponding,
}: Props) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (isMobile) {
    return (
      <div className="flex flex-col h-[calc(100vh-80px)] bg-background/95">
        <ScrollArea className="flex-1 px-4" ref={scrollAreaRef}>
          <div className="flex flex-col gap-3 pb-4 py-2">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            <div ref={endOfMessagesRef} />
          </div>
        </ScrollArea>

        {/* Mobile Input - Fixed at bottom */}
        <div className="sticky bottom-0 bg-gradient-to-t from-background via-background/95 to-background/80 backdrop-blur-sm p-4 border-t border-primary/20 shadow-lg">
          <ChatInputForm
            onSendMessage={onSendMessage}
            isResponding={isResponding}
          />
        </div>
      </div>
    );
  }

  // Desktop view
  return (
    <div className="flex flex-col h-[60vh] border-2 border-primary/20 rounded-lg bg-gradient-to-br from-card via-white to-purple-50/20">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          <div ref={endOfMessagesRef} />
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-primary/20 bg-gradient-to-r from-purple-50/30 via-white to-peach-50/20">
        <ChatInputForm
          onSendMessage={onSendMessage}
          isResponding={isResponding}
        />
      </div>
    </div>
  );
}
