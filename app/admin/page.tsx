'use client';
import { ShieldAlert, Users, Database, Settings } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl font-bold mb-8 text-red-400">Admin Control Panel</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
            {title: 'Users', icon: Users, count: '1,204'},
            {title: 'Data Feeds', icon: Database, count: 'Active'},
            {title: 'Security Alerts', icon: ShieldAlert, count: '0'},
            {title: 'Settings', icon: Settings, count: '-'}
        ].map(item => (
            <div key={item.title} className="bg-slate-900 p-6 rounded-xl border border-slate-700">
                <item.icon className="text-red-400 mb-2"/>
                <div className="text-sm text-slate-400">{item.title}</div>
                <div className="text-xl font-bold">{item.count}</div>
            </div>
        ))}
      </div>
    </div>
  );
}
