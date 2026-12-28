import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import '@fontsource/commit-mono/400.css';
import './globals.css';
import Navbar from '@/components/Navbar';
import { totalMerged, totalRepos } from '@/data/contributions';

const title = 'Pradeep Ramola, agentic AI engineer';
const description = `Agentic AI and full-stack engineer with ${totalMerged} pull requests merged across ${totalRepos} open source projects, including Azure, VS Code, PyTorch and Adobe repositories.`;

export const metadata: Metadata = {
  metadataBase: new URL('https://pradeep-ramola.github.io'),
  title,
  description,
  authors: [{ name: 'Pradeep Ramola' }],
  openGraph: { title, description, url: '/', type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
