
import React from 'react';
import { User } from '../types';
import { storageService } from '../services/storageService';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar/Nav */}
      <nav className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 flex flex-col h-auto md:h-screen sticky top-0 z-40">
        <div className="p-6">
          <a href="#/books" className="flex items-center gap-2 mb-8 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-book-open text-white"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Book Tracker</h1>
          </a>

          <div className="space-y-1">
            <a href="#/books/new" className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 rounded-md transition-colors font-medium">
              <i className="fa-solid fa-plus w-5"></i>
              Add New Book
            </a>
          </div>
        </div>

        <div className="mt-auto p-6 border-t border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
              {user?.email?.[0].toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">{user?.email}</p>
              <p className="text-xs text-slate-500">Free Account</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors font-medium text-sm"
          >
            <i className="fa-solid fa-arrow-right-from-bracket w-5"></i>
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;
