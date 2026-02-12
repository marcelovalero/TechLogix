import type { Task, TeamMember, Comment, Budget, BudgetItem, Revision, AIIntegration, FinancialProject, CashFlowData, CostCategory, AccountEntry, Competency, Objective, DevelopmentPoint, DisciplineInfo, Checklist, Ata, CollaborationMetric, CulturalFit, AssessmentResult, GoNoGoCategory, CommercialProposal, Partner } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { standardScopes } from './scopes-data';


const getAvatar = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return {
    url: img?.imageUrl ?? "https://picsum.photos/seed/default/100/100",
    hint: img?.imageHint ?? "person"
  }
}

const elkeCompetencies: Competency[] = [
  { name: 'Comunicação', score: 4, description: 'Capacidade de síntese e escuta ativa.' },
  { name: 'Liderança', score: 3, description: 'Influência positiva e mentoria.' },
  { name: 'Resolução de Problemas', score: 5, description: 'Agilidade e criatividade em crises.' },
  { name: 'Gestão de Projetos', score: 4, description: 'Organização, prazos e metodologia.' },
  { name: 'Visão de Negócio', score: 2, description: 'Alinhamento com KPIs e mercado.' },
  { name: 'Adaptabilidade', score: 4, description: 'Flexibilidade frente a mudanças.' },
];

const anaCompetencies: Competency[] = [
  { name: 'Comunicação', score: 5, description: 'Excelente em articular a visão do produto para a equipe e stakeholders.' },
  { name: 'Liderança', score: 4, description: 'Inspira a equipe através de um forte senso de propósito e ownership.' },
  { name: 'Resolução de Problemas', score: 4, description: 'Boa em mediar conflitos e encontrar soluções ganha-ganha.' },
  { name: 'Gestão de Projetos', score: 3, description: 'Poderia melhorar na priorização de backlogs complexos.' },
  { name: 'Visão de Negócio', score: 5, description: 'Profundo entendimento do mercado e das necessidades do cliente.' },
  { name: 'Adaptabilidade', score: 4, description: 'Responde bem a feedbacks e mudanças de mercado.' },
];

const marceloCompetencies: Competency[] = [
  { name: 'Comunicação', score: 3, description: 'Comunicação direta, mas pode ser mais proativo ao compartilhar o status do projeto.' },
  { name: 'Liderança', score: 4, description: 'Líder técnico respeitado, ótimo em desbloquear a equipe.' },
  { name: 'Resolução de Problemas', score: 5, description: 'Capacidade excepcional de resolver problemas técnicos complexos rapidamente.' },
  { name: 'Gestão de Projetos', score: 4, description: 'Excelente na gestão de sprints e entregas técnicas.' },
  { name: 'Visão de Negócio', score: 3, description: 'Focado no "como", precisa conectar mais com o "porquê".' },
  { name: 'Adaptabilidade', score: 3, description: 'Prefere estabilidade, mas se adapta quando necessário.' },
];


const elkeObjectives: Objective[] = [
  {
    title: 'Aumentar a visão estratégica sobre os projetos',
    keyResults: [
      { description: 'Participar de 2 reuniões de planejamento estratégico da diretoria', progress: 100 },
      { description: 'Apresentar um relatório de impacto de negócio para o Projeto Phoenix', progress: 40 },
      { description: 'Concluir curso online de "Financeiro para não-financeiros"', progress: 75 },
    ]
  },
  {
    title: 'Aprimorar a delegação de tarefas para a equipe',
    keyResults: [
      { description: 'Delegar 80% das tarefas operacionais para membros da equipe', progress: 60 },
      { description: 'Realizar 1-on-1s semanais com cada membro para acompanhamento', progress: 90 },
    ]
  }
];

const elkeDevelopmentPlan: DevelopmentPoint[] = [
    { type: 'strength', text: 'Excelente capacidade analítica e de resolução de problemas, fundamental para destravar gargalos técnicos.' },
    { type: 'strength', text: 'Mantém um ótimo relacionamento com a equipe técnica, promovendo um ambiente de colaboração.' },
    { type: 'opportunity', text: 'Adotar uma postura mais proativa na comunicação com stakeholders de negócio, antecipando demandas.' },
    { type: 'opportunity', text: 'Desenvolver uma comunicação mais assertiva em apresentações executivas, focando no impacto e não apenas nos detalhes técnicos.' },
];

const elkeCollaboration: CollaborationMetric[] = [
    { name: 'Mentoria Ativa', value: '3 sessões', description: 'Número de sessões de mentoria formais ou informais realizadas no trimestre. Mede o investimento no crescimento de outros membros da equipe.' },
    { name: 'Contribuição Cross-Team', value: '5 PRs', description: 'Número de Pull Requests (PRs) ou contribuições significativas em projetos de outras equipes. Mede a colaboração além das fronteiras do time.' },
    { name: 'Feedback Construtivo', value: '12 recebidos', description: 'Quantidade de feedbacks construtivos recebidos e aplicados via ferramentas formais ou informais. Mede a abertura à melhoria contínua.'},
]

