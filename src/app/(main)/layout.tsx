import type { ReactNode } from 'react';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { auth } from '@/auth';

export default async function MainLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const session = await auth();

  return (
    <>
      <Header user={session?.user ?? null} />

      <main className="flex-1 pb-24 md:pb-0">{children}</main>

      <Footer />

      <MobileNavigation />
    </>
  );
}
