import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import Campaigns from './components/Campaigns';
import InsightsHub from './components/InsightsHub';
import AIChat from './components/AIChat';
import { ViewState, UserSettings, Audience } from './types';
import { MOCK_AUDIENCES } from './services/mockData';
import { Users, Plus } from 'lucide-react';

const DefaultSettings: UserSettings = {
  agencyName: '',
  logoUrl: null,
  fbAppId: '',
  fbAppSecret: '',
  fbAccessToken: '',
  sqlHost: '',
  sqlUser: '',
  sqlPass: '',
  sqlDb: '',
  geminiApiKey: '',
  theme: 'dark'
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [settings, setSettings] = useState<UserSettings>(DefaultSettings);

  // Theme Handling
  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard />;
      case ViewState.SETTINGS:
        return <Settings settings={settings} onSave={setSettings} />;
      case ViewState.CAMPAIGNS:
        return <Campaigns apiKey={settings.geminiApiKey} />;
      case ViewState.INSIGHTS:
        return <InsightsHub apiKey={settings.geminiApiKey} />;
      case ViewState.AUDIENCES:
        return <AudiencesView />;
      case ViewState.REPORTS:
        return <ReportsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        logoUrl={settings.logoUrl}
        agencyName={settings.agencyName}
      />
      <main className="flex-1 ml-64 h-screen overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto">
           {renderContent()}
        </div>
      </main>
      <AIChat apiKey={settings.geminiApiKey} />
    </div>
  );
};

// Placeholder components for brevity in single-file response context, 
// usually these would be separate files but we merge simple ones here.

const AudiencesView = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Audience Management</h2>
           <p className="text-gray-500 dark:text-gray-400">Manage and create custom audiences.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">
            <Plus size={18} /> Create Audience
        </button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_AUDIENCES.map((aud) => (
            <div key={aud.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:border-brand-500 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                    <div className="bg-brand-50 dark:bg-brand-900/20 p-2 rounded-lg text-brand-600 dark:text-brand-400">
                        <Users size={20} />
                    </div>
                    <span className={`px-2 py-1 text-xs rounded font-medium ${aud.status === 'Ready' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700'}`}>
                        {aud.status}
                    </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-brand-500 transition-colors">{aud.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{aud.description}</p>
                <div className="flex justify-between items-center text-sm border-t border-gray-100 dark:border-gray-700 pt-4">
                    <span className="text-gray-500">Size</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{aud.size.toLocaleString()}</span>
                </div>
            </div>
        ))}
    </div>
  </div>
);

const ReportsView = () => (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Detailed Reports</h2>
            <button className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300">Export PDF</button>
       </div>
       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full mx-auto flex items-center justify-center mb-4">
                <span className="text-3xl">📊</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Report Generation</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mt-2">
                Select your parameters to generate a comprehensive PDF report including all AI insights and chart data.
            </p>
       </div>
    </div>
);

export default App;
