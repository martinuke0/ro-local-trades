import { providers } from '@/lib/data';

export default function Providers() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Meseriași verificați</h2>
      <div className="grid gap-4">
        {providers.map((p) => (
          <div key={p.id} className="bg-white p-5 rounded-lg shadow flex justify-between items-center">
            <div>
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-gray-600">{p.category} · {p.location}</p>
              <p className="text-sm">★ {p.rating} · {p.jobsDone} lucrări</p>
            </div>
            <a href={`tel:${p.phone}`} className="bg-green-600 text-white px-4 py-2 rounded">
              Sună
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
