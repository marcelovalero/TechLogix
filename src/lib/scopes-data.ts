export const standardScopes: Record<string, string> = {
  'Arquitetura': 'Levantamento métrico, Estudo Preliminar, Anteprojeto, Projeto Executivo detalhado (plantas, cortes, fachadas), detalhamento de marcenaria e escolha de acabamentos.',
  'Estrutural': 'Cálculo de dimensionamento de infra e supraestrutura, locação de pilares, detalhamento de armaduras, fôrmas e especificações de concreto/aço conforme NBR 6118.',
  'Elétrica': 'Dimensionamento de carga, quadros de distribuição, diagrama unifilar, projeto de iluminação, tomadas e infraestrutura para lógica/dados conforme NBR 5410.',
  'Hidrossanitário': 'Projeto de água fria/quente, esgoto sanitário, águas pluviais, dimensionamento de reservatórios e esquemas isométricos.',
  'Gerenciamento de Obra': 'Coordenação de suprimentos, fiscalização técnica de campo, controle de cronograma físico-financeiro e gestão de contratos de terceiros.'
};

export const disciplineOptions = Object.keys(standardScopes);
