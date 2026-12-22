
import type { Metadata } from 'next';
import { Poppins, PT_Sans } from 'next/font/google';
import './globals.css';
import { ClosetProvider } from '@/context/ClosetContext';
import { AuthProvider } from '@/context/AuthContext';
import { AuthWrapper } from '@/components/AuthWrapper';
import { Toaster } from "@/components/ui/toaster"
import { UIProvider } from '@/context/UIContext';
import { UserPreferencesProvider } from '@/context/UserPreferencesContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Analytics } from '@/components/Analytics';

// Downloaded once at build time and served from our own site. Loading them from Google in
// the browser left the page blank in mainland China, where Google can't be reached.
const headlineFont = Poppins({ subsets: ['latin'], weight: ['400', '600', '700'], display: 'swap', variable: '--font-headline' });
const bodyFont = PT_Sans({ subsets: ['latin'], weight: ['400', '700'], display: 'swap', variable: '--font-body' });

export const metadata: Metadata = {
  title: {
    default: "OOTD",
    template: `%s | OOTD`
  },
  description: 'AI-powered outfit generation and personal closet management.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${headlineFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <head>
        {/* Netlify inserts an HTML comment (plus a line break) near the top of <head>.
            React then sees nodes it did not render and abandons hydration with errors
            #418/#423. This runs while the page is still loading, before React starts,
            and removes stray comments and whitespace-only text from <head>. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var h=document.head,n=h&&h.firstChild;while(n){var next=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!n.nodeValue.trim()))h.removeChild(n);n=next;}})();`,
          }}
        />
      </head>
      <body className="font-body antialiased h-full" suppressHydrationWarning>
        <ErrorBoundary>
        <AuthProvider>
          <UserPreferencesProvider>
            <ClosetProvider>
              <UIProvider>
                <AuthWrapper>
                  {children}
                </AuthWrapper>
                <Toaster />
              </UIProvider>
            </ClosetProvider>
          </UserPreferencesProvider>
        </AuthProvider>
        </ErrorBoundary>
        <Analytics />
      </body>
    </html>
  );
}
