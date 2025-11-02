
'use client';

import { useState, useTransition, type ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { KhoiruUmmahLogo } from '@/components/khoiru-ummah-logo';
import { ChatInterface } from '@/components/chat-interface';
import { sendMessage } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { schoolContext } from '@/app/school-context';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: ReactNode;
};

const initialMessages: Message[] = [
    {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Assalamualaikum, selamat datang di Asisten Virtual Khoiru Ummah. Ada yang bisa saya bantu terkait informasi sekolah atau konsultasi?'
    }
]

export function VirtualAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [activeTab, setActiveTab] = useState<'info' | 'consultation'>('info');
  const [isResponding, startTransition] = useTransition();
  const { toast } = useToast();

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
      const result = await sendMessage({ question, context: schoolContext, mode: activeTab });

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
            Panduan dan pusat informasi sekolah berbasis AI untuk Anda.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Tabs value={activeTab} onValueChange={(value) => {
                setActiveTab(value as 'info' | 'consultation');
                setMessages(initialMessages);
            }} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="info">Informasi Umum</TabsTrigger>
                <TabsTrigger value="consultation">Konsultasi Guru</TabsTrigger>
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
        </CardContent>
      </Card>
       <footer className="mt-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Khoiru Ummah. All rights reserved.</p>
      </footer>
    </div>
  );
}
