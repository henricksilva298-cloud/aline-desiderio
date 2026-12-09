import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Aline & Desidério Refrigeração — Sistema de Gestão',
  description: 'Sistema de gestão: agenda, clientes, ordens de serviço, financeiro, estoque e mais.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
