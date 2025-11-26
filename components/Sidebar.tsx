import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, Megaphone, Users, FileBarChart, Sparkles, Settings as SettingsIcon } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  logoUrl: string | null;
  agencyName: string;
}

const NavItem: React.FC<{ 
  view: ViewState; 
  current: ViewState; 
  icon: React.ReactNode; 
  label: string; 
  onClick: (v: ViewState) => void 
}> = ({ view, current, icon, label, onClick }) => (
  <button
    onClick={() => onClick(view)}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      current === view 
        ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30' 
        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, logoUrl, agencyName }) => {
  return (
    <aside className="w-64 bg-gray-900 h-screen fixed left-0 top-0 flex flex-col border-r border-gray-800 z-50">
      <div className="p-6 border-b border-gray-800 flex items-center gap-3">
        {logoUrl ? (
             <img src={logoUrl} alt="Logo" className="w-8 h-8 object-contain bg-white rounded" />
        ) : (
             <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
             </div>
        )}
        <h1 className="text-white font-bold text-lg tracking-tight truncate">{agencyName || "Adastra AI"}</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-2">
        <NavItem 
          view={ViewState.DASHBOARD} 
          current={currentView} 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          onClick={onChangeView} 
        />
        <NavItem 
          view={ViewState.CAMPAIGNS} 
          current={currentView} 
          icon={<Megaphone size={20} />} 
          label="Campaigns" 
          onClick={onChangeView} 
        />
        <NavItem 
          view={ViewState.INSIGHTS} 
          current={currentView} 
          icon={<Sparkles size={20} />} 
          label="AI Insights Hub" 
          onClick={onChangeView} 
        />
        <NavItem 
          view={ViewState.AUDIENCES} 
          current={currentView} 
          icon={<Users size={20} />} 
          label="Audiences" 
          onClick={onChangeView} 
        />
        <NavItem 
          view={ViewState.REPORTS} 
          current={currentView} 
          icon={<FileBarChart size={20} />} 
          label="Reports" 
          onClick={onChangeView} 
        />
      </nav>

      <div className="p-4 border-t border-gray-800">
        <NavItem 
          view={ViewState.SETTINGS} 
          current={currentView} 
          icon={<SettingsIcon size={20} />} 
          label="Settings" 
          onClick={onChangeView} 
        />
      </div>
    </aside>
  );
};

export default Sidebar;
