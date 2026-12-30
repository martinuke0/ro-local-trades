import { requests } from '@/lib/data';

export default function Home() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Cereri active</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {requests.map((r) => (
          <div key={r.id} className="bg-white p-5 rounded-lg shadow border">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-lg">{r.title}</h3>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{r.category}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">{r.location} · {r.postedAt}</p>
            <p className="mt-3 text-gray-800">{r.description}</p>
            {r.budget && <p className="mt-2 font-medium text-green-700">Buget: {r.budget}</p>}
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Aplică / Contactează
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
