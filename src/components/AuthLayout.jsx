import React, { useEffect, useState } from 'react';
import { Moon, Sun, TrendingUp } from 'lucide-react';

const AuthLayout = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="flex min-h-screen w-full animate-fade-in">
      <button 
        className="absolute top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm hover:scale-105 hover:shadow-md transition-all duration-300"
        onClick={toggleTheme} 
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>

      <div className="flex-1 flex flex-col justify-center items-center p-8 relative z-10">
        {children}
      </div>

      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-brand-primary to-brand-secondary text-white flex-col justify-center p-16">
        <div className="absolute rounded-full bg-white/10 backdrop-blur-md z-0 w-[400px] h-[400px] -top-24 -right-24"></div>
        <div className="absolute rounded-full bg-white/10 backdrop-blur-md z-0 w-[300px] h-[300px] -bottom-12 -left-12"></div>
        
        <div className="relative z-10 max-w-[500px]">
          <h1 className="text-5xl font-bold leading-tight mb-4 text-white">Elevate Your Customer Relationships</h1>
          <p className="text-lg text-white/80 mb-8">
            Join the most powerful CRM platform designed for modern teams. 
            Streamline your workflow, boost sales, and delight your customers.
          </p>
          
          <div className="mt-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl animate-slide-in">
            <div className="flex gap-2 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1 bg-white/5 rounded-lg h-[150px] p-4 flex flex-col gap-2">
                <div className="h-2.5 w-4/5 bg-white/20 rounded"></div>
                <div className="h-2.5 w-3/5 bg-white/20 rounded"></div>
                <div className="h-2.5 w-full bg-white/20 rounded"></div>
              </div>
              <div className="col-span-2 flex flex-col gap-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span>Revenue Growth</span>
                  <TrendingUp size={16} />
                </div>
                <div className="bg-white/10 rounded-lg h-[100px] relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 w-full h-3/5 bg-gradient-to-t from-white/20 to-transparent" style={{ clipPath: 'polygon(0 100%, 0 50%, 20% 30%, 40% 60%, 60% 20%, 80% 40%, 100% 10%, 100% 100%)' }}></div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div className="bg-white/5 rounded-lg h-10"></div>
                  <div className="bg-white/5 rounded-lg h-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
