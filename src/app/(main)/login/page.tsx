'use client';

import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { SiGoogle } from '@icons-pack/react-simple-icons';
import { Utensils } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function LoginPage() {
  return (
    <section
      aria-labelledby="login-title"
      className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6 py-16"
    >
      <div className="w-full max-w-md rounded-card border border-border bg-surface p-8 text-center shadow-card">
        <Link href="/" aria-label="Savorly home" className="mb-6 inline-flex items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white">
            <Utensils size={20} />
          </span>
          <span className="text-2xl font-bold tracking-tight text-foreground">
            Savorly<span className="text-primary">.</span>
          </span>
        </Link>
        <h1 id="login-title" className="text-xl font-medium tracking-tight text-foreground">
          Log in to your account
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Sign in with Google to save your favorite recipes and build your cookbook.
        </p>
        <Button
          variant="outline"
          className="mt-8 px-8"
          onClick={() => signIn('google', { redirectTo: '/' })}
        >
          <SiGoogle size={18} color="#f46042" aria-hidden="true" />
          Continue with Google
        </Button>
      </div>
    </section>
  );
}