const elkeCulture: CulturalFit[] = [
    { name: 'Proatividade', description: 'Capacidade de antecipar problemas e agir preventivamente.', evidence: 'Identificou e propôs uma solução para um gargalo no processo de deploy antes que ele impactasse o cronograma.' },
    { name: 'Ownership', description: 'Senso de responsabilidade e comprometimento com os resultados do projeto.', evidence: 'Assumiu a liderança na resolução de um incidente crítico durante o fim de semana para garantir a estabilidade do sistema.'},
    { name: 'Foco no Cliente', description: 'Compreensão profunda das necessidades do cliente e busca por soluções que agreguem valor.', evidence: 'Sugeriu uma alteração de escopo baseada em feedback de usuário que, embora não prevista, aumentou significativamente a usabilidade da feature.' },
]

export const teamMembers: TeamMember[] = [
  { id: 'TM02', name: 'Marcelo Valero', email: 'marcelo.v@berton.eng.br', avatarUrl: getAvatar('avatar-2').url, avatarHint: getAvatar('avatar-2').hint, function: 'Coordenador', discipline: 'Desenvolvimento', company: 'Berton Engenharia', status: 'Active', role: 'Admin', whatsapp: '5511999999901', competencies: marceloCompetencies },
  { id: 'TM11', name: 'Elke Bochniak', email: 'elke.b@berton.eng.br', avatarUrl: getAvatar('avatar-elke').url, avatarHint: getAvatar('avatar-elke').hint, function: 'Gestora de Projeto', discipline: 'Coordenação', company: 'Berton Engenharia', status: 'Active', role: 'Gestor de Projetos', whatsapp: '55119999999907', competencies: elkeCompetencies, objectives: elkeObjectives, developmentPlan: elkeDevelopmentPlan, collaborationMetrics: elkeCollaboration, culturalFit: elkeCulture },
  { id: 'TM03', name: 'Ana Carolina Passos', email: 'ana.p@cyrela.com.br', avatarUrl: getAvatar('avatar-3').url, avatarHint: getAvatar('avatar-3').hint, function: 'Product Owner', discipline: 'Produto', company: 'Cyrela Produto', status: 'Active', role: 'Projetos', whatsapp: '5511999999902', competencies: anaCompetencies },
  { id: 'TM04', name: 'Juliana Palhuca', email: 'juliana.p@mcaa.com.br', avatarUrl: getAvatar('avatar-4').url, avatarHint: getAvatar('avatar-4').hint, function: 'Lead Architect', discipline: 'Arquitetura', company: 'MCAA', status: 'Active', role: 'Gestor de Projetos', whatsapp: '5511999999903' },
  { id: 'TM05', name: 'Thais Mouco', email: 'thais.m@berton.eng.br', avatarUrl: getAvatar('avatar-5').url, avatarHint: getAvatar('avatar-5').hint, function: 'Coordenador de Obra', discipline: 'Coordenação', company: 'Berton Engenharia', status: 'Active', role: 'Gestor de Obra', whatsapp: '5511999999904' },
  { id: 'TM06', name: 'Berton Engenharia', email: 'contato@berton.eng.br', avatarUrl: getAvatar('avatar-6').url, avatarHint: getAvatar('avatar-6').hint, function: 'Contractor', discipline: 'Coordenação', company: 'Berton', status: 'Active', role: 'Admin' },
  { id: 'TM07', name: 'Cyrela Produto', email: 'produto@cyrela.com.br', avatarUrl: getAvatar('avatar-2').url, avatarHint: getAvatar('avatar-2').hint, function: 'Client', discipline: 'Cliente', company: 'Cyrela', status: 'Active', role: 'Projetos' },
  { id: 'TM08', name: 'MCAA', email: 'contato@mcaa.com.br', avatarUrl: getAvatar('avatar-1').url, avatarHint: getAvatar('avatar-1').hint, function: 'Architect', discipline: 'Arquitetura', company: 'MCAA', status: 'Active', role: 'Projetos' },
  { id: 'TM09', name: 'Julia Oliveira', email: 'julia.o@cyrela.com.br', avatarUrl: getAvatar('avatar-3').url, avatarHint: getAvatar('avatar-3').hint, function: 'Stakeholder', discipline: 'Cliente', company: 'Cyrela Produto', status: 'Active', role: 'Obra', whatsapp: '5511999999905' },
  { id: 'TM10', name: 'Caio Bruzetti', email: 'caio.b@cyrela.com.br', avatarUrl: getAvatar('avatar-4').url, avatarHint: getAvatar('avatar-4').hint, function: 'Stakeholder', discipline: 'Cliente', company: 'Cyrela Projeto', status: 'Active', role: 'Obra', whatsapp: '5511999999906' },
  { id: 'TM12', name: 'Morumbi Shopping', email: 'contato@morumbishopping.com.br', avatarUrl: getAvatar('avatar-1').url, avatarHint: getAvatar('avatar-1').hint, function: 'Client', discipline: 'Cliente', company: 'Morumbi Shopping', status: 'Active', role: 'Projetos' },
];

