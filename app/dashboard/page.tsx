'use client';
import { MapPin, CloudSun, UserCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="h-screen bg-slate-950 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">User Dashboard</h1>
        <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-700">
            <UserCircle size={20}/>
            <span>Capt. Hamisi</span>
        </div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><MapPin className="text-sky-400"/> My Favorite Sites</h2>
            <p className="text-slate-400">Save and monitor your top fishing locations.</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><CloudSun className="text-sky-400"/> Local Weather Alerts</h2>
            <p className="text-slate-400">Receive notifications for changing conditions.</p>
        </div>
      </div>
    </div>
  );
}
