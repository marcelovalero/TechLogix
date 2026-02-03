import type { Task, TeamMember, Comment, RenovationStage, Budget, AIIntegration, FinancialProject, CashFlowData, CostCategory, AccountEntry, Competency, Objective, DevelopmentPoint, DisciplineInfo, Checklist, Ata } from './types';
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

export const comments: Comment[] = [
    { id: 'CM01', author: teamMembers[1], date: '2024-07-28', text: 'This looks great! Just one question, should we add analytics tracking for this feature?' },
    { id: 'CM02', author: teamMembers[0], date: '2024-07-28', text: 'Good point @Charlie. Yes, let\'s add that to the requirements.' },
    { id: 'CM03', author: teamMembers[0], date: '2024-07-29', text: 'I can pick that up. I will create a sub-task for it.' },
];

export const atas: Ata[] = [
  {
    id: 'ATA01-1',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Informada que a emissão ARQ EP R00 de embasamento deve ser mantida em 08/08 pois não poderá ocorrer atraso na entrega do PL (previsto para 20/10/25);',
    responsibles: ['CYRELA PRODUTO'],
    status: 'Concluído',
  },
  {
    id: 'ATA01-2',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Informado desejo interno de adiantar 1 semana a entrega do Projeto Legal. PRD informou que a data de 20/10 está mantida;',
    responsibles: ['CYRELA PRODUTO'],
    status: 'Concluído',
  },
  {
    id: 'ATA01-3',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Informado que PRJ contratará o projeto de irrigação após definição das floreiras; Após validação do custo, as floreiras previstas na fachada serão confirmadas;',
    responsibles: ['Berton Engenharia', 'CYRELA PRODUTO'],
    status: 'Pendente',
  },
  {
    id: 'ATA01-4',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'Conforme informação de PRJ, o projeto de caixilho, impermeabilização e acústica está em fase de concorrência;',
    responsibles: ['Berton Engenharia'],
    status: 'Concluído',
  },
  {
    id: 'ATA01-5',
    date: '2025-07-29',
    project: 'Flórida Magik',
    discipline: ['Coordenação'],
    subject: 'BERTON acompanhará junto à PRJ a definição do prazo de entrega dos projetos de esquadria, para garantir o atendimento da obra;',
    responsibles: ['Berton Engenharia'],
    status: 'Em Andamento',
  },
];

