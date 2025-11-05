"use client";

import { useState, useTransition, useEffect, type ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { KhoiruUmmahLogo } from "@/components/khoiru-ummah-logo";
import { ChatInterface } from "@/components/chat-interface";
import { sendMessage } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { Loader2 } from "lucide-react";
import { schoolContext } from "@/app/school-context";
import {
  formatAIResponse,
  formatEducationalContent,
} from "@/lib/content-formatter";
import { safeRandomId } from "@/lib/uuid";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: ReactNode;
};

const initialMessages: Message[] = [
  {
    id: safeRandomId(),
    role: "assistant",
    content: `**Assalamualaikum,** selamat datang di **Asisten Virtual Khoiru Ummah** 🎓

Saya siap membantu Anda dengan:

- 📚 **Informasi Sekolah** - Jadwal, kurikulum, fasilitas
- 🎯 **Konsultasi Akademik** - Bimbingan belajar dan karir  
- 📝 **Pendaftaran** - Proses masuk siswa baru
- 💡 **Tips Belajar** - Strategi pembelajaran efektif

> *Ketik pertanyaan Anda dan saya akan memberikan jawaban yang detail!*

Ada yang bisa saya bantu hari ini?`,
  },
];

export function VirtualAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isResponding, startTransition] = useTransition();
  const { toast } = useToast();
  const isMobile = useIsMobile();

  // Handle PWA shortcuts
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const action = params.get("action");

    if (action === "ask") {
      // Focus on input for quick question
      setTimeout(() => {
        const textarea = document.querySelector("textarea");
        textarea?.focus();
      }, 500);
    } else if (action === "info") {
      // Auto-send info request
      handleSendMessage("Berikan informasi umum tentang sekolah Khoiru Ummah");
    }
  }, []);

  const handleSendMessage = async (question: string) => {
    try {
      const userMessage: Message = {
        id: safeRandomId(),
        role: "user",
        content: question,
      };

      // Reset messages to initial + new user question for a clean slate on new conversations
      // If you want to keep history, you'd append instead of resetting.
      // Let's keep the conversation going.
      setMessages((prev) => [...prev, userMessage]);

      const assistantMessagePlaceholder: Message = {
        id: safeRandomId(),
        role: "assistant",
        content: <Loader2 className="h-5 w-5 animate-spin text-primary" />,
      };

      // Add placeholder immediately
      setMessages((prev) => [...prev, assistantMessagePlaceholder]);

      startTransition(async () => {
        try {
          const result = await sendMessage({
            question,
            context: schoolContext,
          });

          if (result.success && result.answer) {
            // Format and enhance AI response
            const formattedAnswer = formatEducationalContent(
              formatAIResponse(result.answer)
            );

            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessagePlaceholder.id
                  ? { ...msg, content: formattedAnswer }
                  : msg
              )
            );
          } else {
            const errorMessage =
              result.error || "Terjadi kesalahan yang tidak diketahui";

            toast({
              variant: "destructive",
              title: "Terjadi Kesalahan",
              description: errorMessage,
            });

            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessagePlaceholder.id
                  ? {
                      ...msg,
                      content:
                        "⚠️ Maaf, saya sedang mengalami gangguan. Silakan coba lagi dalam beberapa saat.",
                    }
                  : msg
              )
            );
          }
        } catch (transitionError) {
          console.error("Error in transition:", transitionError);

          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMessagePlaceholder.id
                ? {
                    ...msg,
                    content:
                      "⚠️ Terjadi kesalahan koneksi. Periksa koneksi internet Anda dan coba lagi.",
                  }
                : msg
            )
          );

          toast({
            variant: "destructive",
            title: "Kesalahan Koneksi",
            description:
              "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.",
          });
        }
      });
    } catch (error) {
      console.error("Error in handleSendMessage:", error);

      toast({
        variant: "destructive",
        title: "Kesalahan Sistem",
        description: "Terjadi kesalahan sistem. Silakan muat ulang halaman.",
      });
    }
  };

  if (isMobile) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-gradient-to-br from-background via-purple-50/30 to-peach-50/20">
        {/* Mobile Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-primary via-purple-600 to-violet-600 backdrop-blur-sm border-b border-white/20 shadow-lg">
          <div className="flex items-center py-4 px-4">
            <img
              src="/logo-ku.png"
              alt="KU Logo"
              className="h-10 w-10 mr-3 object-contain"
            />
            <div>
              <h1 className="text-lg font-bold text-white">Asisten KU</h1>
              <p className="text-xs text-white/80">
                Asisten AI untuk Khoiru Ummah
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Chat Interface - Full Height */}
        <div className="flex-1 flex flex-col">
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isResponding={isResponding}
          />
        </div>
      </div>
    );
  }

  // Desktop View
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-background via-purple-50/30 to-peach-50/20 p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-white via-white to-purple-50/30">
        <CardHeader className="text-center bg-gradient-to-r from-primary/5 via-violet-100/10 to-purple-100/5 rounded-t-lg border-b border-primary/10">
          <div className="flex justify-center">
            <img
              src="/logo-ku.png"
              alt="Khoiru Ummah Logo"
              className="h-16 w-16 mb-2 object-contain"
            />
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary via-purple-600 to-violet-600 bg-clip-text text-transparent">
            Asisten Virtual Khoiru Ummah
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Panduan dan pusat informasi sekolah berbasis AI untuk Anda.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isResponding={isResponding}
          />
        </CardContent>
      </Card>
      <footer className="mt-4 text-center text-sm text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} Khoiru Ummah. Hak cipta dilindungi.
        </p>
      </footer>
    </div>
  );
}
