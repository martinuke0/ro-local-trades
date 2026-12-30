import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RO Local Trades | Electricieni, instalatori, meseriasi',
  description: 'Găsește rapid electricieni, instalatori fotovoltaice și alți meseriași în România',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>
        <header className="bg-white shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-700">RO Local Trades</h1>
            <nav className="space-x-4">
              <a href="/" className="hover:text-blue-600">Cereri</a>
              <a href="/providers" className="hover:text-blue-600">Meseriași</a>
              <a href="/requests/new" className="bg-blue-600 text-white px-3 py-1 rounded">Postează cerere</a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
