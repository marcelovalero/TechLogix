'use server';

import * as React from 'react';
import { Resend } from 'resend';
import { ProposalEmail } from '@/components/emails/proposal-email';

interface SendProposalEmailInput {
    clientName: string;
    clientEmail: string;
    projectName: string;
    architectName: string;
    totalValue: string;
    version: string;
}

export async function sendProposalEmail(input: SendProposalEmailInput) {
  if (!process.env.RESEND_API_KEY) {
    console.error('Resend API key is not configured.');
    return {
      success: false,
      error: 'O serviço de e-mail não está configurado. Por favor, contate o administrador.',
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const data = await resend.emails.send({
      from: 'Berton Engenharia <onboarding@resend.dev>',
      to: [input.clientEmail],
      subject: `Proposta Comercial: Projeto ${input.projectName} - Versão ${input.version}`,
      react: ProposalEmail({
          clientName: input.clientName,
          projectName: input.projectName,
          architectName: input.architectName,
          totalValue: input.totalValue,
          version: input.version,
      }) as React.ReactElement,
    });

    if (data.error) {
        console.error('Resend API Error:', data.error);
        return { success: false, error: data.error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Failed to send email:', error);
    const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro desconhecido.';
    return { success: false, error: errorMessage };
  }
}
