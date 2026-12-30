export type TradeRequest = {
  id: string;
  title: string;
  category: 'electrician' | 'solar' | 'plumber' | 'handyman';
  location: string;
  description: string;
  budget?: string;
  postedAt: string;
};

export type Provider = {
  id: string;
  name: string;
  category: string;
  location: string;
  rating: number;
  jobsDone: number;
  phone: string;
};

export const requests: TradeRequest[] = [
  { id: '1', title: 'Instalare panouri fotovoltaice 5kW', category: 'solar', location: 'Cluj-Napoca', description: 'Casă 120mp, acoperiș țiglă. Vreau ofertă completă cu proiect.', budget: '15000-20000 RON', postedAt: '2026-12-28' },
  { id: '2', title: 'Electrician - schimbare tablou electric', category: 'electrician', location: 'Timișoara', description: 'Tablou vechi, vreau upgrade la 32A + siguranțe noi.', budget: '800-1200 RON', postedAt: '2026-12-29' },
  { id: '3', title: 'Instalator apă - scurgere baie', category: 'plumber', location: 'Iași', description: 'Scurgere sub chiuvetă, urgent.', postedAt: '2026-12-30' },
];

export const providers: Provider[] = [
  { id: 'p1', name: 'Andrei Popescu', category: 'Electrician + Solar', location: 'Cluj', rating: 4.8, jobsDone: 47, phone: '0740123456' },
  { id: 'p2', name: 'SC GreenInstall SRL', category: 'Solar & Heat Pumps', location: 'Timișoara', rating: 4.9, jobsDone: 112, phone: '0722987654' },
  { id: 'p3', name: 'Mihai Ionescu', category: 'Instalator', location: 'Iași', rating: 4.6, jobsDone: 23, phone: '0755112233' },
];
