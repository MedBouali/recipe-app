import type { ReactNode } from 'react';

import { Header } from '@/components/layout/Header';

export default function MainLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <Header />

      <main className="flex-1">{children}</main>
    </>
  );
}
