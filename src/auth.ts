import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';

import { findOrCreateMockApiUser } from '@/lib/api/mockapi';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],

  callbacks: {
    async jwt({ token, account, user }) {
      if (account && user) {
        const mockApiUser = await findOrCreateMockApiUser({
          provider: account.provider,
          providerAccountId: account.providerAccountId,
          email: user.email ?? '',
          name: user.name ?? '',
          image: user.image ?? '',
        });

        token.mockApiUserId = mockApiUser.id;
        token.authProvider = account.provider;
      }

      return token;
    },

    session({ session, token }) {
      if (session.user && typeof token.mockApiUserId === 'string') {
        session.user.id = token.mockApiUserId;
      }

      if (session.user && typeof token.authProvider === 'string') {
        session.user.provider = token.authProvider;
      }

      return session;
    },
  },
});
