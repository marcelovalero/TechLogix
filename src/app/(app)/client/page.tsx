import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

// In a real application, this would come from a database or config
const WHATSAPP_NUMBER = '5511999999999'; 
const WHATSAPP_MESSAGE = 'Olá! Gostaria de falar sobre o Berton System.';

export default function ClientPage() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <>
      <PageHeader title="Comunicação com Cliente" navId="client" />
      <Card>
        <CardHeader>
          <CardTitle>Canal de Atendimento via WhatsApp</CardTitle>
          <CardDescription>Inicie uma conversa direta com a nossa equipe de suporte.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center h-64">
            <MessageCircle className="w-16 h-16 mb-4 text-primary" />
            <p className="mb-6 text-muted-foreground">
              Clique no botão abaixo para abrir o WhatsApp e falar conosco.
            </p>
            <Button asChild size="lg">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2" /> Iniciar Conversa
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
