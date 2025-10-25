
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ShieldCheck } from '../components/Icons';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate password too. Here we just need email.
    if (!email) {
      setError('Email is required.');
      return;
    }
    const success = login(email);
    if (!success) {
      setError('User not found. Please use a valid dummy email.');
    } else {
      setError('');
    }
  };
  
  const quickLogin = (email: string) => {
      setEmail(email);
      setPassword('password'); // Dummy password
      const success = login(email);
      if(!success) setError('User not found.');
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-xl rounded-2xl p-8">
          <div className="text-center mb-8">
            <div className="inline-block bg-secondary p-4 rounded-full mb-4">
              <ShieldCheck className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800">SI-MERIT</h1>
            <p className="text-slate-500 mt-2">Sistem Meritokrasi Terpadu Berbasis AI</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g., ahmad@asn.go.id"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="password"  className="block text-sm font-medium text-slate-600 mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter any password"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
            
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-300"
            >
              Login
            </button>
          </form>
          
          <div className="mt-6">
            <p className="text-center text-sm text-slate-500 mb-2">Quick Login (for Demo)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <button onClick={() => quickLogin('ahmad@asn.go.id')} className="w-full bg-slate-200 text-slate-700 py-2 px-2 rounded-md hover:bg-slate-300 transition">ASN</button>
                <button onClick={() => quickLogin('sinta@asn.go.id')} className="w-full bg-slate-200 text-slate-700 py-2 px-2 rounded-md hover:bg-slate-300 transition">CPNS</button>
                <button onClick={() => quickLogin('supervisor@asn.go.id')} className="w-full bg-slate-200 text-slate-700 py-2 px-2 rounded-md hover:bg-slate-300 transition">Supervisor</button>
                <button onClick={() => quickLogin('reviewer1@asn.go.id')} className="w-full bg-slate-200 text-slate-700 py-2 px-2 rounded-md hover:bg-slate-300 transition">Reviewer</button>
            </div>
          </div>
        </div>
         <p className="text-center text-xs text-slate-500 mt-6">
            Data simulatif untuk Hackathon AI ASN Digital 2025.
          </p>
      </div>
    </div>
  );
};

export default Login;
