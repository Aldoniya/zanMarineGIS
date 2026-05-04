'use client';
import { User, Mail, Lock } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-bold text-white mb-6">Create Account</h1>
        <form className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-3 text-slate-500" size={18}/>
            <input type="text" placeholder="Full Name" className="w-full bg-slate-950 border border-slate-700 p-3 pl-10 rounded-lg text-white" />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-500" size={18}/>
            <input type="email" placeholder="Email" className="w-full bg-slate-950 border border-slate-700 p-3 pl-10 rounded-lg text-white" />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-500" size={18}/>
            <input type="password" placeholder="Password" className="w-full bg-slate-950 border border-slate-700 p-3 pl-10 rounded-lg text-white" />
          </div>
          <button className="w-full bg-sky-600 hover:bg-sky-500 text-white p-3 rounded-lg font-semibold">Sign Up</button>
        </form>
        <p className="text-slate-400 text-sm mt-4 text-center">
          Already have an account? <Link href="/login" className="text-sky-400 hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
}
