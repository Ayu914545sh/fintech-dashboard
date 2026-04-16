import './globals.css';
import StoreProvider from './StoreProvider';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Fintech Dashboard | Investor & Corporate',
  description: 'A modern, interactive and data-rich web dashboard for investors and corporates.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Navbar />
          <main className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
            {children}
          </main>
        </StoreProvider>
      </body>
    </html>
  );
}
