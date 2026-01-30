import type { LogEntry, TeamMember, Task, Comment, UserRole, Ata, RenovationStage, Budget, AIIntegration, FinancialProject, CashFlowData, CostCategory, AccountEntry, Competency, Objective, DevelopmentPoint, DisciplineInfo, Checklist } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getAvatar = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return {
    url: img?.imageUrl ?? "https://picsum.photos/seed/default/100/100",
    hint: img?.imageHint ?? "person"
  }
}

const elkeCompetencies: Competency[] = [
  { name: 'Comunicação', score: 4, description: 'Comunicação clara e eficaz com stakeholders.' },
  { name: 'Liderança', score: 3, description: 'Capacidade de liderar e motivar a equipe do projeto.' },
  { name: 'Resolução de Problemas', score: 5, description: 'Excelente na identificação e resolução de problemas complexos.' },
  { name: 'Gestão de Projetos', score: 4, description: 'Forte conhecimento em metodologias e ferramentas de GP.' },
  { name: 'Visão de Negócio', score: 2, description: 'Necessita desenvolver uma maior compreensão do impacto do projeto no negócio.' },
  { name: 'Adaptabilidade', score: 4, description: 'Adapta-se bem a mudanças e novos desafios.' },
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


export const teamMembers: TeamMember[] = [
  { id: 'TM11', name: 'Elke Bochniak', email: 'elke.b@berton.eng.br', avatarUrl: getAvatar('avatar-elke').url, avatarHint: getAvatar('avatar-elke').hint, function: 'Gestora de Projeto', discipline: 'Coordenação', company: 'Berton Engenharia', status: 'Active', role: 'Gestor de Projetos', whatsapp: '55119999999907', competencies: elkeCompetencies, objectives: elkeObjectives, developmentPlan: elkeDevelopmentPlan },
  { id: 'TM02', name: 'Marcelo Valero', email: 'marcelo.v@berton.eng.br', avatarUrl: getAvatar('avatar-2').url, avatarHint: getAvatar('avatar-2').hint, function: 'Coordenador', discipline: 'Coordenação', company: 'Berton Engenharia', status: 'Active', role: 'Admin', whatsapp: '5511999999901' },
  { id: 'TM03', name: 'Ana Carolina Passos', email: 'ana.p@cyrela.com.br', avatarUrl: getAvatar('avatar-3').url, avatarHint: getAvatar('avatar-3').hint, function: 'Product Lead', discipline: 'Cliente', company: 'Cyrela Produto', status: 'Active', role: 'Projetos', whatsapp: '5511999999902' },
  { id: 'TM04', name: 'Juliana Palhuca', email: 'juliana.p@mcaa.com.br', avatarUrl: getAvatar('avatar-4').url, avatarHint: getAvatar('avatar-4').hint, function: 'Lead Architect', discipline: 'Arquitetura', company: 'MCAA', status: 'Active', role: 'Gestor de Projetos', whatsapp: '5511999999903' },
  { id: 'TM05', name: 'Thais Mouco', email: 'thais.m@berton.eng.br', avatarUrl: getAvatar('avatar-5').url, avatarHint: getAvatar('avatar-5').hint, function: 'Coordenador de Obra', discipline: 'Coordenação', company: 'Berton Engenharia', status: 'Active', role: 'Gestor de Obra', whatsapp: '5511999999904' },
  { id: 'TM06', name: 'Berton Engenharia', email: 'contato@berton.eng.br', avatarUrl: getAvatar('avatar-6').url, avatarHint: getAvatar('avatar-6').hint, function: 'Contractor', discipline: 'Coordenação', company: 'Berton', status: 'Active', role: 'Admin' },
  { id: 'TM07', name: 'Cyrela Produto', email: 'produto@cyrela.com.br', avatarUrl: getAvatar('avatar-2').url, avatarHint: getAvatar('avatar-2').hint, function: 'Client', discipline: 'Cliente', company: 'Cyrela', status: 'Active', role: 'Projetos' },
  { id: 'TM08', name: 'MCAA', email: 'contato@mcaa.com.br', avatarUrl: getAvatar('avatar-1').url, avatarHint: getAvatar('avatar-1').hint, function: 'Architect', discipline: 'Arquitetura', company: 'MCAA', status: 'Active', role: 'Projetos' },
  { id: 'TM09', name: 'Julia Oliveira', email: 'julia.o@cyrela.com.br', avatarUrl: getAvatar('avatar-3').url, avatarHint: getAvatar('avatar-3').hint, function: 'Stakeholder', discipline: 'Cliente', company: 'Cyrela Produto', status: 'Active', role: 'Obra', whatsapp: '5511999999905' },
  { id: 'TM10', name: 'Caio Bruzetti', email: 'caio.b@cyrela.com.br', avatarUrl: getAvatar('avatar-4').url, avatarHint: getAvatar('avatar-4').hint, function: 'Stakeholder', discipline: 'Cliente', company: 'Cyrela Projeto', status: 'Active', role: 'Obra', whatsapp: '5511999999906' },
];

export const logEntries: LogEntry[] = [
  { id: 'L001', date: '2024-07-22', project: 'Project Phoenix', discipline: 'Engineering', responsible: 'Marcelo Valero', type: 'Decision', status: 'Done', observations: 'Database schema finalized.' },
  { id: 'L002', date: '2024-07-22', project: 'Project Phoenix', discipline: 'Management', responsible: 'Marcelo Valero', type: 'Meeting', status: 'Done', observations: 'Sprint planning meeting.' },
  { id: 'L003', date: '2024-07-23', project: 'Project Apollo', discipline: 'Design', responsible: 'Charlie Brown', type: 'Action', status: 'In Progress', observations: 'Create new wireframes for user dashboard.' },
  { id: 'L004', date: '2024-07-24', project: 'Project Phoenix', discipline: 'QA', responsible: 'Diana Prince', type: 'Occurrence', status: 'Open', observations: 'Critical bug found in authentication flow.' },
  { id: 'L005', date: '2024-07-25', project: 'Project Apollo', discipline: 'Engineering', responsible: 'Marcelo Valero', type: 'Action', status: 'Open', observations: 'Implement new API endpoint for user profiles.' },
  { id: 'L006', date: '2024-06-15', project: 'Project Phoenix', discipline: 'Engineering', responsible: 'Marcelo Valero', type: 'Decision', status: 'Done', observations: 'Adopted new caching strategy.' },
  { id: 'L007', date: '2024-06-20', project: 'Project Apollo', discipline: 'Management', responsible: 'Marcelo Valero', type: 'Meeting', status: 'Done', observations: 'Mid-sprint review.' },
  { id: 'L008', date: '2024-05-30', project: 'Project Phoenix', discipline: 'Design', responsible: 'Charlie Brown', type: 'Action', status: 'Done', observations: 'Finalized color palette.' },
];

export const comments: Comment[] = [
    { id: 'CM01', author: teamMembers[1], date: '2024-07-28', text: 'This looks great! Just one question, should we add analytics tracking for this feature?' },
    { id: 'CM02', author: teamMembers[0], date: '2024-07-28', text: 'Good point @Charlie. Yes, let\'s add that to the requirements.' },
    { id: 'CM03', author: teamMembers[0], date: '2024-07-29', text: 'I can pick that up. I will create a sub-task for it.' },
];


export const tasks: Task[] = [
  { 
    id: 'TSK01',
    title: 'Início desenvolvimento Cronograma',
    status: 'Done',
    priority: 'High',
    discipline: 'Coordenação',
    responsible: 'Berton Engenharia',
    dueDate: '2025-07-04',
    project: 'Flórida Magik',
    assignees: [teamMembers[4]],
    comments: [],
    description: 'Detailed description for task TSK01 about starting the schedule development.'
  },
  { 
    id: 'TSK02',
    title: 'Cronograma validado por CYR PRD',
    status: 'Done',
    priority: 'High',
    discipline: 'Cliente',
    responsible: 'Cyrela Produto',
    dueDate: '2025-07-07',
    project: 'Flórida Magik',
    assignees: [teamMembers[5]],
    comments: [],
    description: 'Detailed description for task TSK02 about schedule validation.'
  },
  { 
    id: 'TSK03',
    title: 'Desenvolver a tela de autenticação',
    status: 'In Progress',
    priority: 'High',
    discipline: 'Engineering',
    responsible: 'Marcelo Valero',
    dueDate: '2024-08-15',
    project: 'Project Phoenix',
    assignees: [teamMembers[0], teamMembers[1]],
    comments: comments,
    description: 'Criar a interface e a lógica de backend para o login e registro de usuários. Incluir validação de formulário e integração com Firebase Auth.'
  },
  { 
    id: 'TSK04',
    title: 'Publicado cronograma R00',
    status: 'Done',
    priority: 'Medium',
    discipline: 'Coordenação',
    responsible: 'Berton Engenharia',
    dueDate: '2025-07-15',
    project: 'Flórida Magik',
    assignees: [teamMembers[4]],
    comments: [],
    description: 'Detailed description for task TSK04.'
  },
  {
    id: 'TSK05',
    title: 'Testar fluxo de checkout',
    status: 'Open',
    priority: 'Medium',
    discipline: 'QA',
    responsible: 'Diana Prince',
    dueDate: '2024-08-20',
    project: 'Project Apollo',
    assignees: [teamMembers[2]],
    comments: [],
    description: 'Realizar testes end-to-end no fluxo de checkout, cobrindo diferentes cenários de pagamento e falha.'
  },
  {
    id: 'TSK06',
    title: 'Pesquisa de mercado para nova feature',
    status: 'Open',
    priority: 'Low',
    discipline: 'Management',
    responsible: 'Marcelo Valero',
    dueDate: '2024-09-01',
    project: 'Project Phoenix',
    assignees: [teamMembers[0]],
    comments: [],
    description: 'Analisar concorrentes e coletar feedback de usuários para a nova funcionalidade de relatórios.'
  }
];


export const atas: Ata[] = [
  {
    id: 'ATA01-1',
    date: '29/07/25',
    discipline: 'COORDENAÇÃO',
    subject: 'Informada que a emissão ARQ EP R00 de embasamento deve ser mantida em 08/08 pois não poderá ocorrer atraso na entrega do PL (previsto para 20/10/25);',
    responsibles: ['CYRELA PRODUTO'],
    status: 'Informativo',
  },
  {
    id: 'ATA01-2',
    date: '29/07/25',
    discipline: 'COORDENAÇÃO',
    subject: 'Informado desejo interno de adiantar 1 semana a entrega do Projeto Legal. PRD informou que a data de 20/10 está mantida;',
    responsibles: ['CYRELA PRODUTO'],
    status: 'Informativo',
  },
  {
    id: 'ATA01-3',
    date: '29/07/25',
    discipline: 'COORDENAÇÃO',
    subject: 'Informado que PRJ contratará o projeto de irrigação após definição das floreiras; Após validação do custo, as floreiras previstas na fachada serão confirmadas;',
    responsibles: ['BERTON ENGENHARIA', 'CYRELA PRODUTO'],
    status: 'Informativo',
  },
  {
    id: 'ATA01-4',
    date: '29/07/25',
    discipline: 'COORDENAÇÃO',
    subject: 'Conforme informação de PRJ, o projeto de caixilho, impermeabilização e acústica está em fase de concorrência;',
    responsibles: ['BERTON ENGENHARIA'],
    status: 'Informativo',
  },
   {
    id: 'ATA01-5',
    date: '29/07/25',
    discipline: 'COORDENAÇÃO',
    subject: 'BERTON acompanhará junto à PRJ a definição do prazo de entrega dos projetos de esquadria, para garantir o atendimento da obra;',
    responsibles: ['BERTON ENGENHARIA'],
    status: 'Informativo',
  },
];


export const renovationStages: RenovationStage[] = [
  {
    id: 'stage-1',
    title: 'Fase 1: Demolição e Preparação',
    description: 'Remoção de revestimentos, paredes e preparação do local para as novas instalações.',
    materials: [
      { id: 'm1-1', name: 'Sacos de entulho (50 un.)', done: true },
      { id: 'm1-2', name: 'Equipamentos de Proteção Individual (EPIs)', done: true },
      { id: 'm1-3', name: 'Lona plástica para proteção de piso/móveis', done: false },
    ],
    processes: [
      { id: 'p1-1', name: 'Proteger áreas adjacentes', done: true },
      { id: 'p1-2', name: 'Demolir parede entre cozinha e sala', done: true },
      { id: 'p1-3', name: 'Remover revestimento cerâmico do piso e paredes', done: false },
      { id: 'p1-4', name: 'Retirar entulho', done: false },
    ],
    clientUpdate: {
      photoUrl: getAvatar('renovation-1').url,
      photoHint: getAvatar('renovation-1').hint,
      notes: 'Demolição concluída! O espaço já parece muito maior. Próximo passo é o início das instalações elétricas.',
    },
  },
  {
    id: 'stage-2',
    title: 'Fase 2: Instalações Elétricas e Hidráulicas',
    description: 'Passagem de nova fiação, instalação de pontos de água e esgoto conforme novo layout.',
     materials: [
      { id: 'm2-1', name: 'Conduítes e caixas de passagem', done: true },
      { id: 'm2-2', name: 'Fiação elétrica (2.5mm e 4mm)', done: true },
      { id: 'm2-3', name: 'Tubulação de PVC para esgoto', done: true },
      { id: 'm2-4', name: 'Tubulação de PPR para água quente/fria', done: false },
    ],
    processes: [
      { id: 'p2-1', name: 'Marcar novos pontos elétricos e hidráulicos', done: true },
      { id: 'p2-2', name: 'Rasgar paredes para passagem de tubulação', done: true },
      { id: 'p2-3', name: 'Instalar conduítes e caixas', done: true },
      { id: 'p2-4', name: 'Passar fiação elétrica', done: false },
      { id: 'p2-5', name: 'Montar tubulação de esgoto', done: false },
    ],
  },
   {
    id: 'stage-3',
    title: 'Fase 3: Acabamentos',
    description: 'Aplicação de revestimentos, pintura e instalação de louças e metais.',
     materials: [
      { id: 'm3-1', name: 'Porcelanato para piso (30m²)', done: true },
      { id: 'm3-2', name: 'Revestimento para parede da cozinha (15m²)', done: true },
      { id: 'm3-3', name: 'Argamassa e rejunte', done: false },
      { id: 'm3-4', name: 'Tinta acrílica branca (18L)', done: false },
      { id: 'm3-5', name: 'Torneira da cozinha', done: false },
    ],
    processes: [
      { id: 'p3-1', name: 'Regularizar contrapiso e paredes', done: false },
      { id: 'p3-2', name: 'Assentar porcelanato do piso', done: false },
      { id: 'p3-3', name: 'Assentar revestimento da parede', done: false },
      { id: 'p3-4', name: 'Lixar e pintar paredes e teto (1ª demão)', done: false },
    ],
  },
];

const budgetItems = [
  { id: 'BI01', code: '1.01', category: 'Demolição', description: 'Demolição de alvenaria para integração de ambientes', quantity: 1, unit: 'vb', unitPrice: 2500, totalPrice: 2500, supplier: 'Empreiteira Silva' },
  { id: 'BI02', code: '2.01', category: 'Elétrica', description: 'Ponto elétrico adicional para nova tomada', quantity: 5, unit: 'un', unitPrice: 150, totalPrice: 750, supplier: 'Eletro Service' },
  { id: 'BI03', code: '2.02', category: 'Elétrica', description: 'Instalação de novo quadro de disjuntores', quantity: 1, unit: 'un', unitPrice: 800, totalPrice: 800, supplier: 'Eletro Service' },
  { id: 'BI04', code: '3.01', category: 'Hidráulica', description: 'Ponto de água e esgoto para nova pia', quantity: 1, unit: 'un', unitPrice: 650, totalPrice: 650, supplier: 'Hidro Soluções' },
  { id: 'BI05', code: '4.01', category: 'Revestimentos', description: 'Porcelanato Metro White 10x20cm', quantity: 25, unit: 'm²', unitPrice: 120, totalPrice: 3000, supplier: 'Casa & Cia' },
  { id: 'BI06', code: '4.02', category: 'Revestimentos', description: 'Assentamento de porcelanato', quantity: 25, unit: 'm²', unitPrice: 80, totalPrice: 2000, supplier: 'Azulejista Freire' },
  { id: 'BI07', code: '5.01', category: 'Pintura', description: 'Pintura de paredes com tinta acrílica fosca', quantity: 80, unit: 'm²', unitPrice: 35, totalPrice: 2800, supplier: 'Pinturas & Arte' },
  { id: 'BI08', code: '6.01', category: 'Marcenaria', description: 'Armário de cozinha planejado em MDF', quantity: 1, unit: 'vb', unitPrice: 15000, totalPrice: 15000, supplier: 'Marcenaria Ideal' },
];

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
    total: budgetItems.reduce((acc, item) => acc + item.totalPrice, 0)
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
    total: 150000
  },
];

