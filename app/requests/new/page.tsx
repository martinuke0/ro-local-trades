'use client';
import { useState } from 'react';

export default function NewRequest() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 p-6 rounded">
        <h2 className="text-xl font-bold text-green-800">Cerere postată!</h2>
        <p className="mt-2">Meseriașii din zona ta vor vedea cererea. Te contactăm pe WhatsApp în maxim 2 ore.</p>
      </div>
    );
  }

  return (
    <form
      className="bg-white p-6 rounded-lg shadow max-w-lg"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <h2 className="text-2xl font-bold mb-4">Postează o cerere</h2>
      <label className="block mb-2">Titlu
        <input required className="w-full border p-2 rounded mt-1" placeholder="Ex: Instalare panouri 6kW" />
      </label>
      <label className="block mb-2">Categorie
        <select className="w-full border p-2 rounded mt-1">
          <option>electrician</option>
          <option>solar</option>
          <option>plumber</option>
          <option>handyman</option>
        </select>
      </label>
      <label className="block mb-2">Locație
        <input required className="w-full border p-2 rounded mt-1" placeholder="Oraș / Județ" />
      </label>
      <label className="block mb-4">Descriere
        <textarea required className="w-full border p-2 rounded mt-1 h-24" />
      </label>
      <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-medium">
        Trimite cererea
      </button>
    </form>
  );
}
