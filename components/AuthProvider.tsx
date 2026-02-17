'use client';

import { SessionProvider } from 'next-auth/react';

function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SessionProvider>{children}</SessionProvider>;
}

export { AuthProvider };
export default AuthProvider;