export const comments: Comment[] = [
    { id: 'CM01', author: teamMembers[1], date: '2024-07-28', text: 'This looks great! Just one question, should we add analytics tracking for this feature?' },
    { id: 'CM02', author: teamMembers[0], date: '2024-07-28', text: 'Good point @Charlie. Yes, let\'s add that to the requirements.' },
    { id: 'CM03', author: teamMembers[0], date: '2024-07-29', text: 'I can pick that up. I will create a sub-task for it.' },
];

export const tasks: Task[] = [
  {
    id: 'ATA01-1',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Informada que a emissão ARQ EP R00 de embasamento deve ser mantida em 08/08 pois não poderá ocorrer atraso na entrega do PL (previsto para 20/10/25);',
    responsibles: ['CYRELA PRODUTO'],
    status: 'Arquivado',
    summary: 'Informada que a emissão ARQ EP R00 de embasamento deve ser mantida em 08/08 pois não poderá ocorrer atraso na entrega do PL (previsto para 20/10/25);',
    priority: 'High',
    assignees: teamMembers.filter(m => ['Cyrela Produto'].includes(m.company)).map(member => ({ member, status: 'Concluído' })),
    comments: [],
    origin: 'ata',
  },
  {
    id: 'ATA01-2',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Informado desejo interno de adiantar 1 semana a entrega do Projeto Legal. PRD informou que a data de 20/10 está mantida;',
    responsibles: ['CYRELA PRODUTO'],
    status: 'Arquivado',
    summary: 'Informado desejo interno de adiantar 1 semana a entrega do Projeto Legal. PRD informou que a data de 20/10 está mantida;',
    priority: 'Medium',
    assignees: teamMembers.filter(m => ['Cyrela Produto'].includes(m.company)).map(member => ({ member, status: 'Concluído' })),
    comments: [],
    origin: 'ata',
  },
  {
    id: 'ATA01-3',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Informado que PRJ contratará o projeto de irrigação após definição das floreiras; Após validação do custo, as floreiras previstas na fachada serão confirmadas;',
    responsibles: ['Berton Engenharia', 'CYRELA PRODUTO'],
    status: 'Pendente',
    summary: 'Informado que PRJ contratará o projeto de irrigação após definição das floreiras; Após validação do custo, as floreiras previstas na fachada serão confirmadas;',
    priority: 'High',
    assignees: teamMembers.filter(m => ['Berton Engenharia', 'Cyrela Produto'].includes(m.company)).map(member => ({ member, status: 'Pendente' })),
    comments: [],
    origin: 'ata',
  },
  {
    id: 'ATA01-4',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Conforme informação de PRJ, o projeto de caixilho, impermeabilização e acústica está em fase de concorrência;',
    responsibles: ['Berton Engenharia'],
    status: 'Concluído',
    summary: 'Conforme informação de PRJ, o projeto de caixilho, impermeabilização e acústica está em fase de concorrência;',
    priority: 'Medium',
    assignees: teamMembers.filter(m => ['Berton Engenharia'].includes(m.company)).map(member => ({ member, status: 'Concluído' })),
    comments: [],
    origin: 'ata',
  },
  {
    id: 'ATA01-5',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'BERTON acompanhará junto à PRJ a definição do prazo de entrega dos projetos de esquadria, para garantir o atendimento da obra;',
    responsibles: ['Berton Engenharia'],
    status: 'Em Andamento',
    summary: 'BERTON acompanhará junto à PRJ a definição do prazo de entrega dos projetos de esquadria, para garantir o atendimento da obra;',
    priority: 'High',
    assignees: teamMembers.filter(m => ['Berton Engenharia'].includes(m.company)).map(member => ({ member, status: 'Pendente' })),
    comments: [],
    origin: 'ata',
  },
   {
    id: 'ATA02-1',
    date: '2025-07-29',
    project: 'Reforma Apartamento 72',
    discipline: ['Arquitetura'],
    subject: 'Ajustar detalhe do gesso do forro da sala para esconder o trilho da cortina.',
    responsibles: ['MCAA'],
    status: 'Em Andamento',
    summary: 'O cliente solicitou que o trilho da cortina da sala de estar fique embutido no forro de gesso. É necessário revisar o detalhe do forro para criar um cortineiro iluminado.',
    priority: 'Medium',
    assignees: teamMembers.filter(m => m.company === 'MCAA').map(member => ({ member, status: 'Pendente' })),
    comments: [],
    origin: 'manual',
  },
  {
    id: 'ATA02-2',
    date: '2025-07-29',
    project: 'Reforma Apartamento 72',
    discipline: ['Estrutura', 'Arquitetura'],
    subject: 'Verificar possibilidade de remover o pilar no canto da sala.',
    responsibles: ['EST', 'MCAA'],
    status: 'Pendente',
    summary: 'Cliente questionou se o pilar no canto da sala é estrutural e se pode ser removido para ampliar o ambiente. Engenheiro de estruturas precisa analisar a planta e dar um parecer.',
    priority: 'High',
    assignees: teamMembers.filter(m => m.company === 'MCAA').map((member, index) => ({ member, status: index % 2 === 0 ? 'Concluído' : 'Pendente' })),
    comments: [],
    origin: 'manual',
  },
  {
    id: 'ATA03-1',
    date: '2025-08-01',
    project: 'Escritório Comercial Cyrela',
    discipline: ['Instalações', 'Elétrica'],
    subject: 'Definir pontos de lógica e elétrica para as estações de trabalho.',
    responsibles: ['Berton Engenharia'],
    status: 'Aberto',
    summary: 'Aguardando layout final da Cyrela para posicionar os pontos de rede, tomadas de piso e alimentação das estações de trabalho.',
    priority: 'High',
    assignees: teamMembers.filter(m => m.company === 'Berton Engenharia').map(member => ({ member, status: 'Pendente' })),
    comments: [],
    origin: 'ata',
  },
  {
    id: 'ARCH01',
    date: '2024-07-15',
    project: 'Edifício Vértice',
    discipline: ['Estrutura'],
    subject: 'Liberação da armação da viga de transição',
    responsibles: ['Berton Engenharia'],
    status: 'Arquivado',
    summary: 'Toda a armação foi conferida e liberada para concretagem. Nenhuma não conformidade encontrada.',
    priority: 'High',
    assignees: teamMembers.filter(m => m.company === 'Berton Engenharia').map(member => ({ member, status: 'Concluído' })),
    comments: [],
    origin: 'manual',
  },
  {
    id: 'ARCH02',
    date: '2024-07-18',
    project: 'Reforma Apartamento 72',
    discipline: ['Acabamentos', 'Pintura'],
    subject: 'Aprovação da cor final da sala de estar',
    responsibles: ['Juliana Palhuca'],
    status: 'Arquivado',
    summary: 'Cliente Ana Passos aprovou a cor "Céu de Inverno" (SW-1234) para a sala. Liberado para compra e execução.',
    priority: 'Medium',
    assignees: teamMembers.filter(m => m.id === 'TM04').map(member => ({ member, status: 'Concluído' })),
    comments: [],
    origin: 'manual',
  },
  {
    id: 'ARCH03',
    date: '2024-07-20',
    project: 'Escritório Comercial Cyrela',
    discipline: ['Instalações', 'Hidráulica'],
    subject: 'Teste de estanqueidade da rede de sprinklers',
    responsibles: ['Berton Engenharia'],
    status: 'Arquivado',
    summary: 'Teste realizado em toda a rede do 5º andar. Nenhuma fuga detectada. Relatório anexado ao sistema de qualidade.',
    priority: 'High',
    assignees: teamMembers.filter(m => m.id === 'TM05').map(member => ({ member, status: 'Concluído' })),
    comments: [],
    origin: 'manual',
  },
  {
    id: 'ARCH04',
    date: '2024-07-22',
    project: 'Flórida Magik',
    discipline: ['Paisagismo'],
    subject: 'Seleção de espécies para jardim da piscina',
    responsibles: ['MCAA'],
    status: 'Arquivado',
    summary: 'As espécies foram selecionadas em conjunto com o cliente e o projeto de paisagismo foi atualizado. Compra autorizada.',
    priority: 'Low',
    assignees: teamMembers.filter(m => m.company === 'MCAA').map(member => ({ member, status: 'Concluído' })),
    comments: [],
    origin: 'ata',
  },
];

