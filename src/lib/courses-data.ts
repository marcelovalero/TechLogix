import type { Course } from './types';

export const courses: Course[] = [
  {
    id: 'com-001',
    title: 'Comunicação Não-Violenta para Obras',
    instructor: 'Marcelo Valero',
    type: 'Interno',
    tags: ['comunicação', 'soft skills', 'resolução de conflitos'],
    description: 'Aprenda a aplicar os princípios da Comunicação Não-Violenta (CNV) no ambiente dinâmico da construção civil para resolver conflitos, dar feedbacks construtivos e melhorar a colaboração entre equipes.',
    recommendationMapping: {
      disc: ['D', 'C'], // Recomendado para perfis Dominantes e Cautelosos
      bigFive: ['low_agreeableness'], // Recomendado para quem pontua baixo em Amabilidade
      mbti: [],
      strengths: [],
    },
  },
  {
    id: 'lid-001',
    title: 'Liderança Situacional para Gestores de Projeto',
    instructor: 'Elke Bochniak',
    type: 'Interno',
    tags: ['liderança', 'gestão', 'equipe'],
    description: 'Desenvolva a habilidade de adaptar seu estilo de liderança a cada situação e a cada membro da equipe, aumentando a eficácia, a motivação e os resultados do seu projeto.',
    recommendationMapping: {
      disc: [],
      bigFive: [],
      mbti: ['INTJ', 'ISTJ'], // Recomendado para perfis que tendem a ser mais rígidos
      strengths: ['Comando', 'Estratégico'],
    },
  },
  {
    id: 'tec-001',
    title: 'Leitura e Interpretação de Projetos no Autocad',
    instructor: 'Juliana Palhuca',
    type: 'Externo',
    tags: ['técnico', 'autocad', 'projetos'],
    description: 'Curso essencial para profissionais de obra que precisam ler, interpretar e identificar inconsistências em projetos de arquitetura e complementares diretamente no formato DWG.',
    recommendationMapping: {
      disc: [],
      bigFive: [],
      mbti: [],
      strengths: [],
    },
  },
  {
    id: 'prod-001',
    title: 'Gestão de Produtividade com Metodologia Lean',
    instructor: 'Consultoria Externa',
    type: 'Externo',
    tags: ['produtividade', 'lean construction', 'processos'],
    description: 'Aprenda a identificar e eliminar desperdícios no canteiro de obras, otimizando o fluxo de trabalho e aumentando a produtividade da sua equipe com os princípios da construção enxuta.',
    recommendationMapping: {
      disc: ['S', 'C'], // Recomendado para perfis Estáveis e Cautelosos
      bigFive: ['high_conscientiousness'], // Para quem já é organizado e quer otimizar
      mbti: [],
      strengths: ['Organização', 'Disciplina'],
    },
  },
];
