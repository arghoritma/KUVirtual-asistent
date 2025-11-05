"use client";

import { Bot, User, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { MarkdownRenderer } from "./markdown-renderer";
import type { Message } from "./virtual-assistant-page";

type Props = {
  message: Message;
};

export function ChatMessage({ message }: Props) {
  const isAssistant = message.role === "assistant";
  const isMobile = useIsMobile();

  return (
    <div
      className={cn(
        "flex items-start gap-3 animate-in slide-in-from-bottom-4 fade-in-0 duration-300",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      {isAssistant && (
        <Avatar
          className={cn(
            "flex-shrink-0 ring-2 ring-primary/20",
            isMobile ? "h-8 w-8" : "h-10 w-10"
          )}
        >
          <AvatarImage
            src="/logo-ku.png"
            alt="Logo Asisten KU"
            className="object-contain p-1"
          />
          <AvatarFallback className="bg-gradient-to-br from-primary via-purple-600 to-violet-600 text-white shadow-lg">
            <Sparkles className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          "rounded-2xl p-4 text-sm shadow-lg backdrop-blur-sm border transition-all duration-200 hover:shadow-xl",
          isMobile ? "max-w-[280px]" : "max-w-xs md:max-w-md",
          isAssistant
            ? "bg-gradient-to-br from-white via-purple-50/50 to-accent-50/30 border-primary/20 rounded-bl-md text-foreground shadow-primary/10"
            : "bg-gradient-to-br from-primary via-purple-600 to-purple-700 border-primary/30 rounded-br-md text-white shadow-primary/20"
        )}
      >
        {isAssistant && (
          <div className="flex items-center gap-2 mb-2 text-xs text-primary/70">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="font-medium">Asisten KU</span>
          </div>
        )}
        <div className="text-inherit leading-relaxed">
          {isAssistant ? (
            <MarkdownRenderer 
              content={message.content}
              className="text-sm"
            />
          ) : (
            <div className="whitespace-pre-wrap text-sm">{message.content}</div>
          )}
        </div>
      </div>

      {!isAssistant && (
        <Avatar
          className={cn(
            "flex-shrink-0 ring-2 ring-accent/30",
            isMobile ? "h-8 w-8" : "h-10 w-10"
          )}
        >
          <AvatarFallback className="bg-gradient-to-br from-accent via-green-400 to-emerald-500 text-white shadow-lg">
            <User className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