export const atas: Ata[] = [
    {
        id: 'ATA-MANUAL-001',
        tenantId: 'berton-eng',
        date: '2024-07-29',
        project: 'Flórida Magik',
        discipline: ['Coordenação'],
        subject: 'Alinhamento de cronograma do Projeto Legal (PL)',
        responsibles: ['CYRELA PRODUTO', 'Berton Engenharia'],
        status: 'Concluído',
        contentOfficial: 'A emissão da revisão ARQ EP R00 deve ser mantida em 08/08 para não atrasar o PL. O desejo de adiantar a entrega do PL em 1 semana foi discutido, mas a data de 20/10 está mantida.',
        hasStrategicAnalysis: false,
        createdAt: '2024-07-29T10:00:00Z',
        createdBy: 'TM11',
    },
    {
        id: 'ATA-IA-001',
        tenantId: 'berton-eng',
        date: '2024-07-20',
        project: 'Escritório Comercial Cyrela',
        discipline: ['IA Gerado'],
        subject: 'Ata da Reunião: Layout das Estações de Trabalho',
        responsibles: ['Berton Engenharia', 'Cyrela'],
        status: 'Pendente',
        contentOfficial: 'A reunião discutiu a necessidade do layout finalizado das estações de trabalho para que a Berton possa prosseguir com o projeto de instalações elétricas e de dados. Foi definido que a Cyrela enviará o layout até 25/07. Uma nova tarefa foi criada no Logbook para rastrear esta pendência.',
        contentStrategic: 'Risco identificado: O prazo de 25/07 é apertado e pode impactar o início das instalações. Sugestão: Iniciar o projeto elétrico com um layout preliminar para adiantar o trabalho.',
        hasStrategicAnalysis: true,
        isGenerated: true,
        createdAt: '2024-07-20T15:00:00Z',
        createdBy: 'TM02',
        auditLog: {
            lastEditedBy: 'TM02',
            lastEditedAt: '2024-07-20T15:05:00Z'
        }
    },
    {
        id: 'ATA-TEST-001',
        tenantId: 'DEMO_CONSTRUTORA',
        date: new Date().toISOString(),
        project: 'Projeto Alpha (Demo)',
        discipline: ['Geral'],
        subject: 'Reunião de Kick-off (Demo)',
        responsibles: ['Admin Demo'],
        status: 'Concluído',
        contentOfficial: 'Este é o conteúdo oficial e público da ata de kick-off do projeto Alpha. Todas as partes concordaram com o cronograma inicial.',
        contentStrategic: 'Análise de risco interna: O cronograma apresentado é otimista. A fase de fundações pode atrasar devido à estação de chuvas. Recomendar plano de contingência.',
        hasStrategicAnalysis: true,
        isGenerated: true,
        createdAt: new Date().toISOString(),
        createdBy: 'DEV_MOCK_ID',
    },
    {
        id: 'ATA-TEST-002',
        tenantId: 'DEMO_CONSTRUTORA',
        date: new Date().toISOString(),
        project: 'Projeto Alpha (Demo)',
        discipline: ['Estrutura'],
        subject: 'Análise de Estrutura (Demo)',
        responsibles: ['Engenheiro Demo'],
        status: 'Pendente',
        contentOfficial: 'Foi discutida a necessidade de reforço na viga V-101. A decisão final ficou pendente de análise de custo.',
        contentStrategic: 'Oportunidade: A viga V-101 pode ser substituída por uma solução de viga mista, reduzindo o custo com aço e o tempo de escoramento.',
        hasStrategicAnalysis: true,
        isGenerated: true,
        createdAt: new Date().toISOString(),
        createdBy: 'DEV_MOCK_ID',
    }
];

