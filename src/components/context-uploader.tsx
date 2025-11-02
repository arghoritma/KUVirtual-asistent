
'use client';

import { useRef, useState, useTransition } from 'react';
import { UploadCloud, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { handleContextUpload } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

type Props = {
  onContextReady: (context: string) => void;
};

export function ContextUploader({ onContextReady }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();
  const [fileName, setFileName] = useState('');
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      handleUpload(file);
    }
  };

  const handleUpload = (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    startTransition(async () => {
      const result = await handleContextUpload(formData);
      if (result.success && result.context) {
        toast({
          title: 'Success',
          description: 'Context file loaded successfully.',
        });
        onContextReady(result.context);
      } else {
        toast({
          variant: 'destructive',
          title: 'Upload Failed',
          description: result.error,
        });
        setFileName('');
        if(fileInputRef.current) fileInputRef.current.value = '';
      }
    });
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-6 border-2 border-dashed border-border rounded-lg bg-muted/20">
      <div className="text-center">
        <h3 className="text-lg font-semibold">Load School Context</h3>
        <p className="text-sm text-muted-foreground">
          Please upload a `.txt` file to provide context for the assistant.
        </p>
      </div>

      <Input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept=".txt"
        onChange={handleFileChange}
        disabled={isPending}
      />
      
      <Button
        onClick={() => fileInputRef.current?.click()}
        disabled={isPending}
        className="w-full max-w-sm"
        size="lg"
        variant="outline"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <UploadCloud className="mr-2 h-4 w-4" />
            {fileName ? `Selected: ${fileName}` : 'Choose a .txt file'}
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground">The chat will begin once the file is processed.</p>
    </div>
  );
}
