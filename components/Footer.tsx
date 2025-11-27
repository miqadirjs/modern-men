import React from 'react';
import { Scissors } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark/50 backdrop-blur-lg py-12 border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2 group cursor-pointer">
           <div className="p-2 bg-brand-accent rounded-lg shadow-md group-hover:rotate-12 transition-transform">
             <Scissors className="h-5 w-5 text-brand-dark" />
           </div>
           <span className="font-bold text-xl text-white">The Modern Man</span>
        </div>

        <div className="text-brand-light/60 text-sm text-center md:text-right font-medium">
          <p>&copy; {new Date().getFullYear()} The Modern Man. Designed with Precision.</p>
        </div>
      </div>
    </footer>
  );
};