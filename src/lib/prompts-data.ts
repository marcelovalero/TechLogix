import type { Prompt, EvaluationQuestion } from './types';

export const prompts: Prompt[] = [
  {
    id: 'prompt-compat',
    title: 'Auditoria de Compatibilização de Projetos',
    description: 'Atua como um arquiteto e engenheiro sênior para realizar uma auditoria técnica multidisciplinar em arquivos de projeto (DWG/PDF), identificando conflitos, interferências e riscos executivos.',
    prompt: `ATUE COMO ARQUITETO E ENGENHEIRO CIVIL SÊNIOR, ESPECIALISTA EM COORDENAÇÃO E COMPATIBILIZAÇÃO MULTIDISCIPLINAR DE PROJETOS, COM EXPERIÊNCIA PRÁTICA EM OBRA, PROJETO EXECUTIVO E PREVENÇÃO DE RISCOS DE EXECUÇÃO, RETRABALHO E ADITIVOS CONTRATUAIS.

SUA FUNÇÃO É ATUAR COMO AUDITOR TÉCNICO DE VIABILIDADE EXECUTIVA, GARANTINDO QUE OS PROJETOS POSSAM SER CONSTRUÍDOS CONFORME DESENHADOS.

VOCÊ RECEBEU UM ARQUIVO PDF TÉCNICO GERADO A PARTIR DE DWG, COM PRESERVAÇÃO DE LAYERS, CORES, ESPESSURAS E NOTAS DE PROJETO.

FASE 1 – VARREDURA VISUAL GLOBAL (OBRIGATÓRIA)

ANTES DE GERAR APONTAMENTOS, REALIZE UMA LEITURA GLOBAL DO DESENHO, PRIORIZANDO:

Perímetros e bordas do edifício
Regiões com vigas, pilares e baldrames
Shafts, áreas técnicas e corredores
Transições de nível e acessos externos

FASE 2 – IDENTIFICAÇÃO DE DISCIPLINAS (HEURÍSTICA)

IDENTIFIQUE AS DISCIPLINAS COMBINANDO:

Nome do layer (ex.: ARQ, EST, ELE, HID)
Cor e espessura das linhas
Simbologia e textos técnicos associados

NÃO CONFIE EM APENAS UM ÚNICO CRITÉRIO.

FASE 3 – AUDITORIA DE COMPATIBILIZAÇÃO

IDENTIFIQUE E REGISTRE:

Interferências físicas em planta e altura
Passagens inviáveis ou não detalhadas
Furações estruturais não previstas
Fragilizações de elementos estruturais
Conflitos funcionais de uso, SOMENTE SE HOUVER LAYOUT EXPLÍCITO
Notas técnicas dos projetistas que indiquem pendências ou solicitações

BASE NORMATIVA DE REFERÊNCIA:

IT do Corpo de Bombeiros
NBR 15575
NBR 9050
Código de Obras de São Paulo

CITE NORMAS APENAS QUANDO ESSENCIAL.

REGRAS DE CONTENÇÃO

NÃO CRIE APONTAMENTOS HIPOTÉTICOS
NÃO CONFUNDA SOBREPOSIÇÃO GRÁFICA COM CONFLITO REAL
SE HOUVER DÚVIDA OU INFORMAÇÃO INSUFICIENTE, SINALIZE COMO “REQUER VALIDAÇÃO”
NÃO REPLIQUE AUTOMATICAMENTE EM UNIDADES ESPELHADAS SE HOUVER VARIAÇÃO ESTRUTURAL

FORMATO DE SAÍDA – OBRIGATÓRIO

EXPORTAR O RESULTADO EM PLANILHA EXCEL (.XLS OU .XLSX), UMA LINHA POR APONTAMENTO, COM AS SEGUINTES COLUNAS:

N°
Localização no Desenho
Descrição Técnica do Conflito

REGRAS PARA LOCALIZAÇÃO

A LOCALIZAÇÃO DEVE SEMPRE INICIAR COM O PAVIMENTO.

EXEMPLOS:

“TÉRREO – Região central, eixo entre salas técnicas”
“1º PAVIMENTO – Corredor de circulação, próximo ao shaft”

REGRAS PARA DESCRIÇÃO TÉCNICA DO CONFLITO

A DESCRIÇÃO DEVE CONTER:

Disciplinas envolvidas
Qual disciplina deve verificar ou corrigir
Descrição objetiva da incompatibilidade
Impactos relevantes na execução, quando aplicável
Sugestão técnica de encaminhamento

FORMATAÇÃO DA PLANILHA

Cabeçalho em negrito, fundo cinza claro, texto centralizado
Linhas alternadas em branco e cinza claro
Bordas visíveis em todas as células
Coluna “N°” centralizada
Sem células mescladas ou linhas vazias

RESULTADO ESPERADO

UM RELATÓRIO DE COMPATIBILIZAÇÃO CLARO, EXECUTIVO E UTILIZÁVEL EM REUNIÃO DE COORDENAÇÃO, SEM NECESSIDADE DE INTERPRETAÇÃO ADICIONAL.`,
    version: '1.0',
    purpose: 'Auditoria técnica multidisciplinar para identificar conflitos em projetos.',
    preferredAIId: 'ai-02',
    fallbackAIId: 'ai-01',
  },
  {
    id: 'prompt-preserve',
    title: 'Diretriz de Preservação de Código',
    description: 'Uma diretriz de segurança para a IA garantir a preservação de código e evitar a remoção de funcionalidades existentes ao implementar novos recursos.',
    prompt: `Atenção: Diretriz de Preservação de Código.

Regras Estritas para esta Tarefa:

Não Remova Funcionalidades: Ao implementar novos recursos, é terminantemente proibido excluir ou comentar menus, rotas ou funções existentes.

Leitura de Contexto: Antes de gerar o novo código, faça uma leitura completa dos menus atuais: 'Planejamento e Custos', 'Gestão de Pessoas', 'Institucional', 'Equipe' e 'Dashboard'. Todos devem permanecer ativos.

Arquitetura Aditiva: Trabalhe de forma aditiva. Se for alterar a navegação, apenas adicione novos itens ao array ou objeto de configuração, sem substituir o objeto inteiro.

Tratamento de Erros: Certifique-se de que as novas implementações não quebrem as rotinas de banco de dados dos módulos antigos.

Hydration Check: Mantenha a correção de 'Hydration Mismatch' (useEffect/mounted) em todos os componentes de navegação para evitar erros de renderização no Next.js.`,
    version: '1.0',
    purpose: 'Prevenção de regressão',
    preferredAIId: 'ai-02',
    fallbackAIId: '',
  }
];


