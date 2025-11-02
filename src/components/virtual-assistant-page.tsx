
'use client';

import { useState, useTransition, type ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { KhoiruUmmahLogo } from '@/components/khoiru-ummah-logo';
import { ContextUploader } from '@/components/context-uploader';
import { ChatInterface } from '@/components/chat-interface';
import { sendMessage } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: ReactNode;
};

export function VirtualAssistantPage() {
  const [context, setContext] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeTab, setActiveTab] = useState<'info' | 'consultation'>('info');
  const [isResponding, startTransition] = useTransition();
  const { toast } = useToast();

  const handleContextReady = (newContext: string) => {
    setContext(newContext);
    setMessages([
      {
        id: crypto.randomUUID(),
        role: 'assistant',
        content:
          'Context loaded successfully. I am ready to answer your questions. How can I assist you today?',
      },
    ]);
  };

  const handleSendMessage = async (question: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: question,
    };

    const assistantMessagePlaceholder: Message = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: <Loader2 className="h-5 w-5 animate-spin text-primary" />,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessagePlaceholder]);

    startTransition(async () => {
      if (!context) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Context is not loaded.',
        });
        return;
      }
      
      const result = await sendMessage({ question, context, mode: activeTab });

      if (result.success) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessagePlaceholder.id
              ? { ...msg, content: result.answer }
              : msg
          )
        );
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessagePlaceholder.id
              ? { ...msg, content: `Error: ${result.error}` }
              : msg
          )
        );
      }
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center">
            <KhoiruUmmahLogo className="h-16 w-16 mb-2" />
          </div>
          <CardTitle className="text-2xl font-bold text-primary">
            Khoiru Ummah Virtual Assistant
          </CardTitle>
          <CardDescription>
            Your AI-powered guide for school information and consultation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {context === null ? (
            <ContextUploader onContextReady={handleContextReady} />
          ) : (
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'info' | 'consultation')} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="info">General Information</TabsTrigger>
                <TabsTrigger value="consultation">Teacher Consultation</TabsTrigger>
              </TabsList>
              <TabsContent value="info">
                <ChatInterface
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  isResponding={isResponding}
                />
              </TabsContent>
              <TabsContent value="consultation">
                <ChatInterface
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  isResponding={isResponding}
                />
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
       <footer className="mt-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Khoiru Ummah. All rights reserved.</p>
      </footer>
    </div>
  );
}
