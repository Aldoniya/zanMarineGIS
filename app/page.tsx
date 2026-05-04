'use client';
import { useState } from 'react';
import { MapPin, CloudSun, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [comments, setComments] = useState<{name: string, text: string}[]>([
    {name: 'Ali J.', text: 'Great fishing spot near Mnemba!'},
    {name: 'Fatuma K.', text: 'Weather was perfect today.'}
  ]);

  return (
    <div className="h-screen flex flex-col bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <header className="h-16 flex items-center justify-between px-6 bg-slate-900 border-b border-slate-700 shadow-md">
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className='text-sky-400'>ZAN</span>MARINE GIS
        </h1>
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
          <Link href="/weather" className="hover:text-white">Weather</Link>
          <Link href="/login" className="hover:text-white">Login</Link>
          <Link href="/register" className="hover:text-white">Register</Link>
          <Link href="/admin" className="hover:text-red-400">Admin</Link>
          <span>Welcome, Capt. Hamisi</span>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-[280px_1fr_300px] overflow-hidden border-t border-slate-700">
        {/* Sidebar */}
        <aside className="bg-slate-900 p-6 flex flex-col gap-6 border-r border-slate-700">
            <section id="comment-section" className="flex flex-col gap-4">
              <h2 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Community Observations</h2>
              <div className="space-y-4">
                {comments.map((c, i) => (
                  <div key={i} className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <p className="font-bold text-sky-400 text-sm">{c.name}</p>
                    <p className="text-sm text-slate-300">{c.text}</p>
                  </div>
                ))}
              </div>
            </section>
        </aside>

        {/* Map Section */}
        <section id="map-section" className="bg-slate-950 relative border-r border-slate-700">
            <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur p-4 rounded-lg border border-slate-700 text-slate-200">
                <h2 className="text-sm font-bold flex items-center gap-2 text-white"><MapPin size={16} className='text-sky-400'/> Fishing Prospects</h2>
            </div>
            <div className="h-full flex items-center justify-center text-slate-700">
                [Interactive GIS Map]
            </div>
        </section>

        {/* Weather Component */}
        <section id="weather-section" className="bg-slate-900 p-6 flex flex-col gap-6">
          <h2 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2"><CloudSun size={16}/> 7-Day Prediction</h2>
          <div className="grid grid-cols-1 gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map(day => (
              <div key={day} className="flex justify-between items-center p-3 border-b border-slate-800">
                <span className="text-sm">Day {day}</span>
                <span className="text-xl">☀️</span>
                <span className="font-bold text-sky-400">28°C</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