const budgetItems: BudgetItem[] = [
  { id: 'BI01', code: '1.01', category: 'Demolição', description: 'Demolição de alvenaria para integração de ambientes', quantity: 1, unit: 'vb', unitPrice: 2500, totalPrice: 2500, supplier: 'Empreiteira Silva' },
  { id: 'BI02', code: '2.01', category: 'Elétrica', description: 'Ponto elétrico adicional para nova tomada', quantity: 5, unit: 'un', unitPrice: 150, totalPrice: 750, supplier: 'Eletro Service' },
  { id: 'BI03', code: '2.02', category: 'Elétrica', description: 'Instalação de novo quadro de disjuntores', quantity: 1, unit: 'un', unitPrice: 800, totalPrice: 800, supplier: 'Eletro Service' },
  { id: 'BI04', code: '3.01', category: 'Hidráulica', description: 'Ponto de água e esgoto para nova pia', quantity: 1, unit: 'un', unitPrice: 650, totalPrice: 650, supplier: 'Hidro Soluções' },
  { id: 'BI05', code: '4.01', category: 'Revestimentos', description: 'Porcelanato Metro White 10x20cm', quantity: 25, unit: 'm²', unitPrice: 120, totalPrice: 3000, supplier: 'Casa & Cia' },
  { id: 'BI06', code: '4.02', category: 'Revestimentos', description: 'Assentamento de porcelanato', quantity: 25, unit: 'm²', unitPrice: 80, totalPrice: 2000, supplier: 'Azulejista Freire' },
  { id: 'BI07', code: '5.01', category: 'Pintura', description: 'Pintura de paredes com tinta acrílica fosca', quantity: 80, unit: 'm²', unitPrice: 35, totalPrice: 2800, supplier: 'Pinturas & Arte' },
  { id: 'BI08', code: '6.01', category: 'Marcenaria', description: 'Armário de cozinha planejado em MDF', quantity: 1, unit: 'vb', unitPrice: 15000, totalPrice: 15000, supplier: 'Marcenaria Ideal' },
];

