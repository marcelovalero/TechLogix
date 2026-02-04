import { Handshake, Users, Shield, MessagesSquare } from 'lucide-react';
import type { InstitutionalValue } from './types';

export const mission = "Conectar pessoas e processos através da tecnologia, transformando dados em decisões estratégicas e garantindo a excelência em cada entrega, do planejamento à execução.";
export const vision = "Ser a plataforma de gestão líder no setor de construção e engenharia, reconhecida pela inovação, inteligência de dados e por potencializar o capital humano de seus clientes.";

export const values: InstitutionalValue[] = [
  {
    icon: MessagesSquare,
    title: 'Comunicação Radical',
    description: 'Acreditamos na transparência e no diálogo aberto. Informação clara e acessível não é um benefício, é a base do nosso trabalho.'
  },
  {
    icon: Shield,
    title: 'Ética Inegociável',
    description: 'Nossas ações são guiadas pela integridade. A confiança dos nossos clientes e parceiros é o nosso ativo mais valioso e o protegemos com rigor.'
  },
  {
    icon: Users,
    title: 'A Força da Equipe',
    description: 'Nenhum sucesso é individual. Valorizamos a colaboração, o respeito mútuo e a troca de conhecimento como pilares para superar desafios complexos.'
  },
  {
    icon: Handshake,
    title: 'Confiança que Constrói',
    description: 'Construímos mais do que edifícios; construímos relações de longo prazo. Cada projeto é uma parceria baseada na confiança e no compromisso com o resultado.'
  }
];
