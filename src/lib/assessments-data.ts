import type { AssessmentQuestion, AssessmentTestType } from './types';

export type AssessmentInfo = {
    id: string;
    title: AssessmentTestType;
    description: string;
    prompt_logic?: string;
}

export const assessments: AssessmentInfo[] = [
  { 
    id: 'bigFive', 
    title: 'Big Five', 
    description: 'Analisa os cinco grandes traços de personalidade que moldam nossas interações e percepções.',
    prompt_logic: 'Analise estes resultados do Big Five e forneça insights sobre como o colaborador pode alavancar seus pontos fortes em um ambiente de equipe.'
  },
  { 
    id: 'disc', 
    title: 'DISC', 
    description: 'Mapeia seu perfil comportamental em quatro eixos: Dominância, Influência, Estabilidade e Cautela.',
    prompt_logic: 'Baseado neste perfil DISC, sugira estratégias de comunicação para que este gestor se conecte melhor com perfis comportamentais diferentes do seu.'
  },
  { 
    id: 'mbti', 
    title: 'MBTI', 
    description: 'Descubra seu tipo de personalidade baseado nas teorias de Carl Jung (simulado).',
    prompt_logic: 'A partir deste resultado MBTI, indique potenciais pontos de sinergia e conflito com um colega de perfil oposto (ex: INTJ vs ESFP).'
  },
  { 
    id: 'strengths', 
    title: 'Pontos Fortes', 
    description: 'Identifique seus principais talentos e pontos fortes, no estilo Gallup.',
    prompt_logic: 'Com base nestes pontos fortes, proponha 3 tipos de projetos ou responsabilidades onde este colaborador poderia gerar o máximo impacto.'
  },
];

export const assessmentQuestions: Record<string, AssessmentQuestion[]> = {
  bigFive: [
    { id: 'bf_01', text: 'Sou curioso(a) e gosto de explorar ideias novas e não convencionais.', axis: 'abertura', direction: 1 },
    { id: 'bf_02', text: 'Prefiro seguir rotinas e métodos que já conheço em vez de improvisar.', axis: 'abertura', direction: -1 },
    { id: 'bf_03', text: 'Sou muito organizado(a) e sempre planejo minhas tarefas com antecedência.', axis: 'consciência', direction: 1 },
    { id: 'bf_04', text: 'Costumo deixar as coisas para a última hora.', axis: 'consciência', direction: -1 },
    { id: 'bf_05', text: 'Gosto de ser o centro das atenções e me sinto energizado(a) em eventos sociais.', axis: 'extroversão', direction: 1 },
    { id: 'bf_06', text: 'Prefiro trabalhar sozinho(a) ou em pequenos grupos.', axis: 'extroversão', direction: -1 },
    { id: 'bf_07', text: 'Interesso-me genuinamente pelo bem-estar dos meus colegas de equipe.', axis: 'amabilidade', direction: 1 },
    { id: 'bf_08', text: 'Priorizo meus objetivos, mesmo que isso signifique competir com outros.', axis: 'amabilidade', direction: -1 },
    { id: 'bf_09', text: 'Raramente me sinto ansioso(a) ou estressado(a) sob pressão.', axis: 'neuroticismo', direction: -1 },
    { id: 'bf_10', text: 'Preocupo-me com frequência sobre o que poderia dar errado.', axis: 'neuroticismo', direction: 1 },
  ],
  disc: [
    { id: 'dc_01', text: 'Em uma crise, prefiro tomar a frente e decidir rápido em vez de esperar por um consenso.', axis: 'dominância', direction: 1 },
    { id: 'dc_02', text: 'Sou mais orientado(a) a resultados e metas do que a processos e relacionamentos.', axis: 'dominância', direction: 1 },
    { id: 'dc_03', text: 'Consigo facilmente persuadir e inspirar outras pessoas a seguirem minhas ideias.', axis: 'influência', direction: 1 },
    { id: 'dc_04', text: 'Valorizo o reconhecimento público e gosto de compartilhar minhas conquistas.', axis: 'influência', direction: 1 },
    { id: 'dc_05', text: 'Prefiro um ambiente de trabalho estável e previsível, sem muitas mudanças repentinas.', axis: 'estabilidade', direction: 1 },
    { id: 'dc_06', text: 'Sou conhecido(a) por ser um(a) bom(a) ouvinte e por apoiar meus colegas.', axis: 'estabilidade', direction: 1 },
    { id: 'dc_07', text: 'Analiso todos os detalhes e riscos antes de tomar uma decisão importante.', axis: 'cautela', direction: 1 },
    { id: 'dc_08', text: 'Sigo as regras e os procedimentos à risca para garantir a qualidade do trabalho.', axis: 'cautela', direction: 1 },
  ],
  mbti: [
    { id: 'mbti_01', text: 'Você se sente mais energizado(a) interagindo com um grupo grande ou em uma conversa a sós?', axis: 'extroversao_introversao', direction: 1 },
    { id: 'mbti_02', text: 'Ao aprender algo novo, você prefere focar em fatos concretos e detalhes práticos?', axis: 'sensacao_intuicao', direction: 1 },
    { id: 'mbti_03', text: 'Suas decisões são mais guiadas pela lógica e princípios objetivos do que por sentimentos e impacto nas pessoas?', axis: 'pensamento_sentimento', direction: 1 },
    { id: 'mbti_04', text: 'Você prefere ter um plano claro e estruturado em vez de deixar as opções abertas e decidir no momento?', axis: 'julgamento_percepcao', direction: 1 },
    { id: 'mbti_05', text: 'Você se considera mais uma pessoa prática e realista do que imaginativa e focada em possibilidades futuras?', axis: 'sensacao_intuicao', direction: -1 },
  ],
  strengths: [
    { id: 'str_01', text: 'Você naturalmente assume a liderança em uma situação de grupo.', axis: 'lideranca', direction: 1 },
    { id: 'str_02', text: 'Você sente uma satisfação genuína em ajudar seus colegas a terem sucesso.', axis: 'desenvolvedor', direction: 1 },
    { id: 'str_03', text: 'Diante de um problema complexo, você consegue facilmente enxergar padrões e conexões que outros não veem.', axis: 'estrategico', direction: 1 },
    { id: 'str_04', text: 'Você tem uma necessidade intrínseca de analisar dados e tomar decisões baseadas em evidências.', axis: 'analitico', direction: 1 },
    { id: 'str_05', text: 'Você é bom em organizar tarefas, cronogramas e recursos para atingir um objetivo.', axis: 'organizador', direction: 1 },
  ]
};