const morumbiBudgetItems: BudgetItem[] = [
  { id: 'MBI01', code: '1.0', category: 'Serviços Preliminares', description: 'Tapumes, proteção de áreas adjacentes e demolição de quiosques existentes', quantity: 1, unit: 'vb', unitPrice: 45000, totalPrice: 45000, supplier: 'Construtora XYZ' },
  { id: 'MBI02', code: '2.1', category: 'Pisos e Revestimentos', description: 'Piso em granito flameado para área de circulação', quantity: 250, unit: 'm²', unitPrice: 450, totalPrice: 112500, supplier: 'Marmoraria Pedra Bela' },
  { id: 'MBI03', code: '2.2', category: 'Pisos e Revestimentos', description: 'Revestimento de parede em painel cimentício', quantity: 80, unit: 'm²', unitPrice: 280, totalPrice: 22400, supplier: 'Decore & Cia' },
  { id: 'MBI04', code: '3.1', category: 'Instalações Elétricas', description: 'Pontos de força e lógica para 8 quiosques de alimentação', quantity: 8, unit: 'un', unitPrice: 3500, totalPrice: 28000, supplier: 'Eletro Alta Tensão' },
  { id: 'MBI05', code: '3.2', category: 'Instalações Elétricas', description: 'Iluminação de LED para área comum e de mesas', quantity: 1, unit: 'vb', unitPrice: 38000, totalPrice: 38000, supplier: 'Ilumina SP' },
  { id: 'MBI06', code: '4.1', category: 'Instalações Hidráulicas', description: 'Pontos de água e esgoto para 8 quiosques', quantity: 8, unit: 'un', unitPrice: 2200, totalPrice: 17600, supplier: 'Hidro Mestre' },
  { id: 'MBI07', code: '5.1', category: 'Forros e Drywall', description: 'Forro de gesso acartonado com sanca de iluminação', quantity: 300, unit: 'm²', unitPrice: 150, totalPrice: 45000, supplier: 'Gesso Rápido' },
  { id: 'MBI08', code: '6.1', category: 'Mobiliário', description: 'Conjuntos de mesas e cadeiras para 150 pessoas', quantity: 1, unit: 'vb', unitPrice: 75000, totalPrice: 75000, supplier: 'Móveis Design' },
  { id: 'MBI09', code: '7.1', category: 'Comunicação Visual', description: 'Sinalização e totens informativos', quantity: 1, unit: 'vb', unitPrice: 22000, totalPrice: 22000, supplier: 'Comunica' },
];

const morumbiRevisions: Revision[] = [
  { version: 'R00', date: '2024-06-15', author: 'Juliana Palhuca', status: 'Em Estudo', changes: ['Criação da versão inicial do orçamento.'] },
  { version: 'R01', date: '2024-07-02', author: 'Marcelo Valero', status: 'Revisado', changes: ['Ajuste no custo do piso em granito.', 'Adição de verba para comunicação visual.'] },
  { version: 'R02', date: '2024-07-20', author: 'Marcelo Valero', status: 'Fechado', changes: ['Aprovação final do cliente.', 'Alteração do status para "Fechado".'] },
];

const morumbiTotal = morumbiBudgetItems.reduce((acc, item) => acc + item.totalPrice, 0);


export const budgets: Budget[] = [
  {
    id: 'BUD01',
    projectName: 'Reforma Apartamento 72',
    projectType: 'Reforma de Apartamento',
    clients: ['Ana Carolina Passos'],
    responsibleOffice: 'Berton Engenharia',
    architect: 'Juliana Palhuca',
    address: 'Rua das Flores, 123, Apto 72',
    revisionDate: '2024-07-30',
    version: 'R01',
    status: 'Em Estudo',
    items: budgetItems,
    total: budgetItems.reduce((acc, item) => acc + item.totalPrice, 0),
    area: 85,
    revisions: [
      { version: 'R00', date: '2024-07-28', author: 'Juliana Palhuca', status: 'Em Estudo', changes: ['Versão inicial com base no levantamento.'] },
      { version: 'R01', date: '2024-07-30', author: 'Juliana Palhuca', status: 'Em Estudo', changes: ['Inclusão de marcenaria e alteração do revestimento da cozinha.'] },
    ]
  },
  {
    id: 'BUD02',
    projectName: 'Escritório Comercial Cyrela',
    projectType: 'Reforma Comercial',
    clients: ['Cyrela Produto'],
    responsibleOffice: 'Berton Engenharia',
    architect: 'MCAA',
    address: 'Av. Faria Lima, 4500',
    revisionDate: '2024-07-25',
    version: 'R00',
    status: 'Fechado',
    items: [],
    total: 150000,
    area: 200,
    revisions: [
      { version: 'R00', date: '2024-07-25', author: 'Marcelo Valero', status: 'Fechado', changes: ['Versão única aprovada.'] }
    ]
  },
  {
    id: 'BUD03',
    projectName: 'Praça de Alimentação Morumbi',
    projectType: 'Reforma Comercial (Shopping)',
    clients: ['Morumbi Shopping'],
    responsibleOffice: 'Berton Engenharia',
    architect: 'MCAA',
    address: 'Av. Roque Petroni Júnior, 1089 - Jardim das Acácias, São Paulo - SP',
    revisionDate: '2024-07-20',
    version: 'R02',
    status: 'Fechado',
    items: morumbiBudgetItems,
    total: morumbiTotal,
    area: 300,
    revisions: morumbiRevisions,
  },
];

export const aiIntegrations: AIIntegration[] = [
  {
    id: 'ai-01',
    name: 'Processador de Atas',
    description: 'Analisa transcrições de reuniões e extrai automaticamente decisões, tarefas e pendências, gerando um rascunho de ata técnica.',
    type: 'IA Analítica',
    category: 'Análise',
    accessMethod: 'sdk',
    status: 'Ativa',
    config: { model: 'googleai/gemini-1.5-pro' },
    notes: 'Utiliza o Genkit com o modelo Gemini 1.5 Pro para análise de texto e vídeo.'
  },
  {
    id: 'ai-02',
    name: 'Berta Chatbot',
    description: 'Assistente conversacional para auxiliar os usuários a navegar e utilizar as funcionalidades do sistema Berton.',
    type: 'IA Generativa',
    category: 'Geração de texto',
    accessMethod: 'sdk',
    status: 'Ativa',
    config: { model: 'googleai/gemini-2.5-flash' },
    notes: 'Responde a perguntas gerais e a dúvidas contextuais baseadas em screenshots da tela.'
  },
  {
    id: 'ai-03',
    name: 'Serviço de E-mail Resend',
    description: 'API externa para o envio de e-mails transacionais, como propostas comerciais e notificações.',
    type: 'API Externa',
    category: 'Orquestração',
    accessMethod: 'api',
    status: 'Ativa',
    config: { endpoint: 'https://api.resend.com' },
    notes: 'A chave de API é gerenciada via variáveis de ambiente no servidor.'
  }
];

