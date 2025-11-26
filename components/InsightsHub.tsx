import React, { useState } from 'react';
import { generateStrategicInsights } from '../services/geminiService';
import { MOCK_CAMPAIGNS, MOCK_INSIGHTS } from '../services/mockData';
import { Insight } from '../types';
import { Sparkles, TrendingUp, ShieldAlert, Lightbulb, RefreshCw } from 'lucide-react';

interface InsightsHubProps {
  apiKey: string;
}

const InsightsHub: React.FC<InsightsHubProps> = ({ apiKey }) => {
  const [insights, setInsights] = useState<Insight[]>(MOCK_INSIGHTS);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    // Simulate thinking delay if it was real, but here we wait for API
    const newInsights = await generateStrategicInsights(apiKey, MOCK_CAMPAIGNS);
    if (newInsights.length > 0) {
        setInsights(newInsights);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
        <div className="flex justify-between items-end">
             <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                    <Sparkles className="text-brand-500" />
                    AI Insights Hub
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-2xl">
                    Our "Thinking" model (Gemini Pro) analyzes your entire portfolio to find hidden opportunities, risks, and trends across all accounts.
                </p>
            </div>
            <button 
                onClick={handleGenerate}
                disabled={loading}
                className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70">
                {loading ? <RefreshCw className="animate-spin" size={20} /> : <Sparkles size={20} />}
                {loading ? 'AI is Thinking...' : 'Run Deep Analysis'}
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Opportunities Column */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                    <Lightbulb className="text-yellow-500" /> Opportunities
                </h3>
                {insights.filter(i => i.type === 'opportunity').map(item => (
                    <div key={item.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border-l-4 border-yellow-400 shadow-sm">
                        <h4 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">{item.description}</p>
                        <div className="bg-yellow-50 dark:bg-yellow-900/10 text-yellow-800 dark:text-yellow-200 text-xs font-semibold px-2 py-1 inline-block rounded">
                            Impact: {item.impact}
                        </div>
                    </div>
                ))}
            </div>

            {/* Risks Column */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                    <ShieldAlert className="text-red-500" /> Critical Risks
                </h3>
                {insights.filter(i => i.type === 'risk').map(item => (
                    <div key={item.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border-l-4 border-red-500 shadow-sm">
                        <h4 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">{item.description}</p>
                         <div className="bg-red-50 dark:bg-red-900/10 text-red-800 dark:text-red-200 text-xs font-semibold px-2 py-1 inline-block rounded">
                            Impact: {item.impact}
                        </div>
                    </div>
                ))}
            </div>

            {/* Trends Column */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                    <TrendingUp className="text-blue-500" /> Market Trends
                </h3>
                {insights.filter(i => i.type === 'trend').map(item => (
                    <div key={item.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border-l-4 border-blue-500 shadow-sm">
                        <h4 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">{item.description}</p>
                         <div className="bg-blue-50 dark:bg-blue-900/10 text-blue-800 dark:text-blue-200 text-xs font-semibold px-2 py-1 inline-block rounded">
                            Impact: {item.impact}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default InsightsHub;
