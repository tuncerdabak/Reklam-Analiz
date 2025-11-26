import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, DollarSign, Users, MousePointer, Activity } from 'lucide-react';
import { CHART_DATA } from '../services/mockData';

const StatCard: React.FC<{ title: string; value: string; trend: string; isPositive: boolean; icon: React.ReactNode }> = ({ title, value, trend, isPositive, icon }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${isPositive ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'}`}>
        {icon}
      </div>
    </div>
    <div className="flex items-center text-sm">
      {isPositive ? <ArrowUpRight size={16} className="text-green-500 mr-1" /> : <ArrowDownRight size={16} className="text-red-500 mr-1" />}
      <span className={isPositive ? 'text-green-500' : 'text-red-500'}>{trend}</span>
      <span className="text-gray-400 ml-2">vs last 30 days</span>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">General Overview</h2>
        <div className="flex gap-2">
           <select className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500">
             <option>All Accounts</option>
             <option>E-commerce Client A</option>
             <option>Tech Startup B</option>
           </select>
           <select className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500">
             <option>Last 30 Days</option>
             <option>Last 7 Days</option>
             <option>This Month</option>
           </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Spend" value="₺125,450" trend="+5.2%" isPositive={true} icon={<DollarSign size={20} />} />
        <StatCard title="Reach" value="2.3M" trend="+8.1%" isPositive={true} icon={<Users size={20} />} />
        <StatCard title="Engagement" value="150K" trend="-1.5%" isPositive={false} icon={<Activity size={20} />} />
        <StatCard title="ROAS" value="4.2x" trend="+1.2%" isPositive={true} icon={<MousePointer size={20} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Performance Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" opacity={0.3} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Quick Insights */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Activity size={120} />
          </div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="bg-brand-500 p-1 rounded">AI</span> Insights Hub
          </h3>
          
          <div className="space-y-4">
            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-2 text-red-300 font-medium mb-1 text-sm">
                <Activity size={14} /> Cost Spike Detected
              </div>
              <p className="text-sm text-gray-300">
                "Retargeting" campaign CPA increased by 20% in the last 3 days.
              </p>
            </div>

            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-2 text-yellow-300 font-medium mb-1 text-sm">
                <Users size={14} /> Audience Fatigue
              </div>
              <p className="text-sm text-gray-300">
                "Cold Traffic - Video" frequency is hitting 3.5. Consider refreshing creatives.
              </p>
            </div>

             <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-2 text-green-300 font-medium mb-1 text-sm">
                <ArrowUpRight size={14} /> Positive Trend
              </div>
              <p className="text-sm text-gray-300">
                 Video ads are getting highest engagement this week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
