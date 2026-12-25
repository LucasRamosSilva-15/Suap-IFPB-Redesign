import type { Metadata } from 'next';
import { DashboardMotionProvider } from '@/presentation/components/shared';

export const metadata: Metadata = {
  title: 'SUAP IFPB • Painel do Estudante',
  description: 'Sistema Unificado de Administração Pública - Instituto Federal da Paraíba',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardMotionProvider>
      <div className="min-h-screen skeuo-canvas-linen">{children}</div>
    </DashboardMotionProvider>
  );
}

