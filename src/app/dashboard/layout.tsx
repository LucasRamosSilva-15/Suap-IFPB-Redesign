import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SUAP IFPB • Painel do Estudante',
  description: 'Sistema Unificado de Administração Pública - Instituto Federal da Paraíba',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen skeuo-canvas-linen">{children}</div>;
}

