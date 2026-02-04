import React from 'react';
import { HeaderProps } from '../types';
import { Presentation, LayoutGrid, Share2 } from 'lucide-react';

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2 rounded-lg shadow-sm text-white">
              <Presentation size={20} />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-slate-900 leading-none">{title}</h1>
              {subtitle && <span className="text-xs text-slate-500 font-medium mt-1">{subtitle}</span>}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
              <LayoutGrid size={16} />
              <span>Grid View</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors shadow-sm">
              <Share2 size={16} />
              <span className="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
