import React, { useState, useRef } from 'react';
import { UserSettings } from '../types';
import { Save, Database, Key, Server, CheckCircle, Upload, AlertCircle } from 'lucide-react';

interface SettingsProps {
  settings: UserSettings;
  onSave: (newSettings: UserSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onSave }) => {
  const [formData, setFormData] = useState<UserSettings>(settings);
  const [dbStatus, setDbStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [geminiStatus, setGeminiStatus] = useState<'idle' | 'verified'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, logoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const testDbConnection = () => {
    setDbStatus('testing');
    // Simulate API call
    setTimeout(() => {
      setDbStatus('success');
    }, 1500);
  };

  const saveSettings = () => {
    onSave(formData);
    // Simulate verify gemini key
    if(formData.geminiApiKey.length > 5) {
        setGeminiStatus('verified');
    }
    alert('Settings saved successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Settings & Integration</h2>
        <p className="text-gray-500 dark:text-gray-400">Manage service connections and agency profile.</p>
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          Appearance
        </h3>
        <div className="flex items-center justify-between">
           <div>
             <p className="font-medium text-gray-900 dark:text-white">Theme Preference</p>
             <p className="text-sm text-gray-500">Choose how the application looks.</p>
           </div>
           <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
             <button 
                onClick={() => setFormData(prev => ({...prev, theme: 'light'}))}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${formData.theme === 'light' ? 'bg-white shadow text-brand-600' : 'text-gray-500 dark:text-gray-400'}`}>
                Light
             </button>
             <button 
                onClick={() => setFormData(prev => ({...prev, theme: 'dark'}))}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${formData.theme === 'dark' ? 'bg-gray-600 shadow text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                Dark
             </button>
           </div>
        </div>
      </div>

      {/* Agency Profile */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Agency Profile</h3>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Agency Logo</label>
            <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl h-40 flex flex-col items-center justify-center cursor-pointer hover:border-brand-500 transition-colors bg-gray-50 dark:bg-gray-900 overflow-hidden relative group">
                {formData.logoUrl ? (
                    <img src={formData.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" />
                ) : (
                    <>
                        <Upload className="text-gray-400 mb-2" />
                        <span className="text-xs text-gray-500">Click to upload</span>
                    </>
                )}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-sm font-medium">Change Logo</span>
                </div>
            </div>
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleLogoUpload}
            />
          </div>
          <div className="w-full md:w-2/3 space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Agency Name</label>
                <input 
                    type="text" 
                    name="agencyName"
                    value={formData.agencyName}
                    onChange={handleChange}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                    placeholder="Adastra Agency"
                />
            </div>
          </div>
        </div>
      </div>

      {/* Facebook Integration */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
           <div className="bg-blue-600 p-1.5 rounded-lg">
             <span className="text-white font-bold text-xs">f</span>
           </div>
           Facebook Marketing API
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">App ID</label>
                <input 
                    type="text" 
                    name="fbAppId"
                    value={formData.fbAppId}
                    onChange={handleChange}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="1234567890"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">App Secret</label>
                <input 
                    type="password" 
                    name="fbAppSecret"
                    value={formData.fbAppSecret}
                    onChange={handleChange}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="••••••••••••••"
                />
            </div>
            <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Long-lived Access Token</label>
                 <div className="relative">
                    <input 
                        type="password" 
                        name="fbAccessToken"
                        value={formData.fbAccessToken}
                        onChange={handleChange}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg pl-4 pr-24 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="EAAB..."
                    />
                    <button className="absolute right-2 top-1.5 px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                        Test
                    </button>
                 </div>
            </div>
        </div>
      </div>

      {/* SQL Integration */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Database className="text-brand-500" size={20}/>
                Data Storage (SQL)
            </h3>
            {dbStatus === 'success' && <span className="text-green-500 text-sm flex items-center gap-1"><CheckCircle size={14}/> Connected</span>}
        </div>
        
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Host</label>
                    <input 
                        type="text" name="sqlHost" value={formData.sqlHost} onChange={handleChange}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="db.agency.com"
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Port</label>
                    <input 
                        type="text" value="5432" disabled
                        className="w-full bg-gray-100 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Database Name</label>
                    <input 
                        type="text" name="sqlDb" value={formData.sqlDb} onChange={handleChange}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="ad_analytics_db"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">User</label>
                    <input 
                        type="text" name="sqlUser" value={formData.sqlUser} onChange={handleChange}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="admin"
                    />
                </div>
                <div className="md:col-span-2">
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                     <input 
                        type="password" name="sqlPass" value={formData.sqlPass} onChange={handleChange}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="••••••••"
                    />
                </div>
            </div>
            
            <div className="pt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-700 mt-4">
                <p className="text-xs text-gray-500 flex items-center gap-1">
                    <AlertCircle size={12}/>
                    Tables will be auto-created upon successful connection.
                </p>
                <button 
                    onClick={testDbConnection}
                    disabled={dbStatus === 'testing'}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors text-sm font-medium disabled:opacity-50">
                    {dbStatus === 'testing' ? 'Connecting...' : 'Test & Init Tables'}
                </button>
            </div>
        </div>
      </div>

       {/* Gemini Integration */}
       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-brand-100 dark:border-brand-900/30 p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-100/50 to-transparent dark:from-brand-900/20 rounded-bl-full pointer-events-none"></div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
           <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-1.5 rounded-lg text-white">
             <Server size={14} />
           </div>
           Gemini AI Configuration
        </h3>
        
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">API Key</label>
                <div className="flex gap-2">
                    <input 
                        type="password" 
                        name="geminiApiKey"
                        value={formData.geminiApiKey}
                        onChange={handleChange}
                        className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="AIzaSy..."
                    />
                    {geminiStatus === 'verified' && <span className="flex items-center justify-center w-10 text-green-500"><CheckCircle/></span>}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                    Required for Campaign Analysis and Strategic Insights. 
                    <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="text-brand-600 hover:underline ml-1">Get key</a>
                </p>
            </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button 
            onClick={saveSettings}
            className="flex items-center gap-2 px-6 py-3 bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/30 font-semibold">
            <Save size={18} />
            Save & Verify All
        </button>
      </div>

    </div>
  );
};

export default Settings;