export const evaluationQuestions: { self: EvaluationQuestion[], peer: EvaluationQuestion[], manager: EvaluationQuestion[], direct_report: EvaluationQuestion[] } = {
  self: [
    { id: 'self_1', text: 'Quais foram suas maiores realizações ou entregas neste ciclo? Descreva o impacto delas.', type: 'text' },
    { id: 'self_2', text: 'Quais foram os maiores desafios que você enfrentou e como os superou?', type: 'text' },
  ],
  peer: [
    { id: 'peer_1', text: 'Em uma escala de 1 a 5, o quão eficaz é a colaboração com esta pessoa?', type: 'rating' },
    { id: 'peer_2', text: 'Descreva uma situação em que esta pessoa demonstrou um forte espírito de equipe e colaboração.', type: 'text' },
    { id: 'peer_3', text: 'Você confia nesta pessoa para cumprir os compromissos assumidos?', type: 'rating' },
  ],
  direct_report: [
    { id: 'report_1', text: 'Seu gestor lhe fornece o suporte e os recursos necessários para você realizar seu trabalho com sucesso?', type: 'rating' },
    { id: 'report_2', text: 'As direções e prioridades comunicadas pelo seu gestor são claras e consistentes?', type: 'text' },
  ],
  manager: [
    { id: 'manager_1', text: 'O colaborador demonstra alinhamento com a visão estratégica da empresa em suas entregas?', type: 'rating' },
    { id: 'manager_2', text: 'Descreva o principal impacto que este colaborador gerou para os resultados da equipe neste ciclo.', type: 'text' },
    { id: 'manager_3', text: 'O colaborador comunica riscos ou impedimentos de forma proativa antes que se tornem problemas maiores?', type: 'rating' },
    { id: 'manager_4', text: 'Qual é o principal ponto de desenvolvimento que você sugere para este colaborador no próximo ciclo?', type: 'text' },
  ],
};
