import React, { useState } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { TabType, NavItem } from '../types';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

const navItems: NavItem[] = [
  { id: 'BERANDA', label: 'Beranda' },
  { id: 'PPID', label: 'PPID' },
  { id: 'PENGADUAN', label: 'Pengaduan Masyarakat' },
];

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (id: TabType) => {
    setActiveTab(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-cyber-900/80 backdrop-blur-md supports-[backdrop-filter]:bg-cyber-900/60">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        
        {/* Logo Section */}
        <div 
          className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer group"
          onClick={() => handleNavClick('BERANDA')}
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full opacity-75 group-hover:opacity-100 blur transition duration-200"></div>
            <div className="relative bg-cyber-900 rounded-full p-2">
              <ShieldCheck className="w-8 h-8 text-cyber-cyan" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="self-center text-xl font-bold whitespace-nowrap text-white font-display tracking-wide">
              INSPEKTORAT
            </span>
            <span className="text-xs text-cyber-cyan tracking-[0.2em] uppercase">Kab. Tojo Una-Una</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
        >
          <span className="sr-only">Open main menu</span>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden w-full md:block md:w-auto">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-700 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`block py-2 px-3 rounded md:p-0 transition-all duration-300 relative group ${
                    activeTab === item.id
                      ? 'text-cyber-cyan font-bold'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-cyber-cyan transition-all duration-300 ${activeTab === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="w-full md:hidden mt-4 bg-cyber-800 rounded-lg border border-gray-700 shadow-xl overflow-hidden animate-in slide-in-from-top-5">
            <ul className="flex flex-col font-medium">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left py-3 px-4 border-b border-gray-700 hover:bg-gray-700 ${
                      activeTab === item.id ? 'text-cyber-cyan bg-gray-800' : 'text-gray-300'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;