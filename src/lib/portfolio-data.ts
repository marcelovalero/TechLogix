import type { PortfolioProject } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getProjectImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return {
    url: img?.imageUrl ?? "https://picsum.photos/seed/default-project/600/400",
    hint: img?.imageHint ?? "building"
  }
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'PROJ001',
    projectName: 'Nova Sede Corporativa da Empresa X',
    description: 'Construção do novo headquarter, um marco arquitetônico com certificação LEED Platinum. O projeto de 15.000m² foi executado em 18 meses, com foco em sustentabilidade e tecnologia de ponta.',
    imageUrl: getProjectImage('project-1').url,
    imageHint: getProjectImage('project-1').hint,
    category: 'Edificação Corporativa',
    teamMemberIds: ['TM02', 'TM11', 'TM04'],
    clientTestimonial: '"A Berton Engenharia não apenas entregou uma obra de qualidade impecável, mas também gerenciou o projeto com uma transparência e profissionalismo que superaram todas as nossas expectativas. O resultado é um espaço que inspira nossos colaboradores todos os dias."',
    clientAuthor: 'CEO, Empresa X',
  },
  {
    id: 'PROJ002',
    projectName: 'Centro de Distribuição Logística Total',
    description: 'Desenvolvimento de um centro logístico de 50.000m² com docas automatizadas e sistema de gerenciamento de armazém (WMS) de última geração, otimizando em 40% o tempo de picking da operação.',
    imageUrl: getProjectImage('project-3').url,
    imageHint: getProjectImage('project-3').hint,
    category: 'Industrial & Logística',
    teamMemberIds: ['TM05', 'TM02'],
    clientTestimonial: '"O projeto foi complexo e o prazo, agressivo. A equipe da Berton demonstrou uma capacidade técnica e de gestão de cronograma impressionante, garantindo nosso go-live na data planejada."',
    clientAuthor: 'Diretor de Operações, Logística Total',
  },
  {
    id: 'PROJ003',
    projectName: 'Retrofit e Modernização do Condomínio Central',
    description: 'Projeto de modernização completa da fachada e áreas comuns de um edifício icônico, incluindo a atualização de todas as instalações elétricas e hidráulicas sem interromper a operação do condomínio.',
    imageUrl: getProjectImage('project-2').url,
    imageHint: getProjectImage('project-2').hint,
    category: 'Retrofit',
    teamMemberIds: ['TM11', 'TM05', 'TM04'],
  },
];
