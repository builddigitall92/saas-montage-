import React from 'react';
import { Sparkles, LayoutDashboard } from 'lucide-react';
import { AppView } from '../types';
import { Button } from './Button';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => onNavigate(AppView.LANDING)}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow">
              <Sparkles size={18} fill="currentColor" className="text-white/90" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">
              AutoEdit
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => onNavigate(AppView.LANDING)} 
              className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              How it works
            </button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              Pricing
            </button>
            <div className="h-4 w-px bg-slate-200"></div>
            {currentView === AppView.DASHBOARD ? (
               <Button variant="outline" size="sm" onClick={() => onNavigate(AppView.UPLOAD)}>
                 New Project
               </Button>
            ) : (
               <Button 
                variant="ghost" 
                size="sm" 
                icon={<LayoutDashboard size={16} />}
                onClick={() => onNavigate(AppView.DASHBOARD)}
               >
                 Dashboard
               </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};