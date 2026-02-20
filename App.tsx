import React, { useState } from 'react';
import { 
  Bell, 
  Settings, 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Share2, 
  FileDown, 
  Calendar, 
  CheckCircle, 
  Brain, 
  AlertTriangle, 
  Timer, 
  Sparkles,
  Volume2,
  CalendarDays,
  Users2,
  Plus,
  Moon,
  Sun,
  ChevronRight,
  Info
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell
} from 'recharts';
import { METRICS, HEATMAP_DATA, INTERVENTION_STATS, TRIGGERS, EFFICACY } from './constants';

const Header = () => (
  <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white">
            <Brain size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">CalmGuard</span>
          <span className="ml-2 px-2 py-0.5 bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500 rounded">Reports</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <button className="text-sm font-medium text-slate-500 hover:text-slate-900">Dashboard</button>
          <button className="text-sm font-bold text-pink-500 border-b-2 border-pink-500 pb-5 mt-5 translate-y-[2px]">Insights</button>
          <button className="text-sm font-medium text-slate-500 hover:text-slate-900">Student Profiles</button>
          <button className="text-sm font-medium text-slate-500 hover:text-slate-900">Settings</button>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-600">
          <Moon size={20} />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900">Sarah Jenkins</p>
            <p className="text-xs text-slate-500">Lead Therapist</p>
          </div>
          <img 
            src="https://picsum.photos/id/64/100/100" 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-pink-100"
          />
        </div>
      </div>
    </div>
  </header>
);

