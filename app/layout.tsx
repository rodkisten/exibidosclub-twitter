import '@styles/globals.scss';
import { AuthContextProvider } from '@lib/context/auth-context';
import { ThemeContextProvider } from '@lib/context/theme-context';
import { SocketContextProvider } from '@lib/context/web-socket-context';
import { AppHead } from '@components/common/app-head';
import type { ReactNode } from 'react';

export const metadata = {
  title: "Twitter - It's what's happening",
  description:
    'From breaking news and entertainment to sports and politics, get the full story with all the live commentary.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <AppHead />
      </head>
      <body>
        <AuthContextProvider>
          <SocketContextProvider>
            <ThemeContextProvider>{children}</ThemeContextProvider>
          </SocketContextProvider>
        </AuthContextProvider>
      </body>
    </html>
  );
}