export const aiIntegrations: AIIntegration[] = [
  {
    id: 'ai-01',
    name: 'Genkit Transcription',
    description: 'Handles audio transcription via Genkit and Google AI.',
    type: 'transcription',
    accessMethod: 'sdk',
    status: 'active',
    config: { model: 'gemini-2.5-flash-preview-tts' },
    notes: 'Internal SDK call, no external API key needed in this UI.'
  },
  {
    id: 'ai-02',
    name: 'Berta Chatbot',
    description: 'The main conversational AI for the Berton system.',
    type: 'chatbot',
    accessMethod: 'sdk',
    status: 'active',
    config: { model: 'gemini-2.5-flash' },
    notes: 'Handles general chat and contextual questions about screenshots.'
  },
  {
    id: 'ai-03',
    name: 'Email Generation',
    description: 'Generates professional emails from task descriptions.',
    type: 'summary',
    accessMethod: 'sdk',
    status: 'inactive',
    config: { model: 'gemini-2.5-flash' },
    notes: 'Uses a structured prompt to create email drafts.'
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
  { id: 'RGF', name: 'Representação Gráfica', color: 'hsl(25 80% 60%)' },
  { id: 'ARQ', name: 'Arquitetura', color: 'hsl(210 80% 60%)' },
  { id: 'EST', name: 'Estrutura', color: 'hsl(0 80% 50%)' },
  { id: 'HID', name: 'Hidráulica', color: 'hsl(120 60% 40%)' },
  { id: 'ELE', name: 'Elétrica', color: 'hsl(90 50% 70%)' },
  { id: 'SIST', name: 'Sistema', color: 'hsl(100 40% 70%)' },
  { id: 'FUND', name: 'Fundação', color: 'hsl(30 90% 55%)' },
  { id: 'EXA', name: 'Exaustão, A.C. & Pressurização', color: 'hsl(30 80% 80%)' },
  { id: 'ELEV', name: 'Elevador', color: 'hsl(260 40% 70%)' },
  { id: 'VED', name: 'Vedação', color: 'hsl(200 70% 70%)' },
  { id: 'INC', name: 'Bombeiro', color: 'hsl(25 80% 80%)' },
  { id: 'PAIS', name: 'Paisagismo', color: 'hsl(330 40% 70%)' },
  { id: 'ESQ', name: 'Esquadrias', color: 'hsl(180 50% 60%)' },
];

export const checklists: Checklist[] = [
  {
    id: 'CHK-RGF',
    disciplineId: 'RGF',
    name: 'Checklist de Representação Gráfica',
    items: [
      { id: 'RGF-01', text: 'Verificar se a nomenclatura dos arquivos está de acordo com o padrão adotado no projeto.', checked: false },
      { id: 'RGF-02', text: 'Conferir se o PDF está completo com todas as informações.', checked: false },
      { id: 'RGF-03', text: 'Conferir se todas as espessuras e escalas de linha estão representadas corretamente no PDF.', checked: false },
      { id: 'RGF-04', text: 'Verificar se o carimbo padrão da construtora foi preenchido.', checked: false },
      { id: 'RGF-05', text: 'Verificar se foram cotados todos os ambientes (osso), exceto unidades com layout.', checked: false },
      { id: 'RGF-06', text: 'Verificar se foram representados os eixos estruturais e de amarração (no mínimo dois em cada eixo X1, X2 e Y1, Y2).', checked: false },
      { id: 'RGF-07', text: 'Verificar se foram indicados os eixos de simetria da torre.', checked: false },
      { id: 'RGF-08', text: 'Verificar se foram representadas as indicações dos códigos de todos os elementos arquitetônicos (soleiras, pingadeiras, painéis shaft, bancadas, etc.).', checked: false },
      { id: 'RGF-09', text: 'Verificar se foram inseridas a planta-chave e corte de níveis gerais das torres (conforme implantação).', checked: false },
      { id: 'RGF-10', text: 'Inserir as notas Padrão e indicar atendimento às Normas de Desempenho.', checked: false },
      { id: 'RGF-11', text: 'Indicar o assunto e escala para cada desenho da prancha.', checked: false },
    ],
  },
  {
    id: 'CHK-ARQ',
    disciplineId: 'ARQ',
    name: 'Checklist de Arquitetura',
    items: [
      { id: 'ARQ-01', text: 'Verificar caderno de diretrizes da Think cadastrado no gerenciador de arquivos.', checked: false },
      { id: 'ARQ-02', text: 'Indicar a dimensão dos vãos dos caixilhos e portas.', checked: false },
      { id: 'ARQ-03', text: 'Confirmar se todas as chamadas de detalhes nas plantas correspondem ao detalhado no projeto.', checked: false },
      { id: 'ARQ-04', text: 'Verificar cortes em pelo menos dois sentidos em regiões de escadas de emergência, prumada de elevadores e terraço, do embasamento ao ático.', checked: false },
      { id: 'ARQ-05', text: 'Classificar os caixilhos (dimensões e tipologias). Quantificar e apresentar as vistas conforme mapa de caixilhos (preencher planilha da Construtora).', checked: false },
      { id: 'ARQ-06', text: 'Verificar vagas de acordo com projeto Legal', checked: false },
      { id: 'ARQ-07', text: 'Representar as indicações dos códigos em planta e preencher a planilha da Construtora (madeira, vidro, ferro, PCF, guarda-corpo, corrimão).', checked: false },
      { id: 'ARQ-08', text: 'Indicar os níveis do PO= piso osso / PA= piso acabado para todos os ambientes. Confirmar detalhe do contrapiso com Construtora.', checked: false },
      { id: 'ARQ-09', text: 'Comparar acabamentos do projeto com Memorial Descritivo de Obra.', checked: false },
      { id: 'ARQ-10', text: 'Indicar a altura piso-teto (PD) e área de todos os ambientes com forro', checked: false },
      { id: 'ARQ-11', text: 'Para espessura de acabamentos de paredes de alvenarias: pintura sobre gesso = 1,0cm / cerâmica = 2,5cm / emboço = 4,0cm', checked: false },
      { id: 'ARQ-12', text: 'Para espessura de acabamentos de paredes de drywall: cerâmica = 1,5cm', checked: false },
      { id: 'ARQ-13', text: 'Representar as indicações dos acabamentos nos pavimentos Tipo (Tag\'s de piso / parede / teto / rodapé ou tabela de acabamentos).', checked: false },
      { id: 'ARQ-14', text: 'Foram representados em 1 apartamento de cada tipologia os layouts em todos os ambientes, de acordo com o definido por Produtos/Incorporação?', checked: false },
      { id: 'ARQ-15', text: 'Foram representados e indicados os cortes parciais do pavimento (transversal e longitudinal) passando obrigatoriamente pela escada, prumadas dos elevadores e terraço.', checked: false },
      { id: 'ARQ-16', text: 'Foram representados e indicados os cortes / vistas em escala ampliada das áreas molhadas, com indicação dos desníveis e informações relevantes?', checked: false },
      { id: 'ARQ-17', text: 'Compatibilizar projeto com a Planta de Contrato, contemplando as espessuras dos respectivos acabamentos dos ambientes.', checked: false },
      { id: 'ARQ-18', text: 'O Projeto de Arquitetura está em conformidade com o Projeto Legal?', checked: false },
      { id: 'ARQ-19', text: 'O Projeto de Arquitetura está em conformidade com as imagens, maquete, decorado e Memorial de Vendas? (ambientes, acabamentos, caixilhos, estrutura, etc.)', checked: false },
      { id: 'ARQ-20', text: 'Para torres em estrutura convencional, as paredes externas (e divisa entre apartamentos e circulação) estão projetadas preferencialmente com paredes conforme projeto de Acústica?', checked: false },
      { id: 'ARQ-21', text: 'As espaletas para fixação de portas atendem dimensões mínimas de 7cm?', checked: false },
      { id: 'ARQ-22', text: 'Os caixilhos foram locados de acordo c/ critério de espaleta mínima de 7cm e não estão encostados em pilares ?', checked: false },
      { id: 'ARQ-23', text: 'Os vãos horizontais e  verticais para janelas foram projetados considerando as folgas abaixo? (atenção para revestimento cerâmico de fachada)\na) folga horizontal = vão final 1cm\nb) folga vertical (estrutura convencional) = vão final 3cm', checked: false },
      { id: 'ARQ-24', text: 'Estrutura Convencional: A face superior dos caixilhos está locada próxima aos fundos de vigas evitando a necessidade de vergas?', checked: false },
      { id: 'ARQ-25', text: 'Foi previsto tento de pedra para as soleiras dos caixilhos das varandas conforme padrão da Construtora?', checked: false },
      { id: 'ARQ-26', text: 'Existem indicação e detalhes de alçapões, escada marinheiro, corrimão, grelhas, suportes para condensadoras, etc?', checked: false },
      { id: 'ARQ-27', text: 'Foram representados os forros de gesso em locais onde hajam instalações no pavimento acima ou que sejam solicitados pelo projeto de decoração? As áreas de forro / sanca estão com espaço interno mínimo conforme solicitado pelo projetista de instalações?', checked: false },
      { id: 'ARQ-28', text: 'Verificar se os shafts com passagem de gás dos aquecedores e/ou tubulação de gás possuem indicação de grelha para ventilação permanente (superior e inferior).', checked: false },
      { id: 'ARQ-29', text: 'Foi previsto forro tabicado na região das varandas, panos ≥ 40m² e áreas comuns no pavimento térreo?', checked: false },
      { id: 'ARQ-30', text: 'Elementos como molduras, peitoris, etc estão representados em planta?', checked: false },
      { id: 'ARQ-31', text: 'O furo para coifa foi locado (viga ou alvenaria) e a sua esquadria está de acordo com o padrão das esquadrias de alumínio e a cor da fachada?', checked: false },
      { id: 'ARQ-32', text: 'Verificar se não há interferência da bancada do banheiro com a guarnição da porta.', checked: false },
      { id: 'ARQ-33', text: 'Os boxes estão com medidas mínimas acabadas de 0,80 x 0,80m ou 0,70 x 0,90cm conforme NBR 15.575?', checked: false },
      { id: 'ARQ-34', text: 'Os vasos sanitários estão locados afastamento minimo de 35cm em seu eixo em relação à parede/bancada e circulação mínima de 40cm na frente do vaso?', checked: false },
      { id: 'ARQ-35', text: 'As especificações das banheiras (compr,largura,etc) estão definidas no projeto?', checked: false },
      { id: 'ARQ-36', text: 'As folhas de porta atendem as dimensões de 62, 72, 82 (e 92 cm para porta de serviço para tipologia acessível)?', checked: false },
      { id: 'ARQ-37', text: 'Os acessos (circulação e escadas) respeitam a largura mínima de 1,20m (acabado), conforme NBR 9050? Atenção à obstrução desses espaços por quadros, hidrantes, escadas marinheiro, etc.', checked: false },
      { id: 'ARQ-38', text: 'Foram nomeadas as prumadas dos elevadores (elevador 1, 2, social, serviço, etc.)?', checked: false },
      { id: 'ARQ-39', text: 'Foi respeitada a largura mínima de 1,50m em frente a porta dos elevadores?', checked: false },
      { id: 'ARQ-40', text: 'Foi verificada a interferência dos shafts de instalações com as esquadrias de acabamento dos elevadores?', checked: false },
      { id: 'ARQ-41', text: 'Foram detalhados os acessos dos shafts de instalações?', checked: false },
      { id: 'ARQ-42', text: 'Foram consideradas as dimensões das premissas de instalações?', checked: false },
      { id: 'ARQ-43', text: 'O sentido de abertura das portas das unidades está compatibilizado com Planta de Contrato e Imagens?', checked: false },
      { id: 'ARQ-44', text: 'A altura mínima do guarda-corpo de 1,10m do piso acabado e espaçamentos máximos entre os perfis de 11cm, conforme NBR-14718 foi atendido? Consultar caderno de diretrizes.', checked: false },
      { id: 'ARQ-45', text: 'Os gradis de varandas com unidade condensadora possuem ventilação específica e dimensionada de acordo com o projeto de ar condicionado?', checked: false },
      { id: 'ARQ-46', text: 'As áreas para armários dos quartos estão com profundidade mínima de 60cm e existe espaço suficiente para instalação da caixinha do interruptor?', checked: false },
      { id: 'ARQ-47', text: 'Os motores das banheiras estão acessíveis para manutenção?', checked: false },
      { id: 'ARQ-48', text: 'Foi verificado a paginação de piso e posição dos ralos? Preferencialmente no encontro de 04 peças nos boxes e terraços. Para ralos secos, considerar o encontro de 02 peças. Locar o ralo fora da projeção do chuveiro (confirmar com HID)', checked: false },
      { id: 'ARQ-49', text: 'As bancadas foram dimensionadas de acordo com o caderno de diretrizes da Construtora?', checked: false },
      { id: 'ARQ-50', text: 'As bancadas foram identificadas e detalhadas? Obs.: Considerar mínimo de 50 cm livres para área seca dos cooktops 02 bocas (Studios). Para cooktops de 4 bocas, considerar 65cm livres na área seca.', checked: false },
      { id: 'ARQ-51', text: 'Foi conferido o uso de carenagem ou fechamento sob as bancadas dos lavatórios?', checked: false },
      { id: 'ARQ-52', text: 'Os suportes das bancadas estão detalhados e locados considerando-se a posição das cubas, cooktops e lava-louças? Garantir 2cm de afastamento mínimo nas laterais das bancadas. Incluir em nota, "consultar fornecedor".', checked: false },
      { id: 'ARQ-53', text: 'O caminhamento do duto do ventokit em banhos sem ventilação está indicado e representado em linha tracejada?', checked: false },
      { id: 'ARQ-54', text: 'Em caso de uso de torneira / misturadores de mesa, foram representadas as furações nos tampos?', checked: false },
      { id: 'ARQ-55', text: 'Verificar se o espaço livre entre bancadas está com largura mínima de 80cm para geladeira, 70cm para máquina de lavar roupas (11kg) e 70cm para fogão de 4 bocas (embutido)?', checked: false },
      { id: 'ARQ-56', text: 'Considerar espaço livre para cooktop 02 bocas com 55cm e para frigobar 60cm. Para cooktop 04 bocas, considerar espaço livre com 65cm.', checked: false },
      { id: 'ARQ-57', text: 'Verificar as cubas em inox estão com a especificações conforme memorial  fornecido pela construtora.', checked: false },
      { id: 'ARQ-58', text: 'Os caixilhos / portas das cozinhas possuem ventilação permanente na parte superior / inferior de acordo com a vazão solicitada no projeto de gás (hidráulica)?', checked: false },
      { id: 'ARQ-59', text: 'A posição dos aquecedores de passagem está definida e locada através de critério técnico da instalação hidráulica e atende a necessidade da exaustão através da fachada ?', checked: false },
      { id: 'ARQ-60', text: 'As áreas de serviço estão dimensionadas considerando as dimensões dos equipamentos (MLR,MSR,TQ e aquecedor) conforme brefing e os afastamentos entre eles ?', checked: false },
      { id: 'ARQ-61', text: 'Quando o tanque ou aquedecedor de passagem estiver locado em frente à alvenaria estrutural ou pilares, prever enchimento.', checked: false },
      { id: 'ARQ-62', text: 'A porta corta-fogo abre no sentido da rota de fuga?', checked: false },
      { id: 'ARQ-63', text: 'As PCFs estão identificadas e detalhadas?', checked: false },
      { id: 'ARQ-64', text: 'Está indicado no projeto o tempo de resistência ao fogo das PCFs e o seu detalhamento?', checked: false },
      { id: 'ARQ-65', text: 'O corrimão da escada atende a IT Bombeiros?', checked: false },
      { id: 'ARQ-66', text: 'A escada atende a fórmula de Blondel (63 ≤ (2espelho + piso) ≥ 64) da IT.11 para o Estado de São Paulo ou (63 ≤ (2espelho + piso) ≥ 65), conforme item 6.6.3 da NBR 9050 para demais localidades onde não haja IT específica? As escadas possuem dimensões espelho 16cm < e < 18cm; e piso 28cm < p < 32cm, conforme item 6.6.3 da NBR 9050? Considerar bocel inclinado.', checked: false },
      { id: 'ARQ-67', text: 'As escadas de emergência possuem passagem livre mínima de 2,50m de altura e 2,10 em obstáculos como portas, vigas, etc? (IT-11 bombeiros 5.5.1.1 de São Paulo). Considerar largura mínima com 1,20m.', checked: false },
      { id: 'ARQ-68', text: 'As escadas enclausuradas protegidas (sem pressurização ou duto de entrada/saída de ar) dispõe de janela com área mínima de ventilação real (sem caixilho) de 0,80m², conforme IT bombeiros usual da regional? (Exemplo de IT Bombeiros IT.11 do Estado de São Paulo)', checked: false },
      { id: 'ARQ-69', text: 'Foi conferido o sentido de subida da escada?', checked: false },
      { id: 'ARQ-70', text: 'Foi conferido o prosseguimento da escada em relação aos pavimentos abaixo e acima?', checked: false },
      { id: 'ARQ-71', text: 'Foi verficado se existe a locação do módulo de referência para cadeirante conforme NBR 9050?', checked: false },
      { id: 'ARQ-72', text: 'Foi verificado se as paredes dos dutos de entrada e saída de ar estão atendendo a NBR 9077.', checked: false },
      { id: 'ARQ-73', text: 'Foi prevista a separação entre as caixas de elevadores adjacentes nos projetos? Verificar o tipo de fechamento exigido na NBR 16042 para elevadores com ou sem casa de máquinas, são exigências diferentes.', checked: false },
      { id: 'ARQ-74', text: 'Verificar se todas as portas das áreas comuns estão com mínimo de 80cm.', checked: false },
      { id: 'ARQ-75', text: 'Checar desníveis estruturais (rebaixos das lajes para impermeabilização) conforme padrão da construtora e caderno de detalhes,', checked: false },
      { id: 'ARQ-76', text: 'Verificar no layout se a quantidade de camas corresponde a mesma quantidade de assentos na sala de estar (NBR 15575, Anexo F)', checked: false },
      { id: 'ARQ-77', text: 'Verificar se PD abaixo das sancas possuem no mínimo 2,30m e se elas não ocupam mais de 30% do ambiente (NBR 15575)', checked: false },
      { id: 'ARQ-78', text: 'Verificar se na especificação dos pisos de áreas comuns e áreas molhadas consta o coeficiente de atrito dinâmico (em prancha e/ou memorial), que deve ter no mínimo 0,4 (NBR 15575)', checked: false },
      { id: 'ARQ-79', text: 'Especificar rejuntes dos pisos de áreas molhadas e molháveis (NBR 15575)', checked: false },
      { id: 'ARQ-80', text: 'Detalhamento de caixilhos: verificar se consta a área efetiva de ventilação na descrição e se a porcentagem está descontando os perfis (NBR 15575)', checked: false },
      { id: 'ARQ-81', text: 'Detalhamento de caixilhos: verificar se consta classificação PIM e PEM por porta (NBR 15575). Preferencialmente as portas externas devem ser de alumínio ou vidro.', checked: false },
      { id: 'ARQ-82', text: 'Detalhamento de caixilhos: verificar se consta informação de necessidade de vazão para gás em VPs específicas (NBR 15575)', checked: false },
      { id: 'ARQ-83', text: 'Detalhamento de caixilhos: verificar se a Arquitetura incluiu nos desenhos as portas dos shafts e abrigos água e gás.', checked: false },
      { id: 'ARQ-84', text: 'Validar dimensões do mobiliário conforme NBR 15575.', checked: false },
      { id: 'ARQ-85', text: 'Verificar se foi especificado EPS para lajes expostas com apartamentos abaixo.', checked: false },
      { id: 'ARQ-86', text: 'Compatiblizar espessuras de acústica e impermeabilização.', checked: false },
      { id: 'ARQ-87', text: 'Verificar se a soleira da porta do terraço da unidade acessível está conforme pardrão da Think, com 2 sulcos para escomaneto da água do trilho.', checked: false },
      { id: 'ARQ-88', text: 'Inluir no projeto de arquitetura a localização da ventilação do poço do elevador, a portinhola de inspeção e a localização do quadro de comando.', checked: false },
    ],
  },
  {
    id: 'CHK-EST',
    disciplineId: 'EST',
    name: 'Checklist de Estrutura',
    items: [
      { id: 'EST-01', text: 'Verificar viga invertida nas rampas dos subsolos para garantir PD mínimo de 2,30m.', checked: false },
      { id: 'EST-02', text: 'Foram inseridos os pilares com respectiva nomenclatura conforme projeto de EST?', checked: false },
      { id: 'EST-03', text: 'Foram representadas as projeções de vigas com linha tracejada?', checked: false },
      { id: 'EST-04', text: 'Para sistema construtivo em Alvenaria Estrutural, foram inseridos a modulação dos blocos estruturais com respectivos pontos de grautes?', checked: false },
      { id: 'EST-05', text: 'Está indicada e cotada a junta de dilatação da torre?', checked: false },
      { id: 'EST-06', text: 'Considerar passagem livre de 2.30m (acabado) sob vigas e blocos de transição.', checked: false },
      { id: 'EST-07', text: 'Considerar passagem livre de 2,50m mínimo (acabado) nas rampas de acesso de veículos (verificar portão).', checked: false },
    ]
  },
  {
    id: 'CHK-ELE',
    disciplineId: 'ELE',
    name: 'Checklist de Elétrica',
    items: [
      { id: 'ELE-01', text: 'Os quadros elétricos foram representados na planta de arquitetura conforme projeto de elétrica?', checked: false },
      { id: 'ELE-02', text: 'As paredes dos quadro elétricos possuem espessura mínima de 9cm, caso forem embutidos?', checked: false },
      { id: 'ELE-03', text: 'Os shafts de elétrica da área comum e das unidades estão de acordo com o dimensionamento do Projetista e estão indicados os usos na Arquitetura?', checked: false },
      { id: 'ELE-04', text: 'Checar se os quadros elétricos não estão locados sob região de viga.', checked: false },
    ],
  },
  {
    id: 'CHK-HID',
    disciplineId: 'HID',
    name: 'Checklist de Hidráulica',
    items: [
      { id: 'HID-01', text: 'Foram representados e cotados os enchimentos para instalações?', checked: false },
      { id: 'HID-02', text: 'Os sanitários dos aptos PNE atendem as dimensões e características previstas na NBR 9050?', checked: false },
      { id: 'HID-03', text: 'Todos os eixos dos pontos de hidráulica foram cotados?', checked: false },
      { id: 'HID-04', text: 'Para empreendimentos com cuba dupla, a locação dos pontos de esgoto das cubas das cozinhas foi confirmada em relação ao modelo especificado devido a possibilidade do eixo da válvula ser deslocado em relação ao eixo da cuba? Foram projetados pontos de esgoto independentes para caso de cuba dupla ?', checked: false },
      { id: 'HID-05', text: 'Foram representados os aquecedores de passagem e o duto da chaminé (espaçamentos das saídas na fachada conforme NBR)?', checked: false },
      { id: 'HID-06', text: 'Verificar se as prumadas de gás são grauteadas e com ventilação conforme HID.', checked: false },
      { id: 'HID-07', text: 'Os shafts de hidráulica da área comum e das unidades estão de acordo com o dimensionamento do Projetista de Hidráulica e estão indicados os usos na Arquitetura?', checked: false },
      { id: 'HID-08', text: 'Verificar se as dimensões e localização dos reservatórios de consumo, de retardo e reuso estão de acordo com consulta e premissas de hidráulica.', checked: false },
      { id: 'HID-09', text: 'Considerar passagem livre de 2.30m (acabado) sob tubulações nas vagas e circulações de veículos.', checked: false },
      { id: 'HID-10', text: 'Dimensionar a mureta de contenção dos barriletes de forma que possa conter um possível vazamento dos reservatórios em fibra.', checked: false },
    ],
  },
  {
    id: 'CHK-VED',
    disciplineId: 'VED',
    name: 'Checklist de Vedações',
    items: [
      { id: 'VED-01', text: 'Para projetos com vedações internas em drywall: verificar se as paredes projetadas são de alvenaria na divisão entre unidades e entre as circulações sociais e as unidades.', checked: false },
      { id: 'VED-02', text: 'As paredes internas em drywall estão revestindo as vigas e pilares ?', checked: false },
      { id: 'VED-03', text: 'As paredes em drywall com tratamento acústico estão identificadas (paredes que garantem o isolamento dos dormitórios dos aptos) ?', checked: false },
      { id: 'VED-04', text: 'As paredes em drywall estão representadas em projeto?', checked: false },
      { id: 'VED-05', text: 'As muretas das cozinhas possuem altura máxima de 1,03m? ( h=1,10m osso).', checked: false },
    ],
  },
  {
    id: 'CHK-EXA',
    disciplineId: 'EXA',
    name: 'Checklist de Exaustão',
    items: [
      { id: 'EXA-01', text: 'As áreas a serem climatizadas estão de acordo com o briefing?', checked: false },
      { id: 'EXA-02', text: 'Evitar locar evaporadora em paredes externas, sobre portas e em região de vigas. Priorizar locação em paredes que dividem com banheiros (saída do dreno).', checked: false },
      { id: 'EXA-03', text: 'O duto da exaustão em prumada está com as dimensões minimas necessárias conforme projeto específico? O duto está representado até a saída na fachada? A saída do duto PVC deve ser concretdo na forma.', checked: false },
      { id: 'EXA-04', text: 'Os caixilhos de ventilação da ante-câmara estão de acordo com as exigências do Corpo de Bombeiros NBR 9077? (para alvenarias estruturais).', checked: false },
      { id: 'EXA-05', text: 'As escadas com duto de ventilação natural (entrada/saída) atendem à IT Bombeiros usual da região? (Exemplo: item 5.7.9.3 da IT.11 do Estado de São Paulo) (Na representação em projeto, atentar para esta grelha/caixilho não estar numerada para especificação, as mesmas deverão indicar: "ver detalhe no projeto específico")', checked: false },
      { id: 'EXA-06', text: 'Para as escadas Pressurizadas, o duto de Pressurização está de acordo com o dimensionamento do Projetista e estão indicados os usos na Arquitetura (largura mínima 35cm)?', checked: false },
      { id: 'EXA-07', text: 'Nas escadas pressurizadas, está representada a grelha de insuflamento e o damper de alívio, com a cota osso do vão (LxHxP) e indicando: "ver detalhe no projeto específico"?', checked: false },
      { id: 'EXA-08', text: 'A espessura das paredes que compreendem a caixa de escada de emergência devem ter resistência ao fogo, verificar com IT local qual a espessura de acabamento nas paredes que configure essa resistência. (Exemplo IT Bombeiros  São Paulo, resistência de 120min configuradas por parede mínima de blocos14cm + revestimento de 1,5cm nas duas faces das paredes.', checked: false },
    ],
  },
  {
    id: 'CHK-ELEV',
    disciplineId: 'ELEV',
    name: 'Checklist de Elevadores',
    items: [
      { id: 'ELEV-01', text: 'A prumada do elevador está de acordo com o dimensionamento mais restritivo dos fornecedores (Atlas, Otis, Thyssenkrupp)?', checked: false },
      { id: 'ELEV-02', text: 'A frente da prumada do elevador está livre de elementos estruturais para possibilitar instalação do equipamento?', checked: false },
      { id: 'ELEV-03', text: 'Verificar VP na última parada dos elevadores.Considerar 02 VPs como boa prática de projeto.', checked: false },
    ]
  },
  {
    id: 'CHK-ESQ',
    disciplineId: 'ESQ',
    name: 'Checklist de Esquadrias',
    items: [
      { id: 'ESQ-01', text: 'Atendimento às premissas de tecnologias construtivas estabelecidas', checked: false },
      { id: 'ESQ-02', text: 'Aprovação da solução técnica proposta', checked: false },
      { id: 'ESQ-03', text: 'Aprovação do sistema de fixação', checked: false },
      { id: 'ESQ-04', text: 'Compatibilidade com os requisitos de projeto de arquitetura e instalações (hidráulicas, elétricas e ar-condicionado/exaustão)', checked: false },
      { id: 'ESQ-05', text: 'Compatibilização de quantidades da arquitetura', checked: false },
      { id: 'ESQ-06', text: 'Compatibilização de quantidades de Paisagismo', checked: false },
      { id: 'ESQ-07', text: 'Especificação da pintura', checked: false },
      { id: 'ESQ-08', text: 'Especificação dos vidros', checked: false },
      { id: 'ESQ-09', text: 'Atendimento às áreas de ventilações permanentes em ambientes com equipamentos a gás iventar', checked: false },
      { id: 'ESQ-10', text: 'Atendimento às especificações e diretrizes do projeto de ar-condicionado quanto a tomadas/ descarga de ar', checked: false },
      { id: 'ESQ-11', text: 'Atendimento às especificações e diretrizes do projeto de pressurização de escadas', checked: false },
      { id: 'ESQ-12', text: 'Atendimento às especificações e diretrizes do projeto de ventilação/ exaustão mecânicas', checked: false },
      { id: 'ESQ-13', text: 'Dimensionamento e cálculos estáticos de resistências de guarda corpos', checked: false },
      { id: 'ESQ-14', text: 'Altura de portas baseado pelo nível da soleira e não pelo piso interno', checked: false },
      { id: 'ESQ-15', text: 'Detalhe para soleira de porta de terraço com impermeabilização dupla – por baixo e por cima do contramarco', checked: false },
      { id: 'ESQ-16', text: 'Nos lobbys de entrada onde houver porta de abrir com sensor, prever sistema de travamento', checked: false },
      { id: 'ESQ-17', text: 'Prever porta em alumínio para o centro de medição (exigência Eletropaulo)', checked: false },
      { id: 'ESQ-18', text: 'Pode ser liberado o acesso da obra para o projeto analisado', checked: false },
      { id: 'ESQ-19', text: 'Soleira em pedra com o “castelinho” que forma o “L“', checked: false },
      { id: 'ESQ-20', text: 'Para as portas ou portões de pedestres, inserir nota no projeto “Puxador modelo XXXX”. E Caso tenha fechadura Eletromagnética, inserir nota “Fechadura Eletromagnética + Puxador modelo XXX”', checked: false },
      { id: 'ESQ-21', text: 'Folga para contramarco para caixilhos de 3,0 cm para estrutura convencional – conforme especificação', checked: false },
      { id: 'ESQ-22', text: 'Peitoril mínimo para dormitórios de acordo com a legislação local', checked: false },
      { id: 'ESQ-23', text: 'Verificar modulação vertical dos peitoris dos caixilhos osso', checked: false },
      { id: 'ESQ-24', text: 'Espaleta mínima necessária para portas e caixilhos de 6,0 cm, ideal mínimo 10 cm', checked: false },
      { id: 'ESQ-25', text: 'Não locar caixilho sobre bancada de lavatório, banhos devidos locação de espelho', checked: false },
      { id: 'ESQ-26', text: 'Verificar caixilho da cozinha com ventilação permanente para atender norma de gás (COMGÁS)', checked: false },
      { id: 'ESQ-27', text: 'Verificar legislação local se a área de serviço é considerada computável, caso positivo não poderá ser entregue com caixilho, caso negativo poderá ser entregue com caixilho', checked: false },
      { id: 'ESQ-28', text: 'Definir tipo de caixilho a ser adotado para definição das vigas de borda', checked: false },
      { id: 'ESQ-29', text: 'Indicação e especificação completa de vidros, elementos vazados, brises e esquadrias', checked: false },
      { id: 'ESQ-30', text: 'Descriminar quantidade em quadro resumo por andar, por ambiente, por modelo', checked: false },
      { id: 'ESQ-31', text: 'Definir cor do vidro e acordo com o aprovado em produto', checked: false },
      { id: 'ESQ-32', text: 'Compatibilizar altura da janela+ altura do peitoril com pé direito sobre as vigas', checked: false },
      { id: 'ESQ-33', text: 'Análise crítica do fornecedor – analisar e aprovar', checked: false },
      { id: 'ESQ-34', text: 'No caderno de detalhes de alumínio, o arquiteto deve compilar os caixilhos propostos em paisagismo', checked: false },
      { id: 'ESQ-35', text: 'Incluir caixilho para duto de exaustão da churrasqueira – mesma tipologia usada na casa de máquinas', checked: false },
      { id: 'ESQ-36', text: 'Em edifícios comerciais – prever “bonecas” junto aos pilares, não permitindo que os caixilhos encostem diretamente na estrutura – para permitir correção de prumo', checked: false },
      { id: 'ESQ-37', text: 'Em obras onde existir previsão de contrapiso acústico, verificar detalhe de caixilho – sala/varanda – eliminado rebaixo de 2 cm na estrutura', checked: false },
      { id: 'ESQ-38', text: 'A veneziana não deverá ser mapeada dentro do detalhamento de alumínio, deve apenas estar indicada no projeto de arquitetura com o texto “veneziana”, pois é comparada por suprimentos em conjunto ao equipamento de exaustão', checked: false },
      { id: 'ESQ-39', text: 'Prever porta estanque para acesso as piscinas aquecidas ou climatizadas para evitar que o vapor danifique aparelhos dos ambientes próximos (atentar para acessibilidade e para não obstruir rotas de fuga', checked: false },
      { id: 'ESQ-40', text: 'Ver abertura de portas para não ter sobreposição', checked: false },
      { id: 'ESQ-41', text: 'Dimensão porta de acesso principal mínima de 1,0 m de folha', checked: false },
      { id: 'ESQ-42', text: 'Ver dimensão de folhas de porta local', checked: false },
      { id: 'ESQ-43', text: 'Dimensão das guarnições ___ cm', checked: false },
      { id: 'ESQ-44', text: 'Prever caixilhos para ventilações inferiores nos ambientes que terão gás', checked: false },
      { id: 'ESQ-45', text: 'Antes do recebimento do projeto executivo de esquadrias, solicitar ao projetista uma tabela com a estimativa de custo e peso de alumínio utilizado nos caixilhos para agilizar a negociação de suprimentos com o fornecedor', checked: false },
      { id: 'ESQ-46', text: 'Solicitar em projeto a especificação do tipo de perfil utilizado, sempre deixando em aberto o fornecedor, pois não serão permitas especificações de perfis de um único fornecedor', checked: false },
      { id: 'ESQ-47', text: 'Se necessário, solicitar o envio dos projetos de contra marcos antes do ver necessidade da obra', checked: false },
      { id: 'ESQ-48', text: 'Não fazem parte do escopo do projeto de esquadrias os caixilhos de exaustão da coifa da cozinha', checked: false },
      { id: 'ESQ-49', text: 'Prever vigas estruturais acima de grandes caixilhos. Opção seria metalon em casos de impossibilidade de incluir vigamento, confirmar com projetista.', checked: false },
    ],
  },
];
