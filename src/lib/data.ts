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
  { id: 'PRES', name: 'Pressurização', color: 'hsl(60 100% 70%)' },
  { id: 'EXA', name: 'Exaustão', color: 'hsl(30 80% 80%)' },
  { id: 'ELEV', name: 'Elevador', color: 'hsl(260 40% 70%)' },
  { id: 'AC', name: 'Ar Condicionado', color: 'hsl(140 40% 40%)' },
  { id: 'VED', name: 'Vedação', color: 'hsl(200 70% 70%)' },
  { id: 'INC', name: 'Bombeiro', color: 'hsl(25 80% 80%)' },
  { id: 'PAIS', name: 'Paisagismo', color: 'hsl(330 40% 70%)' },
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
];