export const financialProjects: FinancialProject[] = [
  {
    id: 'FP01',
    name: 'Reforma Apartamento 72',
    totalRevenue: 35000,
    budgetedCost: 28000,
    actualCost: 27500,
    profit: 7500,
    margin: (7500 / 35000) * 100,
  },
  {
    id: 'FP02',
    name: 'Escritório Comercial Cyrela',
    totalRevenue: 250000,
    budgetedCost: 200000,
    actualCost: 215000,
    profit: 35000,
    margin: (35000 / 250000) * 100,
  },
  {
    id: 'FP03',
    name: 'Flórida Magik',
    totalRevenue: 1200000,
    budgetedCost: 950000,
    actualCost: 1050000,
    profit: 150000,
    margin: (150000 / 1200000) * 100,
  },
    {
    id: 'FP04',
    name: 'Loja Conceito',
    totalRevenue: 80000,
    budgetedCost: 75000,
    actualCost: 82000,
    profit: -2000,
    margin: (-2000 / 80000) * 100,
  },
];

export const cashFlowData: CashFlowData[] = [
  { month: 'Jan', revenue: 45000, costs: 32000 },
  { month: 'Fev', revenue: 68000, costs: 51000 },
  { month: 'Mar', revenue: 110000, costs: 85000 },
  { month: 'Abr', revenue: 95000, costs: 78000 },
  { month: 'Mai', revenue: 130000, costs: 95000 },
  { month: 'Jun', revenue: 150000, costs: 110000 },
];

export const costCategories: CostCategory[] = [
  { name: 'Mão de Obra', value: 450000 },
  { name: 'Materiais', value: 300000 },
  { name: 'Subcontratados', value: 250000 },
  { name: 'Equipamentos', value: 150000 },
  { name: 'Administrativo', value: 100000 },
];

export const accountEntries: AccountEntry[] = [
  { id: 'AE01', description: 'Pagamento Fornecedor de Aço', dueDate: '2024-08-15', amount: 25000, type: 'Payable', status: 'Pending' },
  { id: 'AE02', description: 'Recebimento Parcela #3 - Cliente Cyrela', dueDate: '2024-08-20', amount: 75000, type: 'Receivable', status: 'Pending' },
  { id: 'AE03', description: 'Aluguel de Equipamento (Betoneira)', dueDate: '2024-08-01', amount: 1500, type: 'Payable', status: 'Paid' },
  { id: 'AE04', description: 'Nota Fiscal - Cimento', dueDate: '2024-07-25', amount: 8000, type: 'Payable', status: 'Overdue' },
  { id: 'AE05', description: 'Adiantamento - Marcenaria Ideal', dueDate: '2024-08-10', amount: 7500, type: 'Payable', status: 'Pending' },
  { id: 'AE06', description: 'Recebimento Medição - Obra Apartamento 72', dueDate: '2024-07-30', amount: 12000, type: 'Receivable', status: 'Received' },
];

export const disciplines: DisciplineInfo[] = [
    { id: 'AC', name: 'Ar Condicionado', color: 'hsl(180, 50%, 60%)' },
    { id: 'ANC', name: 'Ancoragem', color: 'hsl(300, 50%, 50%)' },
    { id: 'AQS', name: 'Aquecimento Solar', color: 'hsl(45, 100%, 50%)'},
    { id: 'ARQ', name: 'Arquitetura', color: 'hsl(262 82% 57%)' },
    { id: 'ARM', name: 'Armações', color: 'hsl(220, 15%, 60%)' },
    { id: 'ASP', name: 'Aspiração Central', color: 'hsl(240, 50%, 60%)' },
    { id: 'AUT', name: 'Automação', color: 'hsl(270, 60%, 70%)' },
    { id: 'BOM', name: 'Bombeiros', color: 'hsl(0, 70%, 50%)' },
    { id: 'CLI', name: 'Cliente', color: 'hsl(250, 70%, 65%)' },
    { id: 'DEC', name: 'Decoração', color: 'hsl(330, 80%, 70%)' },
    { id: 'ELE', name: 'Elétrica', color: 'hsl(0 80% 50%)' },
    { id: 'ELEV', name: 'Elevador', color: 'hsl(260 40% 70%)' },
    { id: 'ESQ', name: 'Esquadrias', color: 'hsl(180 50% 60%)' },
    { id: 'EST', name: 'Estrutura', color: 'hsl(30 90% 55%)' },
    { id: 'EXA', name: 'Exaustão, A.C. & Pressurização', color: 'hsl(30 80% 80%)' },
    { id: 'FUND', name: 'Fundação', color: 'hsl(30 90% 55%)' },
    { id: 'HID', name: 'Hidráulica', color: 'hsl(210 80% 60%)' },
    { id: 'IMP', name: 'Impermeabilização', color: 'hsl(200, 40%, 50%)' },
    { id: 'PAIS', name: 'Paisagismo', color: 'hsl(120 60% 40%)' },
    { id: 'PIS', name: 'Piscinas e Espelhos D\'água', color: 'hsl(190, 70%, 50%)' },
    { id: 'PRES', name: 'Pressurização', color: 'hsl(200, 70%, 70%)' },
    { id: 'RGF', name: 'Representação Gráfica', color: 'hsl(25 80% 60%)' },
    { id: 'SEG', name: 'Segurança', color: 'hsl(60, 80%, 50%)' },
    { id: 'SIST', name: 'Sistema', color: 'hsl(100 40% 70%)' },
    { id: 'TER', name: 'Terraplenagem', color: 'hsl(30, 30%, 40%)' },
    { id: 'VED', name: 'Vedações', color: 'hsl(200 70% 70%)' },
];

