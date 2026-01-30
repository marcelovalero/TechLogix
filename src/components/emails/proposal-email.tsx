import * as React from 'react';

interface ProposalEmailProps {
  projectName: string;
  clientName: string;
  architectName: string;
  totalValue: string;
  version: string;
}

export const ProposalEmail: React.FC<Readonly<ProposalEmailProps>> = ({
  projectName,
  clientName,
  architectName,
  totalValue,
  version,
}) => (
  <div style={{ fontFamily: 'sans-serif', lineHeight: '1.6' }}>
    <h1 style={{ color: '#293B5F' }}>Proposta Comercial: {projectName}</h1>
    <p>Prezado(a) {clientName},</p>
    <p>
      Espero que esteja tudo bem.
    </p>
    <p>
      Conforme solicitado, estamos enviando a proposta comercial referente ao projeto <strong>{projectName}</strong> (versão <strong>{version}</strong>), elaborado em conjunto com o arquiteto(a) {architectName}.
    </p>
    <p>
      O valor total da proposta é de <strong>R$ {totalValue}</strong>.
    </p>
    <p>
      O documento detalhado com todos os itens do orçamento está em anexo nesta mensagem.
    </p>
    <p>
      Permanecemos à sua inteira disposição para esclarecer quaisquer dúvidas.
    </p>
    <br />
    <p>Atenciosamente,</p>
    <p>
      <strong>Equipe Berton Engenharia</strong>
    </p>
  </div>
);
