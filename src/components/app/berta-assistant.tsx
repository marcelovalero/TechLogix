'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import Image from 'next/image';
import { Loader2, Send, Camera, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { askBerta } from '@/ai/flows/berta-chat';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { teamMembers } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ScreenSelector } from './screen-selector';
import { BertaIcon } from '../icons/berta-icon';
import type { AIIntegration } from '@/lib/types';

type Message = {
  role: 'user' | 'model';
  content: string;
  screenshot?: string;
};

export function BertaAssistant() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSelecting, setIsSelecting] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const currentUser = teamMembers[0]; // Mock current user
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openChat = (withScreenshot?: string) => {
    if (withScreenshot) {
      setScreenshot(withScreenshot);
      setInput(''); // Clear input if coming from screenshot
    }
    setIsChatOpen(true);
    if(messages.length === 0) {
      setTimeout(() => {
        setMessages([{
            role: 'model',
            content: "Olá! Eu sou a Berta, sua assistente de IA. Como posso ajudar hoje?"
        }])
      }, 300);
    }
  }

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !screenshot) return;
    
    let apiKey: string | undefined;
    try {
      const storedIntegrations = localStorage.getItem('aiIntegrationsData');
      const integrations: AIIntegration[] = storedIntegrations ? JSON.parse(storedIntegrations) : [];
      const bertaIntegration = integrations.find(i => i.name === 'Berta Chatbot');

      if (!bertaIntegration || bertaIntegration.status !== 'Ativa') {
        toast({
          variant: 'destructive',
          title: 'IA não configurada',
          description: 'A Berta não está ativa. Por favor, ative o conector na Gestão de IA.',
        });
        return;
      }
      apiKey = bertaIntegration.config?.apiKey;
    } catch (e) {
      console.error("Could not verify AI integration status:", e);
      toast({
          variant: 'destructive',
          title: 'Erro de Configuração',
          description: 'Não foi possível verificar a configuração da IA. Contate o suporte.',
      });
      return;
    }

    const userMessage: Message = { role: 'user', content: input, screenshot: screenshot || undefined };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setScreenshot(null);
    setLoading(true);

    try {
      const history = messages.filter(m => m.content); // Filter out any empty messages if they exist
      const response = await askBerta({ 
          message: input, 
          history: history,
          screenshot: screenshot || undefined,
          apiKey,
      });
      const assistantMessage: Message = { role: 'model', content: response.response };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      if (error instanceof Error && error.message === 'AI_NOT_CONFIGURED') {
        toast({
          variant: 'destructive',
          title: 'IA não configurada',
          description: 'A assistente Berta não está configurada. Por favor, contate o administrador do sistema.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Erro ao falar com a Berta',
          description: 'Ocorreu um erro inesperado. Tente novamente mais tarde.',
        });
      }
      // remove the user message if the call fails
      setMessages((prev) => prev.slice(0, prev.length - 1));
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    if (isChatOpen && scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        })
    }
  }, [messages, loading, isChatOpen]);

  const handleCapture = (imageDataUrl: string) => {
    setIsSelecting(false);
    openChat(imageDataUrl);
  };
  
  const handleCloseChat = (open: boolean) => {
    if (!open) {
        setScreenshot(null);
    }
    setIsChatOpen(open);
  }

  if (!mounted) {
    return null;
  }

  return (
    <>
      {isSelecting && <ScreenSelector onCapture={handleCapture} onClose={() => setIsSelecting(false)} />}
      
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 h-20 w-20 rounded-full shadow-2xl z-50 flex items-center justify-center p-0 bg-gradient-to-br from-[hsl(var(--logo-red))] to-[hsl(var(--neon-tasks))] text-foreground hover:opacity-95 transition-opacity"
            size="icon"
          >
            <div aria-hidden="true" className="flex flex-col items-center justify-center">
                <BertaIcon className="h-8 w-8" />
                <span className="mt-1 text-xs font-bold tracking-widest uppercase">Berta</span>
            </div>
            <span className="sr-only">Open Berta Assistant</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-2 mb-2" align="end">
          <div className="flex flex-col gap-1">
            <Button variant="ghost" className="justify-start" onClick={() => { openChat(); setPopoverOpen(false); }}>
              <MessageSquare className="mr-2 h-4 w-4"/>
              Conversar com Berta
            </Button>
            <Button variant="ghost" className="justify-start" onClick={() => { setIsSelecting(true); setPopoverOpen(false); }}>
              <Camera className="mr-2 h-4 w-4"/>
              Perguntar sobre a tela
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      <Dialog open={isChatOpen} onOpenChange={handleCloseChat}>
        <DialogContent className="max-w-2xl h-[70vh] flex flex-col p-0">
          <DialogHeader className="p-6 pb-2">
            <DialogTitle className="flex items-center gap-2 text-2xl font-bold font-headline text-primary">
              <BertaIcon className="w-6 h-6" />
              Berta AI Assistant
            </DialogTitle>
            <DialogDescription>Sua parceira de IA para o sistema Berton.</DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="flex-1 px-6" ref={scrollAreaRef}>
            <div className="space-y-6 pb-4">
                {messages.map((message, index) => (
                    <div key={index} className={cn("flex items-start gap-4", message.role === 'user' && "justify-end")}>
                       {message.role === 'model' && (
                         <Avatar className="w-8 h-8 border-2 border-primary/50">
                            <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                                <BertaIcon className="w-5 h-5 text-primary" />
                            </div>
                         </Avatar>
                       )}
                       <div className={cn(
                           "max-w-[75%] rounded-lg p-3 text-sm",
                           message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-secondary"
                       )}>
                           {message.screenshot && (
                            <Image src={message.screenshot} alt="screenshot" width={300} height={200} className="rounded-md mb-2 border border-border/50" />
                           )}
                           <p className="whitespace-pre-wrap">{message.content}</p>
                       </div>
                        {message.role === 'user' && (
                         <Avatar className="w-8 h-8">
                           <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} data-ai-hint={currentUser.avatarHint} />
                           <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                         </Avatar>
                       )}
                    </div>
                ))}
                {loading && (
                    <div className="flex items-start gap-4">
                        <Avatar className="w-8 h-8 border-2 border-primary/50">
                            <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                                <BertaIcon className="w-5 h-5 text-primary" />
                            </div>
                        </Avatar>
                        <div className="bg-secondary rounded-lg p-3 text-sm flex items-center">
                            <Loader2 className="animate-spin w-4 h-4" />
                        </div>
                    </div>
                )}
                 {screenshot && !loading && (
                    <div className="flex justify-end">
                       <div className="max-w-[75%] rounded-lg p-3 text-sm bg-primary/90 text-primary-foreground">
                         <p className="text-xs text-primary-foreground/80 mb-2">Screenshot anexado:</p>
                         <Image src={screenshot} alt="screenshot" width={300} height={200} className="rounded-md border border-primary-foreground/30" />
                       </div>
                    </div>
                )}
            </div>
          </ScrollArea>

          <DialogFooter className="p-6 pt-2 border-t border-border/50">
            <form onSubmit={handleSendMessage} className="w-full flex items-center gap-2">
                <Textarea
                    placeholder={screenshot ? "Perguntar sobre o screenshot..." : "Pergunte algo à Berta..."}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if(e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage(e);
                        }
                    }}
                    className="min-h-[40px] max-h-24"
                    disabled={loading}
                />
                <Button type="submit" size="icon" disabled={loading || (!input.trim() && !screenshot)}>
                    <Send className="h-5 w-5"/>
                    <span className="sr-only">Send Message</span>
                </Button>
            </form>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
