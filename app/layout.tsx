import './globals.css';
import Header from '../components/Header';

export const metadata = {
  title: 'Streaming Dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="pt-20 max-w-7xl mx-auto px-4">{children}</main>
      </body>
    </html>
  );
}
