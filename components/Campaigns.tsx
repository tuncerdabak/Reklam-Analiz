import React, { useState } from 'react';
import { Campaign } from '../types';
import { MOCK_CAMPAIGNS } from '../services/mockData';
import { analyzeCampaignAI } from '../services/geminiService';
import { Play, Pause, AlertTriangle, Zap, MoreVertical, Search, Filter } from 'lucide-react';

interface CampaignsProps {
  apiKey: string;
}

const Campaigns: React.FC<CampaignsProps> = ({ apiKey }) => {
  const [campaigns, setCampaigns] = useState<Campaign[]>(MOCK_CAMPAIGNS);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  const handleAnalyze = async (campaign: Campaign) => {
    setAnalyzingId(campaign.id);
    const analysis = await analyzeCampaignAI(apiKey, campaign);
    
    setCampaigns(prev => prev.map(c => 
      c.id === campaign.id 
        ? { ...c, aiRecommendation: analysis } 
        : c
    ));
    setAnalyzingId(null);
  };

  const toggleStatus = (id: string) => {
    setCampaigns(prev => prev.map(c => 
      c.id === id ? { ...c, status: c.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE' } : c
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Campaign Management</h2>
           <p className="text-gray-500 dark:text-gray-400 text-sm">Monitor, analyze, and optimize your ad campaigns.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search campaigns..." 
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-brand-500 outline-none dark:text-white"
                />
             </div>
             <button className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
                <Filter size={20} />
             </button>
             <button className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors whitespace-nowrap">
                + New Campaign
             </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                <th className="p-4">Status</th>
                <th className="p-4">Campaign Name</th>
                <th className="p-4">Spend</th>
                <th className="p-4">ROAS</th>
                <th className="p-4">Risk Level</th>
                <th className="p-4">AI Analysis</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="p-4">
                    <button 
                        onClick={() => toggleStatus(campaign.id)}
                        className={`p-1.5 rounded-full transition-colors ${campaign.status === 'ACTIVE' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'}`}>
                        {campaign.status === 'ACTIVE' ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                    </button>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-gray-900 dark:text-white">{campaign.name}</p>
                    <span className="text-xs text-gray-500">{campaign.platform}</span>
                  </td>
                  <td className="p-4 text-gray-700 dark:text-gray-300 font-medium">₺{campaign.spend.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${campaign.roas > 3 ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : campaign.roas < 1.5 ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' : 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'}`}>
                        {campaign.roas}x
                    </span>
                  </td>
                  <td className="p-4">
                     <div className="flex items-center gap-2">
                        {campaign.aiRiskLevel === 'High' && <AlertTriangle size={16} className="text-red-500" />}
                        <span className={`text-sm ${campaign.aiRiskLevel === 'High' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}>
                            {campaign.aiRiskLevel}
                        </span>
                     </div>
                  </td>
                  <td className="p-4 w-1/3">
                    {campaign.aiRecommendation ? (
                        <div className="bg-brand-50 dark:bg-brand-900/20 p-3 rounded-lg border border-brand-100 dark:border-brand-800">
                             <p className="text-xs text-brand-800 dark:text-brand-200 leading-relaxed flex items-start gap-2">
                                <Zap size={14} className="mt-0.5 shrink-0" />
                                {campaign.aiRecommendation}
                             </p>
                        </div>
                    ) : (
                        <button 
                            onClick={() => handleAnalyze(campaign)}
                            disabled={analyzingId === campaign.id}
                            className="text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 disabled:opacity-50">
                            {analyzingId === campaign.id ? 'Analyzing...' : 'Generate AI Insight'}
                        </button>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Campaigns;
