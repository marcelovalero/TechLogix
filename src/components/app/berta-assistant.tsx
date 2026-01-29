'use client';

import * as React from 'react';
import { Bot, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { askBerta } from '@/ai/flows/berta-chat';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { teamMembers } from '@/lib/data';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export function BertaAssistant() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const { toast } = useToast();
  const currentUser = teamMembers[0]; // Mock current user
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.filter(m => m.content); // Filter out any empty messages if they exist
      const response = await askBerta({ message: input, history: history });
      const assistantMessage: Message = { role: 'model', content: response.response };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error talking to Berta',
        description: 'An unexpected error occurred. Please try again.',
      });
      // remove the user message if the call fails
      setMessages((prev) => prev.slice(0, prev.length - 1));
    } finally {
      setLoading(false);
    }
  };
  
  React.useEffect(() => {
    if(isOpen && messages.length === 0) {
        setTimeout(() => {
            setMessages([{
                role: 'model',
                content: "Olá! Eu sou a Berta, sua assistente de IA. Como posso ajudar hoje?"
            }])
        }, 300);
    }
  }, [isOpen, messages.length]);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        })
    }
  }, [messages, loading]);

  return (
    <>
      <Button
        className="fixed bottom-6 right-6 h-20 w-20 rounded-full shadow-2xl z-50 flex items-center justify-center p-0 bg-gradient-to-br from-[hsl(var(--neon-team))] via-[hsl(var(--neon-proposals))] to-[hsl(var(--neon-client))] text-foreground hover:opacity-95 transition-opacity"
        onClick={() => setIsOpen(true)}
        size="icon"
      >
        <div aria-hidden="true" className="flex flex-col items-center justify-center">
            <Bot className="h-8 w-8" />
            <span className="mt-1 text-xs font-bold tracking-widest uppercase">Berta</span>
        </div>
        <span className="sr-only">Open Berta Assistant</span>
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl h-[70vh] flex flex-col p-0">
          <DialogHeader className="p-6 pb-2">
            <DialogTitle className="flex items-center gap-2 text-2xl font-bold font-headline text-primary">
              <Bot className="w-6 h-6" />
              Berta AI Assistant
            </DialogTitle>
            <DialogDescription>Sua parceira de IA para o sistema Berton.</DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="flex-1 px-6" ref={scrollAreaRef}>
            <div className="space-y-6">
                {messages.map((message, index) => (
                    <div key={index} className={cn("flex items-start gap-4", message.role === 'user' && "justify-end")}>
                       {message.role === 'model' && (
                         <Avatar className="w-8 h-8 border-2 border-primary/50">
                            <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                                <Bot className="w-5 h-5 text-primary" />
                            </div>
                         </Avatar>
                       )}
                       <div className={cn(
                           "max-w-[75%] rounded-lg p-3 text-sm",
                           message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-secondary"
                       )}>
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
                                <Bot className="w-5 h-5 text-primary" />
                            </div>
                        </Avatar>
                        <div className="bg-secondary rounded-lg p-3 text-sm flex items-center">
                            <Loader2 className="animate-spin w-4 h-4" />
                        </div>
                    </div>
                )}
            </div>
          </ScrollArea>

          <DialogFooter className="p-6 pt-2 border-t border-border/50">
            <form onSubmit={handleSendMessage} className="w-full flex items-center gap-2">
                <Textarea
                    placeholder="Pergunte algo à Berta..."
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
                <Button type="submit" size="icon" disabled={loading || !input.trim()}>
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