export const tasks: Task[] = [
  {
    id: 'TSK03',
    date: '2024-08-15',
    project: 'Project Phoenix',
    discipline: ['Engineering'],
    subject: 'Desenvolver a tela de autenticação',
    responsibles: ['Marcelo Valero'],
    status: 'Em Andamento',
    summary: 'Criar a interface e a lógica de backend para o login e registro de usuários. Incluir validação de formulário e integração com Firebase Auth.',
    priority: 'High',
    assignees: [teamMembers[0], teamMembers[1]],
    comments: comments,
  },
  {
    id: 'TSK05',
    date: '2024-08-20',
    project: 'Project Apollo',
    discipline: ['QA'],
    subject: 'Testar fluxo de checkout',
    responsibles: ['Diana Prince'],
    status: 'Aberto',
    summary: 'Realizar testes end-to-end no fluxo de checkout, cobrindo diferentes cenários de pagamento e falha.',
    priority: 'Medium',
    assignees: [teamMembers[2]],
    comments: [],
  },
  {
    id: 'TSK06',
    date: '2024-09-01',
    project: 'Project Phoenix',
    discipline: ['Management'],
    subject: 'Pesquisa de mercado para nova feature',
    responsibles: ['Marcelo Valero'],
    status: 'Aberto',
    summary: 'Analisar concorrentes e coletar feedback de usuários para a nova funcionalidade de relatórios.',
    priority: 'Low',
    assignees: [teamMembers[0]],
    comments: [],
  }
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
    id: 'ai-02',
    name: 'Berta Chatbot',
    description: 'The main conversational AI for the Berton system.',
    type: 'IA Generativa',
    category: 'Geração de texto',
    accessMethod: 'sdk',
    status: 'Ativa',
    config: { model: 'gemini-2.5-flash' },
    notes: 'Handles general chat and contextual questions about screenshots.'
  },
  {
    id: 'ai-01',
    name: 'Genkit Transcription',
    description: 'Handles audio transcription via Genkit and Google AI.',
    type: 'IA Analítica',
    category: 'Análise',
    accessMethod: 'sdk',
    status: 'Configurada',
    config: { model: 'gemini-2.5-flash-preview-tts' },
    notes: 'Internal SDK call, no external API key needed in this UI.'
  },
  {
    id: 'ai-03',
    name: 'Resend Email Service',
    description: 'External API for sending transactional emails.',
    type: 'API Externa',
    category: 'Orquestração',
    accessMethod: 'api',
    status: 'Inativa',
    config: { endpoint: 'https://api.resend.com' },
    notes: 'Used for sending proposal emails to clients.'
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

export const checklists: Checklist[] = [
  // RGF
  { id: 'RGF-01', disciplineId: 'RGF', name: 'Verificar se a nomenclatura dos arquivos está de acordo com o padrão adotado no projeto.', description: 'Garante a organização e fácil localização dos arquivos do projeto, seguindo a convenção de nomenclatura definida.', status: 'pending' },
  { id: 'RGF-02', disciplineId: 'RGF', name: 'Conferir se o PDF está completo com todas as informações.', description: 'Verificar se todas as pranchas, detalhes, notas e legendas estão presentes no arquivo PDF final.', status: 'checked' },
  { id: 'RGF-03', disciplineId: 'RGF', name: 'Verificar se as pranchas estão na escala correta e com indicação clara.', description: 'Assegura que os desenhos possam ser lidos e interpretados corretamente em obra.', status: 'pending' },
  // ARQ
  { id: 'ARQ-01', disciplineId: 'ARQ', name: 'Verificar caderno de diretrizes da Think cadastrado no gerenciador de arquivos.', description: 'Assegurar que o documento com as diretrizes de projeto da construtora está disponível e acessível para toda a equipe.', status: 'pending' },
  { id: 'ARQ-02', disciplineId: 'ARQ', name: 'Verificar cotas de nível dos ambientes e shafts.', description: 'Garantir que as cotas de piso acabado e pé-direito estejam corretas e compatíveis entre os ambientes.', status: 'checked' },
  { id: 'ARQ-03', disciplineId: 'ARQ', name: 'Conferir especificação de materiais de acabamento.', description: 'Validar se todos os materiais de acabamento (pisos, tintas, metais) estão definidos e especificados corretamente.', status: 'unchecked' },
  // EST
  { id: 'EST-01', disciplineId: 'EST', name: 'Verificar viga invertida nas rampas dos subsolos para garantir PD mínimo de 2,30m.', description: 'Analisar o projeto estrutural para confirmar se a solução de viga invertida foi aplicada nas rampas da garagem para atender ao pé-direito mínimo exigido por norma.', status: 'unchecked' },
  { id: 'EST-02', disciplineId: 'EST', name: 'Analisar furos previstos em vigas para passagem de instalações.', description: 'Confirmar que os furos necessários para hidráulica e elétrica estão previstos no projeto estrutural para evitar retrabalho.', status: 'pending' },
  // HID
  { id: 'HID-01', disciplineId: 'HID', name: 'Analisar posicionamento das prumadas de esgoto e verificar se não há interferência com vigas.', description: 'Garantir que as tubulações verticais não conflitem com elementos estruturais.', status: 'checked' },
  { id: 'HID-02', disciplineId: 'HID', name: 'Verificar pontos de água fria e quente para todos os aparelhos.', description: 'Conferir se todos os lavatórios, chuveiros e pias possuem os pontos de água conforme o projeto de arquitetura.', status: 'pending' },
  // ELE
  { id: 'ELE-01', disciplineId: 'ELE', name: 'Verificar posicionamento das prumadas elétricas e se não há interferência com vigas.', description: 'Garantir que os conduítes verticais não conflitem com elementos estruturais.', status: 'pending' },
  // IMP
  { id: 'IMP-01', disciplineId: 'IMP', name: 'Verificar se os ralos e caimento de piso em áreas molhadas estão corretos.', description: 'Garantir o escoamento adequado da água em banheiros, cozinhas e áreas de serviço.', status: 'not_applicable' },
  // VED
  { id: 'VED-01', disciplineId: 'VED', name: 'Verificar espessura das paredes de alvenaria e drywall.', description: 'Confirmar que as espessuras das paredes estão de acordo com o projeto, considerando revestimentos.', status: 'checked' },
  // New items from user
  { id: 'CHK-RGF-1', disciplineId: 'RGF', name: 'Verificar se o carimbo padrão foi preenchido conforme o padrão adotado no projeto.', description: '', status: 'pending' },
  { id: 'CHK-RGF-2', disciplineId: 'RGF', name: 'Indicar assunto e escala para cada desenho da prancha.', description: '', status: 'pending' },
  { id: 'CHK-RGF-3', disciplineId: 'RGF', name: 'Incluir notas sobre norma de desempenho.', description: '', status: 'pending' },
  { id: 'CHK-RGF-4', disciplineId: 'RGF', name: 'Entregar lista mestra de documentos.', description: '', status: 'pending' },
  { id: 'CHK-FUND-1', disciplineId: 'FUND', name: 'Verificar caderno de diretrizes da Think cadastrado no Mobuss', description: '', status: 'pending' },
  { id: 'CHK-FUND-2', disciplineId: 'FUND', name: 'Validar projeto de Fundações com a gerência de obras.', description: '', status: 'pending' },
  { id: 'CHK-FUND-3', disciplineId: 'FUND', name: 'A cada mudança de fase de projeto, deverá ser considerado as cargas atualizadas.', description: '', status: 'pending' },
  { id: 'CHK-FUND-4', disciplineId: 'FUND', name: 'Solicitar a locação dos pontos de sondagens complementares.', description: '', status: 'pending' },
  { id: 'CHK-FUND-5', disciplineId: 'FUND', name: 'Verificar necessidade de complemento de levantamento topográfico pós demolição. Verificar a inclinação de tirantes x interferências com vizinhos (estaqueamentos, tanques).', description: '', status: 'pending' },
  { id: 'CHK-FUND-6', disciplineId: 'FUND', name: 'Checar níveis dos vizinhos para solução da contenção.', description: '', status: 'pending' },
  { id: 'CHK-FUND-7', disciplineId: 'FUND', name: 'Em terrenos vizinhos com execução simultânea, solicitar detalhe de execução das contenções.', description: '', status: 'pending' },
  { id: 'CHK-FUND-8', disciplineId: 'FUND', name: 'Definir a necessidade do projeto de drenagem subterrânea / taludes. Avaliar os níveis dos blocos e sapatas em função dos níveis de lençol freático. Incluir em projeto detalhe de instalação do macdrein para todas as cortinas.', description: '', status: 'pending' },
  { id: 'CHK-FUND-9', disciplineId: 'FUND', name: 'Definir na folha do projeto: fck, slump mínimo e as cargas consideradas.', description: '', status: 'pending' },
  { id: 'CHK-FUND-10', disciplineId: 'FUND', name: 'Deverá constar no projeto nota do projetista indicando necessidade de ensaios para monitoramento de recalque.', description: '', status: 'pending' },
  { id: 'CHK-FUND-11', disciplineId: 'FUND', name: 'Para contenções onde sejam necessários perfis metálicos, considerar placas pré-moldadas em concreto entre os perfis, conforme definições de projeto. A validar com Construtora.', description: '', status: 'pending' },
  { id: 'CHK-FUND-12', disciplineId: 'FUND', name: 'No caso de fundações que necessitem de maquinário pesado (Ex: Hélice contínua, etc.) verificar junto ao projetista os acessos ao terreno. Localização de postes e rede aérea. Obs.: Aprovar junto a construtora e fundações.', description: '', status: 'pending' },
  { id: 'CHK-FUND-13', disciplineId: 'FUND', name: 'No caso de terrenos acidentados com fundações que necessitem de maquinário pesado, verificar junto ao consultor a necessidade de platôs que permitam o caminhamento do equipamento para execução da fundação. Obs.: Aprovar junto a construtora e fundações.', description: '', status: 'pending' },
  { id: 'CHK-FUND-14', disciplineId: 'FUND', name: 'Sempre que possível evitar perfis metálicos utilizando a solução de taludes provisórios (que posteriormente serão reaterrados), e cortina de concreto ou alvenaria estrutural. Obs.: Aprovar junto a construtora e fundações', description: '', status: 'pending' },
  { id: 'CHK-FUND-15', disciplineId: 'FUND', name: 'Quando houver talude provisório para reduzir linha de tirantes na contenção, considerar que o talude não ultrapasse mais de 1 pavimento (o talude deve ficar abaixo da laje do pavimento).', description: '', status: 'pending' },
  { id: 'CHK-FUND-16', disciplineId: 'FUND', name: 'Para fundação dos muros de divisa deverá ser considerado sempre que a execução será posterior à fundação da torre com strauss ou broca.', description: '', status: 'pending' },
  { id: 'CHK-FUND-17', disciplineId: 'FUND', name: 'Checar se o RN está correto e compatibilizado com a arquitetura, paisagismo e locação de obra. O RN deverá ser locado no alinhamento da divisa do terreno com a calçada e não na guia. Obs.: Aprovar junto a construtora e fundações.', description: '', status: 'pending' },
  { id: 'CHK-FUND-18', disciplineId: 'FUND', name: 'Especificações de fundações para construções auxiliares (guarita, poste particular, muros, reservatórios)', description: '', status: 'pending' },
  { id: 'CHK-FUND-19', disciplineId: 'FUND', name: 'Checar com o consultor de solos a necessidade de cravação de perfis para a câmara transformadora junto ao alinhamento da rua e na divisa com o vizinho. Verificar se há projeto de fundação para a câmara transformadora.', description: '', status: 'pending' },
  { id: 'CHK-FUND-20', disciplineId: 'FUND', name: 'Verificar se para emissão do projeto executivo foi utilizado o levantamento planialtimétrico pós demolição, a base de arquitetura do executivo e as cargas definitivas da estrutura.', description: '', status: 'pending' },
  { id: 'CHK-FUND-21', disciplineId: 'FUND', name: 'Verificar se a cota de arrasamento de estacas e/ou paredes de contenções proposta está compatível com a cota de fundo do bloco de fundação.', description: '', status: 'pending' },
  { id: 'CHK-EST-1', disciplineId: 'EST', name: 'Indicar os eixos principais de obra conforme projeto de EST', description: '', status: 'pending' },
  { id: 'CHK-EST-2', disciplineId: 'EST', name: 'Verificar se todos os pontos de carga contem fundação.', description: '', status: 'pending' },
  { id: 'CHK-RGF-5', disciplineId: 'RGF', name: 'Conferir se todas as espessuras e escalas de linha estão representadas corretamente no PDF.', description: '', status: 'pending' },
  { id: 'CHK-RGF-6', disciplineId: 'RGF', name: 'Verificar se o carimbo padrão da construtora foi preenchido', description: '', status: 'pending' },
  { id: 'CHK-RGF-7', disciplineId: 'RGF', name: 'Verificar se foram cotados todos os ambientes (osso), exceto unidades com layout.', description: '', status: 'pending' },
  { id: 'CHK-RGF-8', disciplineId: 'RGF', name: 'Verificar se foram representados os eixos estruturais e de amarração (no mínimo dois em cada eixo X1, X2 e Y1, Y2).', description: '', status: 'pending' },
  { id: 'CHK-RGF-9', disciplineId: 'RGF', name: 'Verificar se foram indicados os eixos de simetria da torre.', description: '', status: 'pending' },
  { id: 'CHK-RGF-10', disciplineId: 'RGF', name: 'Verificar se foram representadas as indicações dos códigos de todos os elementos arquitetônicos (soleiras, pingadeiras, painéis shaft, bancadas, etc.).', description: '', status: 'pending' },
  { id: 'CHK-RGF-11', disciplineId: 'RGF', name: 'Verificar se foram inseridas a planta-chave e corte de níveis gerais das torres (conforme implantação).', description: '', status: 'pending' },
  { id: 'CHK-RGF-12', disciplineId: 'RGF', name: 'Inserir as notas Padrão e indicar atendimento às Normas de Desempenho.', description: '', status: 'pending' },
  { id: 'CHK-RGF-13', disciplineId: 'RGF', name: 'Verificar se todos os símbolos do projeto encontram-se na legenda?', description: '', status: 'pending' },
  { id: 'CHK-ARQ-4', disciplineId: 'ARQ', name: 'Verificar se temos banheiro de unidades sobre áreas técnicas.', description: 'Confirmar se o layout evita posicionar banheiros sobre áreas técnicas para prevenir problemas com infiltração e manutenção.', status: 'pending' , imageUrl: 'https://images.unsplash.com/photo-1586798271654-0471bb1b2184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwbHVtYmluZyUyMHJpc2VyfGVufDB8fHx8MTcyMTgzNzk0NHww&ixlib=rb-4.0.3&q=80&w=1080'},
  { id: 'CHK-ARQ-5', disciplineId: 'ARQ', name: 'Verificar a entrada de energia tem interferência...', description: 'Garantir que a entrada de energia e o centro de medição não conflitam com outros elementos de fachada ou acesso.', status: 'pending', imageUrl: 'https://images.unsplash.com/photo-1621268858219-5650756b3e34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHBhbmVsfGVufDB8fHx8MTcyMTgzODAwMHww&ixlib=rb-4.0.3&q=80&w=1080'},
  { id: 'CHK-ESQ-1', disciplineId: 'ESQ', name: 'Atendimento às premissas de tecnologias construtivas estabelecidas', description: '', status: 'pending' },
  { id: 'CHK-ESQ-2', disciplineId: 'ESQ', name: 'Aprovação da solução técnica proposta', description: '', status: 'pending' },
  { id: 'CHK-ESQ-3', disciplineId: 'ESQ', name: 'Aprovação do sistema de fixação', description: '', status: 'pending' },
  { id: 'CHK-ESQ-4', disciplineId: 'ESQ', name: 'Compatibilidade com os requisitos de projeto de arquitetura e instalações (hidráulicas, elétricas e ar-condicionado/exaustão)', description: '', status: 'pending' },
  { id: 'CHK-ESQ-5', disciplineId: 'ESQ', name: 'Compatibilização de quantidades da arquitetura', description: '', status: 'pending' },
  { id: 'CHK-ESQ-6', disciplineId: 'ESQ', name: 'Compatibilização de quantidades de Paisagismo', description: '', status: 'pending' },
  { id: 'CHK-ESQ-7', disciplineId: 'ESQ', name: 'Especificação da pintura', description: '', status: 'pending' },
  { id: 'CHK-ESQ-8', disciplineId: 'ESQ', name: 'Especificação dos vidros', description: '', status: 'pending' },
  { id: 'CHK-ESQ-9', disciplineId: 'ESQ', name: 'Atendimento às áreas de ventilações permanentes em ambientes com equipamentos a gás iventar', description: '', status: 'pending' },
  { id: 'CHK-ESQ-10', disciplineId: 'ESQ', name: 'Atendimento às especificações e diretrizes do projeto de ar-condicionado quanto a tomadas/ descarga de ar', description: '', status: 'pending' },
  { id: 'CHK-ESQ-11', disciplineId: 'ESQ', name: 'Atendimento às especificações e diretrizes do projeto de pressurização de escadas', description: '', status: 'pending' },
  { id: 'CHK-ESQ-12', disciplineId: 'ESQ', name: 'Atendimento às especificações e diretrizes do projeto de ventilação/ exaustão mecânicas', description: '', status: 'pending' },
  { id: 'CHK-ESQ-13', disciplineId: 'ESQ', name: 'Dimensionamento e cálculos estáticos de resistências de guarda corpos', description: '', status: 'pending' },
  { id: 'CHK-ESQ-14', disciplineId: 'ESQ', name: 'Altura de portas baseado pelo nível da soleira e não pelo piso interno', description: '', status: 'pending' },
  { id: 'CHK-ESQ-15', disciplineId: 'ESQ', name: 'Detalhe para soleira de porta de terraço com impermeabilização dupla – por baixo e por cima do contramarco', description: '', status: 'pending' },
  { id: 'CHK-ESQ-16', disciplineId: 'ESQ', name: 'Nos lobbys de entrada onde houver porta de abrir com sensor, prever sistema de travamento', description: '', status: 'pending' },
  { id: 'CHK-ESQ-17', disciplineId: 'ESQ', name: '“Prever porta em alumínio para o centro de medição (exigência Eletropaulo)”', description: '', status: 'pending' },
  { id: 'CHK-ESQ-18', disciplineId: 'ESQ', name: 'Pode ser liberado o acesso da obra para o projeto analisado', description: '', status: 'pending' },
  { id: 'CHK-ESQ-19', disciplineId: 'ESQ', name: 'Soleira em pedra com o “castelinho” que forma o “L “', description: '', status: 'pending' },
  { id: 'CHK-ESQ-20', disciplineId: 'ESQ', name: 'Para as portas ou portões de pedestres, inserir nota no projeto “Puxador modelo XXXX”. E Caso tenha fechadura Eletromagnética, inserir nota “Fechadura Eletromagnética + Puxador modelo XXX”', description: '', status: 'pending' },
  { id: 'CHK-ESQ-21', disciplineId: 'ESQ', name: 'Folga para contramarco para caixilhos de 3,0 cm para estrutura convencional – conforme especificação', description: '', status: 'pending' },
  { id: 'CHK-ESQ-22', disciplineId: 'ESQ', name: 'Peitoril mínimo para dormitórios de acordo com a legislação local', description: '', status: 'pending' },
  { id: 'CHK-ESQ-23', disciplineId: 'ESQ', name: 'Verificar modulação vertical dos peitoris dos caixilhos osso', description: '', status: 'pending' },
  { id: 'CHK-ESQ-24', disciplineId: 'ESQ', name: 'Espaleta mínima necessária para portas e caixilhos de 6,0 cm, ideal mínimo 10 cm', description: '', status: 'pending' },
  { id: 'CHK-ESQ-25', disciplineId: 'ESQ', name: 'Não locar caixilho sobre bancada de lavatório, banhos devidos locação de espelho', description: '', status: 'pending' },
  { id: 'CHK-ESQ-26', disciplineId: 'ESQ', name: 'Verificar caixilho da cozinha com ventilação permanente para atender norma de gás (COMGÁS)', description: '', status: 'pending' },
  { id: 'CHK-ESQ-27', disciplineId: 'ESQ', name: 'Verificar legislação local se a área de serviço é considerada computável, caso positivo não poderá ser entregue com caixilho, caso negativo poderá ser entregue com caixilho', description: '', status: 'pending' },
  { id: 'CHK-ESQ-28', disciplineId: 'ESQ', name: 'Definir tipo de caixilho a ser adotado para definição das vigas de borda', description: '', status: 'pending' },
  { id: 'CHK-ESQ-29', disciplineId: 'ESQ', name: 'Indicação e especificação completa de vidros, elementos vazados, brises e esquadrias', description: '', status: 'pending' },
  { id: 'CHK-ESQ-30', disciplineId: 'ESQ', name: 'Descriminar quantidade em quadro resumo por andar, por ambiente, por modelo', description: '', status: 'pending' },
  { id: 'CHK-ESQ-31', disciplineId: 'ESQ', name: 'Definir cor do vidro e acordo com o aprovado em produto', description: '', status: 'pending' },
  { id: 'CHK-ESQ-32', disciplineId: 'ESQ', name: 'Compatibilizar altura da janela+ altura do peitoril com pé direito sobre as vigas', description: '', status: 'pending' },
  { id: 'CHK-ESQ-33', disciplineId: 'ESQ', name: 'Análise crítica do fornecedor – analisar e aprovar', description: '', status: 'pending' },
  { id: 'CHK-ESQ-34', disciplineId: 'ESQ', name: 'No caderno de detalhes de alumínio, o arquiteto deve compilar os caixilhos propostos em paisagismo', description: '', status: 'pending' },
  { id: 'CHK-ESQ-35', disciplineId: 'ESQ', name: 'Incluir caixilho para duto de exaustão da churrasqueira – mesma tipologia usada na casa de máquinas', description: '', status: 'pending' },
  { id: 'CHK-ESQ-36', disciplineId: 'ESQ', name: 'Em edifícios comerciais – prever “bonecas” junto aos pilares, não permitindo que os caixilhos encostem diretamente na estrutura – para permitir correção de prumo', description: '', status: 'pending' },
  { id: 'CHK-ESQ-37', disciplineId: 'ESQ', name: 'Em obras onde existir previsão de contrapiso acústico, verificar detalhe de caixilho – sala/varanda – eliminado rebaixo de 2 cm na estrutura', description: '', status: 'pending' },
  { id: 'CHK-ESQ-38', disciplineId: 'ESQ', name: 'A veneziana não deverá ser mapeada dentro do detalhamento de alumínio, deve apenas estar indicada no projeto de arquitetura com o texto “veneziana”, pois é comparada por suprimentos em conjunto ao equipamento de exaustão', description: '', status: 'pending' },
  { id: 'CHK-ESQ-39', disciplineId: 'ESQ', name: 'Prever porta estanque para acesso as piscinas aquecidas ou climatizadas para evitar que o vapor danifique aparelhos dos ambientes próximos (atentar para acessibilidade e para não obstruir rotas de fuga', description: '', status: 'pending' },
  { id: 'CHK-ESQ-40', disciplineId: 'ESQ', name: 'Ver abertura de portas para não ter sobreposição', description: '', status: 'pending' },
  { id: 'CHK-ESQ-41', disciplineId: 'ESQ', name: 'Dimensão porta de acesso principal mínima de 1,0 m de folha', description: '', status: 'pending' },
  { id: 'CHK-ESQ-42', disciplineId: 'ESQ', name: 'Ver dimensão de folhas de porta local', description: '', status: 'pending' },
  { id: 'CHK-ESQ-43', disciplineId: 'ESQ', name: 'Dimensão das guarnições ___ cm', description: '', status: 'pending' },
  { id: 'CHK-ESQ-44', disciplineId: 'ESQ', name: 'Prever caixilhos para ventilações inferiores nos ambientes que terão gás', description: '', status: 'pending' },
  { id: 'CHK-ESQ-45', disciplineId: 'ESQ', name: 'Antes do recebimento do projeto executivo de esquadrias, solicitar ao projetista uma tabela com a estimativa de custo e peso de alumínio utilizado nos caixilhos para agilizar a negociação de suprimentos com o fornecedor', description: '', status: 'pending' },
  { id: 'CHK-ESQ-46', disciplineId: 'ESQ', name: 'Solicitar em projeto a especificação do tipo de perfil utilizado, sempre deixando em aberto o fornecedor, pois não serão permitas especificações de perfis de um único fornecedor', description: '', status: 'pending' },
  { id: 'CHK-ESQ-47', disciplineId: 'ESQ', name: 'Se necessário, solicitar o envio dos projetos de contra marcos antes do ver necessidade da obra', description: '', status: 'pending' },
  { id: 'CHK-ESQ-48', disciplineId: 'ESQ', name: 'Não fazem parte do escopo do projeto de esquadrias os caixilhos de exaustão da coifa da cozinha', description: '', status: 'pending' },
  { id: 'CHK-ESQ-49', disciplineId: 'ESQ', name: 'Prever vigas estruturais acima de grandes caixilhos. Opção seria metalon em casos de impossibilidade de incluir vigamento, confirmar com projetista.', description: '', status: 'pending' }
];

    