export const checklists: Checklist[] = [];

export const assessmentResults: AssessmentResult[] = [
    {
        userId: 'TM02',
        testType: 'Big Five',
        completedAt: '2024-07-20T10:00:00Z',
        scores: [
            { subject: 'Abertura', score: 4.2, fullMark: 5 },
            { subject: 'Consciência', score: 3.8, fullMark: 5 },
            { subject: 'Extroversão', score: 3.5, fullMark: 5 },
            { subject: 'Amabilidade', score: 4.5, fullMark: 5 },
            { subject: 'Neuroticismo', score: 1.8, fullMark: 5 },
        ]
    }
];

export const goNoGoQuestions: { category: GoNoGoCategory; question: string }[] = [
  { category: 'Capacidade Técnica', question: 'Temos o maquinário e mão de obra especializada disponível para este escopo?' },
  { category: 'Saúde Financeira', question: 'O fluxo de pagamento do cliente é compatível com nossos custos de mobilização?' },
  { category: 'Relação Estratégica', question: 'Este cliente é recorrente ou abre portas para novos mercados?' },
  { category: 'Prazo e Logística', question: 'O cronograma da obra é realista perante as condições do local?' },
  { category: 'Concorrência', question: 'Quantos players estão na disputa? Temos diferencial competitivo real?' },
];

export const commercialProposals: CommercialProposal[] = [
    { id: 'PROP001', projectName: 'Nova Sede Corporativa', client: 'Empresa X', status: 'Em Elaboração', value: 2500000, createdAt: '2024-07-01', validityDate: '2024-08-30', discipline: 'Gerenciamento de Obra', scope: standardScopes['Gerenciamento de Obra'] },
    { id: 'PROP002', projectName: 'Retrofit de Fachada', client: 'Condomínio Central', status: 'Enviada', value: 750000, createdAt: '2024-06-25', validityDate: '2024-07-25', discipline: 'Arquitetura', scope: standardScopes['Arquitetura'] },
    { id: 'PROP003', projectName: 'Construção de Galpão Logístico', client: 'Logística Total', status: 'Em Negociação', value: 5000000, createdAt: '2024-06-15', validityDate: '2024-07-15', discipline: 'Estrutural', scope: standardScopes['Estrutural'] },
    { id: 'PROP004', projectName: 'Reforma de Escritório', client: 'Startup Inovadora', status: 'Ganha', value: 300000, createdAt: '2024-05-20', discipline: 'Elétrica', scope: standardScopes['Elétrica'] },
    { id: 'PROP005', projectName: 'Planta Industrial', client: 'Indústria Pesada S.A.', status: 'Perdida', value: 15000000, createdAt: '2024-05-10', discipline: 'Gerenciamento de Obra', scope: standardScopes['Gerenciamento de Obra'] },
];

export const partners: Partner[] = [
  { id: 'P001', name: 'MCAA Arquitetos', cnpj: '12.345.678/0001-99', type: 'Projetista', homologationStatus: 'Homologado', documents: { contratoSocial: true, certidoes: true, portfolio: true } },
  { id: 'P002', name: 'Hidro Soluções Engenharia', cnpj: '98.765.432/0001-11', type: 'Fornecedor', homologationStatus: 'Em Análise', documents: { contratoSocial: true, certidoes: false, portfolio: false } },
  { id: 'P003', name: 'Cyrela', cnpj: '55.444.333/0001-22', type: 'Cliente', homologationStatus: 'Homologado', documents: { contratoSocial: true, certidoes: true, portfolio: true } },
  { id: 'P004', name: 'Pinturas & Arte Ltda', cnpj: '11.222.333/0001-44', type: 'Fornecedor', homologationStatus: 'Suspenso', documents: { contratoSocial: true, certidoes: true, portfolio: true } },
];
