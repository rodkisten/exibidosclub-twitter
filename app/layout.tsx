import '@styles/globals.scss';
import { AuthContextProvider } from '@lib/context/auth-context';
import { ThemeContextProvider } from '@lib/context/theme-context';
import { AppHead } from '@components/common/app-head';
import type { ReactNode } from 'react';

export const metadata = {
  title: "Twitter - It's what's happening",
  description:
    'From breaking news and entertainment to sports and politics, get the full story with all the live commentary.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en'>
      <head>
        <AppHead />
      </head>
      <body>
        <AuthContextProvider>
          <ThemeContextProvider>{children}</ThemeContextProvider>
        </AuthContextProvider>
      </body>
    </html>
  );
}