// Fix: Explicitly type MetricCard as React.FC to allow reserved props like 'key' when rendered in lists
const MetricCard: React.FC<{ data: typeof METRICS[0] }> = ({ data }) => {
  const Icon = ({ CheckCircle, Brain, AlertTriangle, Timer } as any)[data.icon];
  const colorMap = {
    emerald: 'bg-emerald-50 text-emerald-600',
    pink: 'bg-pink-50 text-pink-600',
    amber: 'bg-amber-50 text-amber-600',
    blue: 'bg-blue-50 text-blue-600'
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-xl ${colorMap[data.color as keyof typeof colorMap]}`}>
          {Icon && <Icon size={20} />}
        </div>
        <span className={`text-xs font-bold ${data.trendType === 'positive' ? 'text-emerald-500' : 'text-slate-400'}`}>
          {data.trend}
        </span>
      </div>
      <h3 className="text-slate-500 text-sm font-medium">{data.label}</h3>
      <p className="text-3xl font-bold text-slate-900 mt-1">{data.value}</p>
      <p className="text-xs text-slate-400 mt-2">{data.subtext}</p>
    </div>
  );
};

const Heatmap = () => {
  const hours = ['8AM', '10AM', '12PM', '2PM', '4PM', '6PM'];
  const getColor = (score: number) => {
    if (score === 0) return 'bg-slate-50';
    if (score === 1) return 'bg-pink-200';
    return 'bg-pink-500';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-50 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Stress Occurrence Heatmap</h2>
          <p className="text-sm text-slate-500">Activity & Time Correlation (30 Day Average)</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-slate-50"></div> <span className="text-[10px] font-bold text-slate-500 uppercase">Calm</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-pink-200"></div> <span className="text-[10px] font-bold text-slate-500 uppercase">Mod</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-pink-500"></div> <span className="text-[10px] font-bold text-slate-500 uppercase">Peak</span></div>
        </div>
      </div>
      <div className="p-6">
        <table className="w-full">
          <thead>
            <tr>
              <th className="w-1/4"></th>
              {hours.map(h => (
                <th key={h} className="text-[10px] font-bold text-slate-400 uppercase pb-4 text-center">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="space-y-2">
            {HEATMAP_DATA.map((row, idx) => (
              <tr key={idx}>
                <td className="text-xs font-semibold text-slate-600 py-1.5">{row.activity}</td>
                {row.scores.map((score, sIdx) => (
                  <td key={sIdx} className="p-1">
                    <div className={`h-8 rounded-md ${getColor(score)} transition-colors duration-300`}></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SuccessChart = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-50">
        <h2 className="text-lg font-bold text-slate-900">Preventive Intervention Success</h2>
        <p className="text-sm text-slate-500">Tracking proactive management over reactive response</p>
      </div>
      <div className="p-6">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={INTERVENTION_STATS} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
              />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="early" stackId="a" fill="#ec4899" radius={[4, 4, 0, 0]} barSize={50} />
              <Bar dataKey="reactive" stackId="a" fill="#fbcfe8" radius={[4, 4, 0, 0]} barSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex gap-8">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-pink-500"></div>
            <div>
              <p className="text-xs font-bold text-slate-900">Early Interventions</p>
              <p className="text-[10px] text-slate-500">Sensory breaks taken</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-pink-200"></div>
            <div>
              <p className="text-xs font-bold text-slate-900">Reactive Incidents</p>
              <p className="text-[10px] text-slate-500">Post-escalation support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumbs & Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              <span className="hover:text-slate-600 cursor-pointer">Reports</span>
              <ChevronRight size={10} />
              <span className="text-slate-600">Behavioral Insights</span>
            </nav>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Leo Robinson</h1>
            <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
              <Calendar size={14} />
              <span>Historical Analysis: Oct 1 - Oct 31, 2023</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
              <Share2 size={16} />
              Share Access
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-xl text-sm font-bold hover:bg-pink-600 transition-colors shadow-lg shadow-pink-200">
              <FileDown size={16} />
              Export PDF Report
            </button>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {METRICS.map((metric, i) => (
            <MetricCard key={i} data={metric} />
          ))}
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Charts Area */}
          <div className="lg:col-span-2 space-y-8">
            <Heatmap />
            <SuccessChart />
          </div>

          {/* Sidebar Insights */}
          <div className="space-y-8">
            {/* AI Baseline Card */}
            <div className="bg-gradient-to-br from-pink-50/50 to-white p-6 rounded-2xl border border-pink-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="text-pink-500" size={20} />
                <h2 className="text-lg font-bold text-slate-900">Personalized AI Baseline</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                CalmGuard has successfully adapted to Leo's unique physiology. The AI model now distinguishes between his "excited physical play" and "emotional stress buildup."
              </p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">HRV Correlation</span>
                    <span className="text-[10px] font-bold text-emerald-500">98% Match</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Motion Pattern Fusion</span>
                    <span className="text-[10px] font-bold text-emerald-500">92% Match</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-2.5 rounded-xl border border-pink-200 text-pink-500 text-xs font-bold hover:bg-pink-50 transition-colors">
                View Model Training History
              </button>
            </div>

            {/* Common Triggers Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative">
              <button className="absolute top-6 right-6 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-pink-200 hover:scale-110 transition-transform">
                <Plus size={18} />
              </button>
              <h2 className="text-lg font-bold text-slate-900 mb-6">Common Triggers</h2>
              <div className="space-y-6">
                {TRIGGERS.map((trigger, i) => {
                  const Icon = ({ Volume2, Calendar, Users } as any)[trigger.icon];
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 shrink-0">
                        {Icon && <Icon size={20} />}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{trigger.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{trigger.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Intervention Efficacy */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-6">Intervention Efficacy</h2>
              <div className="space-y-4">
                {EFFICACY.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600">{item.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      item.status === 'Highly Effective' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      item.status === 'Mixed' ? 'bg-slate-50 text-slate-500 border-slate-100' :
                      'bg-blue-50 text-blue-600 border-blue-100'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 flex flex-col items-center justify-center text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <Info size={14} className="text-pink-500" />
            <p className="text-sm">These insights are based on 724 unique data points collected this month.</p>
          </div>
          <a href="#" className="text-sm font-bold text-pink-500 hover:underline">Learn how we protect data privacy ›</a>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 flex flex-col items-end gap-3">
        <div className="bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 transition-all">
          Log New Intervention
        </div>
        <button className="w-14 h-14 bg-pink-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-pink-200 hover:scale-110 active:scale-95 transition-transform group">
          <Plus size={28} />
        </button>
      </div>
    </div>
  );
};

export default App;