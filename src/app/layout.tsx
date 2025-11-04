
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { AppHeader } from '@/components/layout/header';
import { FirebaseClientProvider } from '@/firebase';
import { Chatbot } from '@/components/chatbot/Chatbot';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export const metadata = {
  title: 'SalesVue Dashboard',
  description: 'Data-driven decisions for your business.',
};

function AppLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
        <div className="relative flex min-h-screen">
            <AppSidebar />
            <div className="flex-1 flex flex-col">
                <AppHeader />
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                {children}
                </main>
            </div>
            <Chatbot />
        </div>
    )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <FirebaseClientProvider>
            <SidebarProvider>
              <AppLayout>
                  {children}
              </AppLayout>
            </SidebarProvider>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
