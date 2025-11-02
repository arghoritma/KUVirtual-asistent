
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Loader2 } from 'lucide-react';
import { useEffect, useRef } from 'react';

const FormSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type Props = {
  onSendMessage: (message: string) => Promise<void>;
  isResponding: boolean;
};

export function ChatInputForm({ onSendMessage, isResponding }: Props) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      message: '',
    },
  });
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Textarea
                  placeholder="Ask a question..."
                  className="resize-none"
                  {...field}
                  ref={textareaRef}
                  disabled={isResponding}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      form.handleSubmit(onSubmit)();
                    }
                  }}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit" size="icon" disabled={isResponding}>
          {isResponding ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </Form>
  );
}
