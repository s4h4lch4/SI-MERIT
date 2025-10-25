
import React, { ReactNode } from 'react';
import { useAppContext } from '../context/AppContext';
import { ShieldCheck, LogOut } from './Icons';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentUser, logout } = useAppContext();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-slate-700">SI-MERIT</h1>
            </div>
            {currentUser && (
              <div className="flex items-center space-x-4">
                <span className="hidden sm:inline text-sm text-slate-500">
                  Welcome, <span className="font-semibold">{currentUser.name}</span>
                </span>
                <button
                  onClick={logout}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  aria-label="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-8">
        <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} SI-MERIT Prototype.
          </p>
          <p className="font-semibold mt-1">
            Data dan hasil AI bersifat simulatif untuk keperluan hackathon AI ASN Digital 2025.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
