"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send, Loader2, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const FormSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type Props = {
  onSendMessage: (message: string) => Promise<void>;
  isResponding: boolean;
};

export function ChatInputForm({ onSendMessage, isResponding }: Props) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      message: "",
    },
  });
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isMobile = useIsMobile();

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    await onSendMessage(data.message);
    form.reset();
  };

  useEffect(() => {
    if (!isResponding) {
      textareaRef.current?.focus();
    }
  }, [isResponding]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex items-end gap-3"
      >
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <div className="relative">
                  <Textarea
                    placeholder={
                      isMobile
                        ? "Ketik pesan..."
                        : "Tanyakan sesuatu tentang sekolah..."
                    }
                    className={cn(
                      "resize-none pr-12 rounded-2xl border-2 transition-all duration-200 focus:ring-2 focus:ring-primary/20",
                      isMobile
                        ? "min-h-[48px] max-h-[120px] text-base border-primary/30 bg-white/95 backdrop-blur-sm"
                        : "min-h-[60px] max-h-[140px] border-primary/20 bg-gradient-to-br from-white via-purple-50/30 to-white",
                      isResponding && "opacity-70"
                    )}
                    {...field}
                    ref={textareaRef}
                    disabled={isResponding}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        form.handleSubmit(onSubmit)();
                      }
                    }}
                  />
                  {!isMobile && (
                    <div className="absolute bottom-2 right-3 text-xs text-muted-foreground">
                      <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px]">
                        Enter
                      </kbd>{" "}
                      untuk kirim
                    </div>
                  )}
                </div>
              </FormControl>
            </FormItem>
          )}
        />

        <div className="flex items-center justify-center">
          <Button
            type="submit"
            size="icon"
            className={cn(
              "rounded-full shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105",
              isMobile
                ? "h-12 w-12 bg-purple-600 border-2 border-white/20"
                : "h-12 w-12 bg-purple-600 hover:bg-purple-700"
            )}
            disabled={isResponding}
          >
            {isResponding ? (
              <Loader2
                className={cn("animate-spin", isMobile ? "h-5 w-5" : "h-5 w-5")}
              />
            ) : (
              <Send className={cn(isMobile ? "h-5 w-5" : "h-5 w-5")} />
            )}
            <span className="sr-only">Kirim pesan</span>
          </Button>
        </div>
      </form>
    </Form>
  );
}
