import type { AssessmentQuestion, AssessmentTestType } from './types';

export type AssessmentInfo = {
    id: string;
    title: AssessmentTestType;
    description: string;
}

export const assessments: AssessmentInfo[] = [
  { id: 'bigFive', title: 'Big Five', description: 'Analisa os cinco grandes traços de personalidade que moldam nossas interações e percepções.' },
  { id: 'disc', title: 'DISC', description: 'Mapeia seu perfil comportamental em quatro eixos: Dominância, Influência, Estabilidade e Cautela.' },
  { id: 'mbti', title: 'MBTI', description: 'Descubra seu tipo de personalidade baseado nas teorias de Carl Jung (simulado).' },
  { id: 'strengths', title: 'Pontos Fortes', description: 'Identifique seus principais talentos e pontos fortes, no estilo Gallup.' },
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
  ]
};
