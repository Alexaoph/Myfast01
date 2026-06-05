import { useState } from 'react';
import { Shield, Users, Database, FileText, CheckCircle, AlertTriangle, AlertCircle, Ban, RefreshCw, Trash2, Search } from 'lucide-react';
import { UserProfile, SystemLog } from '../types';

interface AdminPanelProps {
  users: UserProfile[];
  logs: SystemLog[];
  onSetUserStatus: (id: string, status: 'active' | 'suspended') => Promise<void>;
  onClearLogs: () => Promise<void>;
}

export default function AdminPanel({ users, logs, onSetUserStatus, onClearLogs }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'logs'>('users');
  const [userSearch, setUserSearch] = useState('');
  const [logFilter, setLogFilter] = useState<'all' | 'info' | 'warning' | 'error'>('all');
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleToggleStatus = async (userId: string, currentStatus: string) => {
    setIsUpdating(userId);
    const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
    try {
      await onSetUserStatus(userId, newStatus);
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(null);
    }
  };

  const getLogIcon = (level: string) => {
    switch (level) {
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />;
      default:
        return <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />;
    }
  };

  const getLogCategoryClass = (category: string) => {
    switch (category) {
      case 'auth': return 'bg-blue-500/10 text-blue-400';
      case 'instagram': return 'bg-pink-500/10 text-pink-400';
      case 'automation': return 'bg-purple-500/10 text-purple-400';
      case 'admin': return 'bg-cyan-500/10 text-cyan-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  const filteredUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(userSearch.toLowerCase()) || 
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const filteredLogs = logs.filter(l => 
    logFilter === 'all' ? true : l.level === logFilter
  );

  return (
    <div className="space-y-6">
      {/* Upper header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Shield className="w-5 h-5 text-purple-400" />
            <span className="text-xs uppercase tracking-widest font-extrabold text-purple-400 font-display">Super Administration Hub</span>
          </div>
          <h2 className="text-2xl font-display font-extrabold text-white tracking-tight">Saarthi Operations Desk</h2>
          <p className="text-gray-400 text-xs md:text-sm">Manage multi-user SaaS directories, security parameters, and analyze system actions</p>
        </div>

        {/* Workspace Switch tabs */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5 text-xs w-fit">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-semibold font-display uppercase tracking-wider ${activeTab === 'users' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
          >
            <Users className="w-4 h-4" />
            <span>Manage Creators ({users.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-semibold font-display uppercase tracking-wider ${activeTab === 'logs' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
          >
            <FileText className="w-4 h-4" />
            <span>Audit Trails ({logs.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'users' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search user profile databases..."
                className="w-full md:w-80 pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 placeholder-gray-500 transition-all"
              />
            </div>
          </div>

          <div className="glass-effect rounded-2xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-400 border-collapse">
                <thead className="bg-white/5 text-gray-300 font-display font-semibold uppercase tracking-wider border-b border-white/5">
                  <tr>
                    <th className="px-6 py-4">SaaS Creator</th>
                    <th className="px-6 py-4">Status & Permissions</th>
                    <th className="px-6 py-4">Role Assigned</th>
                    <th className="px-6 py-4">Joined At</th>
                    <th className="px-6 py-4 text-center">Admin Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredUsers.map((usr) => (
                    <tr key={usr.id} className="hover:bg-white/5 transition-all">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-white">{usr.fullName}</div>
                        <div className="text-gray-500 text-[11px] font-mono">{usr.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase ${usr.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                          {usr.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono font-medium text-purple-400">
                        {usr.role.toUpperCase()}
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-mono">
                        {new Date(usr.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleToggleStatus(usr.id, usr.status)}
                          disabled={isUpdating === usr.id || usr.role === 'admin'}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer select-none disabled:opacity-40 disabled:cursor-not-allowed ${usr.status === 'active' ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20' : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'}`}
                        >
                          {isUpdating === usr.id ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Ban className="w-3.5 h-3.5" />
                          )}
                          <span>{usr.status === 'active' ? 'Suspend Access' : 'Reactivate Status'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-xs bg-white/5 p-1 rounded-xl">
              {['all', 'info', 'warning', 'error'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLogFilter(lvl as any)}
                  className={`px-3 py-1.5 rounded-lg font-semibold uppercase tracking-wider transition-all ${logFilter === lvl ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <button
              onClick={onClearLogs}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl transition-all cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Flush Audit Trails</span>
            </button>
          </div>

          <div className="glass-effect rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-semibold text-gray-300">Live Webhook logs stream</span>
              </div>
              <span className="text-[10px] text-gray-500 font-mono">Updates automatically</span>
            </div>

            <div className="divide-y divide-white/5 max-h-[500px] overflow-y-auto">
              {filteredLogs.length === 0 ? (
                <div className="p-12 text-center text-gray-500 text-xs">No matching system logs found.</div>
              ) : (
                filteredLogs.map((log) => (
                  <div key={log.id} className="p-4 hover:bg-white/5 transition-all text-xs flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-3">
                      {getLogIcon(log.level)}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${getLogCategoryClass(log.category)}`}>
                            {log.category}
                          </span>
                          <span className="text-gray-500 font-mono text-[10px]">{log.ipAddress}</span>
                        </div>
                        <p className="font-medium text-white select-text">{log.message}</p>
                        {log.details && (
                          <p className="text-gray-400 text-[11px] font-mono select-text bg-slate-950 p-1.5 rounded border border-white/5 mt-1 leading-snug">
                            {log.details}
                          </p>
                        )}
                      </div>
                    </div>

                    <span className="text-gray-500 font-mono text-[10px] shrink-0">
                      {new Date(log.timestamp).toLocaleTimeString('en-US', { hour12: false })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
