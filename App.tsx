/**
 * Saarthi AI — Production-Grade Instagram Automation SaaS
 * Client React Workspace Entry point
 */

import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Layers, 
  Shield, 
  Activity, 
  FileText, 
  BookOpen, 
  Settings, 
  Zap, 
  Plus, 
  Trash2, 
  Play, 
  CheckCircle, 
  AlertCircle, 
  Unlock, 
  Lock, 
  RefreshCw, 
  LogOut, 
  User, 
  Mail, 
  Key, 
  Check, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronRight, 
  Sparkles, 
  HelpCircle,
  TrendingUp,
  MessageSquare,
  Facebook,
  Info
} from 'lucide-react';

import { 
  UserProfile, 
  InstagramAccount, 
  ResourceItem, 
  AutomationRule, 
  SystemLog, 
  AnalyticsSummary, 
  SubscriptionActive 
} from './types';

import LandingPage from './components/LandingPage';
import PricingPage from './components/PricingPage';
import ResourceLibrary from './components/ResourceLibrary';
import AdminPanel from './components/AdminPanel';
import WebhookTester from './components/WebhookTester';
import VisualFlowBuilder from './components/VisualFlowBuilder';

export default function App() {
  // Session States
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [authError, setAuthError] = useState('');

  // Main UI routing
  const [viewState, setViewState] = useState<'landing' | 'login' | 'register' | 'dashboard' | 'pricing-lobby'>('landing');
  const [activeTab, setActiveTab] = useState<'home' | 'automations' | 'resources' | 'settings' | 'billing' | 'admin'>('home');
  
  // App Data States (Fetched from backend APIs)
  const [instagramAccount, setInstagramAccount] = useState<InstagramAccount | null>(null);
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [automations, setAutomations] = useState<AutomationRule[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionActive | null>(null);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [auditLogs, setAuditLogs] = useState<SystemLog[]>([]);

  // Open simulation drawers
  const [showTesterDrawer, setShowTesterDrawer] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Advanced rule creation drawers / modals
  const [showCreateRule, setShowCreateRule] = useState(false);
  const [newRuleName, setNewRuleName] = useState('');
  const [newRulePostId, setNewRulePostId] = useState('reel-101');
  const [newRulePostTitle, setNewRulePostTitle] = useState('My 2026 Secrets Video Reel 🚀');
  const [newRuleKeywords, setNewRuleKeywords] = useState('');
  const [newRuleCommentReplies, setNewRuleCommentReplies] = useState('');
  const [newRuleDMMsg, setNewRuleDMMsg] = useState('');
  const [newRuleResource, setNewRuleResource] = useState('');

  // AI Co-Pilot Optimizer parameters
  const [aiTopic, setAiTopic] = useState('');
  const [aiDescription, setAiDescription] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{
    keywords: string[];
    commentReplies: string[];
    dmMessage: string;
    title: string;
  } | null>(null);

  // Selected Rule for the visual flowchart engine
  const [selectedFlowRuleId, setSelectedFlowRuleId] = useState<string | null>(null);

  const fetchSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
        setViewState('dashboard');
        // Fetch remaining workspace modules
        await triggerFullDataReload();
      } else {
        setCurrentUser(null);
      }
    } catch (err) {
      console.error('Session retrieval failure:', err);
    } finally {
      setAuthLoading(false);
    }
  };

  const triggerFullDataReload = async () => {
    try {
      // Instagram Acc connection
      const accountRes = await fetch('/api/instagram/accounts');
      const accountData = await accountRes.json();
      if (accountData.success) setInstagramAccount(accountData.account);

      // Resources
      const resourcesRes = await fetch('/api/resources');
      const resourcesData = await resourcesRes.json();
      if (resourcesData.success) setResources(resourcesData.resources);

      // Automations
      const automationsRes = await fetch('/api/automations');
      const automationsData = await automationsRes.json();
      if (automationsData.success) {
        setAutomations(automationsData.automations);
        if (automationsData.automations.length > 0 && !selectedFlowRuleId) {
          setSelectedFlowRuleId(automationsData.automations[0].id);
        }
      }

      // Analytics
      const analyticsRes = await fetch('/api/analytics');
      const analyticsData = await analyticsRes.json();
      if (analyticsData.success) setAnalytics(analyticsData.analytics);

      // Subscription
      const subRes = await fetch('/api/subscription');
      const subData = await subRes.json();
      if (subData.success) setSubscription(subData.subscription);

      // Admin parameters (if role is admin)
      if (currentUser?.role === 'admin') {
        const usersRes = await fetch('/api/admin/users');
        const usersData = await usersRes.json();
        if (usersData.success) setAllUsers(usersData.users);

        const logsRes = await fetch('/api/admin/logs');
        const logsData = await logsRes.json();
        if (logsData.success) setAuditLogs(logsData.logs);
      }
    } catch (err) {
      console.error('Dashboard data collection crash:', err);
    }
  };

  useEffect(() => {
    fetchSession();
  }, [currentUser?.role]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!email || !password || !fullName) {
      setAuthError('All parameters are required to onboarding user.');
      return;
    }

    try {
      const resp = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, fullName }),
      });
      const data = await resp.json();
      if (data.success) {
        setCurrentUser(data.user);
        setViewState('dashboard');
        await triggerFullDataReload();
      } else {
        setAuthError(data.error || 'Registration failed.');
      }
    } catch (err) {
      setAuthError(' handshaking failure. Retry again.');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!email || !password) {
      setAuthError('Credentials missing.');
      return;
    }

    try {
      const resp = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await resp.json();
      if (data.success) {
        setCurrentUser(data.user);
        setViewState('dashboard');
        await triggerFullDataReload();
      } else {
        setAuthError(data.error || 'Authentication mismatch.');
      }
    } catch (err) {
      setAuthError('handshaking failure.');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setCurrentUser(null);
      setViewState('landing');
      setActiveTab('home');
    } catch (e) {
      console.error(e);
    }
  };

  // Connect simulated Instagram Business Profiles
  const toggleInstagramConnection = async () => {
    try {
      if (instagramAccount) {
        await fetch('/api/instagram/disconnect', { method: 'POST' });
        setInstagramAccount(null);
      } else {
        const res = await fetch('/api/instagram/connect', { method: 'POST' });
        const data = await res.json();
        if (data.success) setInstagramAccount(data.account);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Add Resource Action
  const handleAddNewResource = async (newRes: { title: string; type: any; url: string; description: string }) => {
    const res = await fetch('/api/resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newRes),
    });
    const data = await res.json();
    if (data.success) {
      await triggerFullDataReload();
    } else {
      throw new Error(data.error || 'Failed to save resource.');
    }
  };

  const handleDeleteResource = async (id: string) => {
    const res = await fetch(`/api/resources/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      await triggerFullDataReload();
    }
  };

  // Add Automation Action
  const handleCreateAutomationRule = async () => {
    if (!newRuleName || !newRuleKeywords || !newRuleCommentReplies || !newRuleDMMsg || !newRuleResource) {
      alert('Credentials missing on automated rules form.');
      return;
    }

    try {
      const keywordsArray = newRuleKeywords.split(',').map(k => k.trim());
      const repliesArray = newRuleCommentReplies.split('\n').map(r => r.trim()).filter(Boolean);

      const res = await fetch('/api/automations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newRuleName,
          postId: newRulePostId,
          postTitle: newRulePostTitle,
          keywords: keywordsArray,
          commentReplies: repliesArray,
          dmMessage: newRuleDMMsg,
          resourceId: newRuleResource,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setShowCreateRule(false);
        // Clear forms
        setNewRuleName('');
        setNewRuleKeywords('');
        setNewRuleCommentReplies('');
        setNewRuleDMMsg('');
        setNewRuleResource('');
        await triggerFullDataReload();
      } else {
        alert(data.error || 'Failed to add rule.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const toggleRuleActive = async (id: string, currentlyActive: boolean) => {
    try {
      const res = await fetch(`/api/automations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentlyActive }),
      });
      const data = await res.json();
      if (data.success) {
        await triggerFullDataReload();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAutomationRule = async (id: string) => {
    if (!confirm('Permanently delete this Instagram automation workflow?')) return;
    try {
      const res = await fetch(`/api/automations/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        await triggerFullDataReload();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // AI keywords Optimizer call
  const handleAiOptimize = async () => {
    if (!aiTopic) return;
    setAiLoading(true);
    setAiSuggestions(null);
    try {
      const res = await fetch('/api/ai/optimize-keywords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: aiTopic, description: aiDescription }),
      });
      const data = await res.json();
      if (data.success && data.suggestions) {
        setAiSuggestions(data.suggestions);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const applyAiSuggestions = () => {
    if (!aiSuggestions) return;
    setNewRuleName(aiSuggestions.title);
    setNewRuleKeywords(aiSuggestions.keywords.join(', '));
    setNewRuleCommentReplies(aiSuggestions.commentReplies.join('\n'));
    setNewRuleDMMsg(aiSuggestions.dmMessage);
    setShowCreateRule(true);
    setActiveTab('automations');
  };

  // Upgrade active Subscription
  const handleSelectPlanTier = async (planName: string) => {
    try {
      // Simulate tier subscription successfully
      alert(`Successfully subscribed workspace to ${planName} Plan! System updated.`);
      await triggerFullDataReload();
    } catch (e) {
      console.error(e);
    }
  };

  // Modify Admin specific users parameters
  const handleSetUserStatusAdmin = async (id: string, status: 'active' | 'suspended') => {
    try {
      const res = await fetch(`/api/admin/users/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        await triggerFullDataReload();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearLogsAdmin = async () => {
    try {
      const res = await fetch('/api/admin/clear-logs', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        await triggerFullDataReload();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
        <span className="text-gray-400 font-display text-sm font-semibold tracking-widest uppercase">Saarthi Engine Loading...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Background aesthetics */}
      <div className="fixed inset-0 bg-[#030712] -z-20" />
      <div className="fixed top-10 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      {/* Global Header / Navigation bar */}
      <header className="glass-effect sticky top-0 z-40 border-b border-white/10 select-none">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl shadow-lg shadow-blue-500/10 font-display font-black text-lg flex items-center justify-center self-center w-10 h-10">
              S
            </div>
            <div>
              <span className="text-white font-display font-black text-xl tracking-tight leading-none block">saarthi ai</span>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Creator Automation</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
            {currentUser ? (
              <>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('home'); }} 
                  className={`px-3 py-2 rounded-lg transition-all cursor-pointer hover:text-white ${activeTab === 'home' && viewState === 'dashboard' ? 'bg-white/5 text-white border border-white/5' : ''}`}
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('automations'); }} 
                  className={`px-3 py-2 rounded-lg transition-all cursor-pointer hover:text-white ${activeTab === 'automations' && viewState === 'dashboard' ? 'bg-white/5 text-white border border-white/5' : ''}`}
                >
                  Automations
                </button>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('resources'); }} 
                  className={`px-3 py-2 rounded-lg transition-all cursor-pointer hover:text-white ${activeTab === 'resources' && viewState === 'dashboard' ? 'bg-white/5 text-white border border-white/5' : ''}`}
                >
                  Delivery Vault
                </button>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('settings'); }} 
                  className={`px-3 py-2 rounded-lg transition-all cursor-pointer hover:text-white ${activeTab === 'settings' && viewState === 'dashboard' ? 'bg-white/5 text-white border border-white/5' : ''}`}
                >
                  Co-pilot Settings
                </button>
                {currentUser.role === 'admin' && (
                  <button 
                    onClick={() => { setViewState('dashboard'); setActiveTab('admin'); }} 
                    className={`px-3 py-2 rounded-lg transition-all cursor-pointer text-purple-400 hover:text-purple-300 ${activeTab === 'admin' && viewState === 'dashboard' ? 'bg-purple-500/10 text-purple-300 border border-purple-500/15' : ''}`}
                  >
                    Admin Gate
                  </button>
                )}
              </>
            ) : (
              <>
                <button onClick={() => setViewState('landing')} className={`px-3 py-2 hover:text-white cursor-pointer ${viewState === 'landing' ? 'text-white' : ''}`}>Product Info</button>
                <button onClick={() => setViewState('pricing-lobby')} className={`px-3 py-2 hover:text-white cursor-pointer ${viewState === 'pricing-lobby' ? 'text-white' : ''}`}>Subscription Pricing</button>
              </>
            )}
          </nav>

          {/* Auth CTA Trigger desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white/5 border border-white/5 py-1.5 px-3.5 rounded-xl text-xs font-medium">
                  <User className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-gray-300 font-display select-none">{currentUser.fullName}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/10 rounded-xl transition-all cursor-pointer"
                  title="Logout Session"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setViewState('login')}
                  className="text-xs font-bold text-gray-300 uppercase tracking-widest hover:text-white px-4 py-2 cursor-pointer select-none"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => setViewState('register')}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow shadow-blue-500/10 cursor-pointer select-none"
                >
                  Get Started
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu dropdown layout */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/5 bg-slate-950 p-4 space-y-3 font-display uppercase font-semibold text-xs tracking-wider animate-fadeIn">
            {currentUser ? (
              <>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('home'); setMobileMenuOpen(false); }}
                  className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white block"
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('automations'); setMobileMenuOpen(false); }}
                  className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white block"
                >
                  Automations
                </button>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('resources'); setMobileMenuOpen(false); }}
                  className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white block"
                >
                  Delivery Vault
                </button>
                <button 
                  onClick={() => { setViewState('dashboard'); setActiveTab('settings'); setMobileMenuOpen(false); }}
                  className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white block"
                >
                  Co-pilot Settings
                </button>
                {currentUser.role === 'admin' && (
                  <button 
                    onClick={() => { setViewState('dashboard'); setActiveTab('admin'); setMobileMenuOpen(false); }}
                    className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-purple-500/5 text-purple-400 hover:text-purple-300 block border-t border-white/5 pt-3"
                  >
                    Admin Gate
                  </button>
                )}
                <button 
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-red-500/5 text-red-400 block"
                >
                  Logout Session
                </button>
              </>
            ) : (
              <>
                <button onClick={() => { setViewState('landing'); setMobileMenuOpen(false); }} className="w-full text-left py-2 px-3 hover:bg-white/5 text-gray-300 hover:text-white block">Product Info</button>
                <button onClick={() => { setViewState('pricing-lobby'); setMobileMenuOpen(false); }} className="w-full text-left py-2 px-3 hover:bg-white/5 text-gray-300 hover:text-white block">Subscription Pricing</button>
                <button onClick={() => { setViewState('login'); setMobileMenuOpen(false); }} className="w-full text-left py-2 px-3 hover:bg-white/5 text-gray-300 hover:text-white block">Sign In</button>
                <button onClick={() => { setViewState('register'); setMobileMenuOpen(false); }} className="w-full text-center py-2.5 bg-blue-600 text-white rounded-xl block font-bold uppercase">Get Started</button>
              </>
            )}
          </div>
        )}
      </header>

      {/* Main Container body spacer */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-10">

        {/* Alert Connect Instagram Banner */}
        {currentUser && viewState === 'dashboard' && !instagramAccount && (
          <div className="mb-6 p-4 bg-gradient-to-r from-red-600/10 to-transparent border border-red-500/20 rounded-2xl flex flex-col md:flex-row items-baseline md:items-center justify-between gap-4 animate-fadeIn">
            <div className="flex items-start md:items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5 md:mt-0" />
              <div>
                <h4 className="font-display font-black text-sm text-white">Instagram Account Unlinked</h4>
                <p className="text-gray-400 text-xs">Simulate commenter webhooks and automate campaigns by pairing your mock Meta profile.</p>
              </div>
            </div>
            <button
              onClick={toggleInstagramConnection}
              className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer self-end md:self-center select-none"
            >
              Connect Profile Simulator
            </button>
          </div>
        )}

        {/* -------------------------------------------------------------
            UNLOGGED SUITE PAGES (Landing, Pricing, Login, Register)
            ------------------------------------------------------------- */}
        {viewState === 'landing' && (
          <LandingPage 
            onGetStarted={() => setViewState('register')} 
            onNavigateToLogin={() => setViewState('login')} 
          />
        )}

        {viewState === 'pricing-lobby' && (
          <PricingPage 
            onSelectPlan={(name) => {
              alert(`Select subscription for: ${name}. Please login or register to complete.`);
              setViewState('register');
            }} 
          />
        )}

        {viewState === 'login' && (
          <div className="max-w-md mx-auto glass-effect rounded-2xl p-8 border border-white/10 space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-display font-extrabold text-white">Sign In to Saarthi</h2>
              <p className="text-gray-400 text-xs">Retrieve your automated growth campaigns dashboard</p>
            </div>

            {authError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-gray-400 text-xs font-medium mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono"
                    placeholder="creator@saarthi.ai"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="block text-gray-400 text-xs font-medium mb-1.5">Security Password</label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                  <input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                Access Account Workspace
              </button>
            </form>

            <p className="text-center text-xs text-gray-400">
              Don't have an account?{' '}
              <button onClick={() => setViewState('register')} className="text-blue-400 hover:underline font-bold bg-transparent border-0 cursor-pointer">
                Register Workspace Free
              </button>
            </p>
          </div>
        )}

        {viewState === 'register' && (
          <div className="max-w-md mx-auto glass-effect rounded-2xl p-8 border border-white/10 space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-display font-extrabold text-white">Create Creator Profile</h2>
              <p className="text-gray-400 text-xs">Initialize direct commenter automated resources flows</p>
            </div>

            {authError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label htmlFor="reg-fullname" className="block text-gray-400 text-xs font-medium mb-1.5">What is your Name?</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                  <input
                    id="reg-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-display"
                    placeholder="e.g. Johnathan Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-gray-400 text-xs font-medium mb-1.5">Verified Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono"
                    placeholder="creator@saarthi.ai"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-gray-400 text-xs font-medium mb-1.5">Choose Password</label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-3 text-gray-500 w-4 h-4" />
                  <input
                    id="reg-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono"
                    placeholder="Min 6 characters"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                Launch Workspace Hub
              </button>
            </form>

            <p className="text-center text-xs text-gray-400">
              Already possess credentials?{' '}
              <button onClick={() => setViewState('login')} className="text-blue-400 hover:underline font-bold bg-transparent border-0 cursor-pointer">
                Login here
              </button>
            </p>
          </div>
        )}

        {/* -------------------------------------------------------------
            AUTHENTICATED DASHBOARD WORKSPACES
            ------------------------------------------------------------- */}
        {currentUser && viewState === 'dashboard' && (
          <div className="space-y-6">

            {/* Sub-Navigation toolbar layout for dashboard views */}
            <div className="flex select-none flex-wrap bg-white/5 p-1 rounded-2xl border border-white/5 text-xs max-w-fit gap-1">
              <button 
                onClick={() => setActiveTab('home')} 
                className={`px-4 py-2 bg-transparent rounded-xl transition-all font-bold tracking-wider font-display uppercase tracking-widest ${activeTab === 'home' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('automations')} 
                className={`px-4 py-2 bg-transparent rounded-xl transition-all font-bold tracking-wider font-display uppercase tracking-widest ${activeTab === 'automations' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Flow Campaigns
              </button>
              <button 
                onClick={() => setActiveTab('resources')} 
                className={`px-4 py-2 bg-transparent rounded-xl transition-all font-bold tracking-wider font-display uppercase tracking-widest ${activeTab === 'resources' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Resources Vault
              </button>
              <button 
                onClick={() => setActiveTab('settings')} 
                className={`px-4 py-2 bg-transparent rounded-xl transition-all font-bold tracking-wider font-display uppercase tracking-widest ${activeTab === 'settings' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
              >
                AI & Channel Setup
              </button>
              <button 
                onClick={() => setActiveTab('billing')} 
                className={`px-4 py-2 bg-transparent rounded-xl transition-all font-bold tracking-wider font-display uppercase tracking-widest ${activeTab === 'billing' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Subscription Tiers
              </button>
              {currentUser.role === 'admin' && (
                <button 
                  onClick={() => setActiveTab('admin')} 
                  className={`px-4 py-2 bg-transparent rounded-xl transition-all font-bold tracking-wider font-display uppercase tracking-widest ${activeTab === 'admin' ? 'bg-purple-600 text-white shadow' : 'text-purple-400 hover:text-purple-300'}`}
                >
                  Admin Hub
                </button>
              )}
            </div>

            {/* Floating Simulator action triggers */}
            <div className="flex justify-end select-none">
              <button 
                onClick={() => setShowTesterDrawer(true)}
                className="flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-pink-500/10 cursor-pointer font-display animate-bounce"
              >
                <Play className="w-4 h-4" />
                <span>Simulate comment Webhook</span>
              </button>
            </div>

            {/* TAB SECTION: HOME / OVERVIEW */}
            {activeTab === 'home' && (
              <div className="space-y-6">

                {/* KPI stats strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="glass-effect rounded-2xl p-5 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5 text-blue-400" /> Total Comments Processed
                      </span>
                      <h4 className="text-3xl font-display font-black text-white mt-1.5">{analytics?.totalComments || 0}</h4>
                      <p className="text-[10px] text-emerald-400 font-semibold mt-1">+{analytics?.growthPercentage}% growth today</p>
                    </div>
                  </div>

                  <div className="glass-effect rounded-2xl p-5 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-purple-400" /> Automated DMs Dispatched
                      </span>
                      <h4 className="text-3xl font-display font-black text-white mt-1.5">{analytics?.totalDMs || 0}</h4>
                      <p className="text-[10px] text-emerald-400 font-semibold mt-1">100% dispatch delivery success</p>
                    </div>
                  </div>

                  <div className="glass-effect rounded-2xl p-5 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-yellow-400" /> Conversion Efficiency
                      </span>
                      <h4 className="text-3xl font-display font-black text-white mt-1.5">{analytics?.conversionRate || 0}%</h4>
                      <p className="text-[10px] text-gray-400 font-medium mt-1">Comment matches to link clicks</p>
                    </div>
                  </div>

                  <div className="glass-effect rounded-2xl p-5 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-cyan-400" /> Connected Followers
                      </span>
                      <h4 className="text-3xl font-display font-black text-white mt-1.5">
                        {instagramAccount ? instagramAccount.followersCount.toLocaleString() : 'N/A'}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-medium mt-1">Instagram Business scale profile</p>
                    </div>
                  </div>
                </div>

                {/* SVG Chart Panel */}
                <div className="glass-effect rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                    <div>
                      <h3 className="font-display font-extrabold text-[#fff] text-base leading-none">Campaign Metric Overviews</h3>
                      <p className="text-gray-400 text-xs mt-1.5">Inbound comment peaks matched against automated conversions</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1 text-blue-400 font-medium">
                        <span className="w-3 h-3 bg-blue-500 rounded-full" /> Inbound comments
                      </div>
                      <div className="flex items-center gap-1 text-purple-400 font-medium">
                        <span className="w-3 h-3 bg-purple-500 rounded-full" /> DMs Delivered
                      </div>
                    </div>
                  </div>

                  {/* Bespoke SVG Plotter representing analytics timeline */}
                  <div className="h-64 relative w-full pt-4">
                    {analytics && analytics.chartData && (
                      <svg className="w-full h-full" viewBox="0 0 700 200" preserveAspectRatio="none">
                        {/* Define gradients */}
                        <defs>
                          <linearGradient id="commentsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/>
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0"/>
                          </linearGradient>
                          <linearGradient id="dmsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3"/>
                            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0"/>
                          </linearGradient>
                        </defs>

                        {/* Grid lines */}
                        <line x1="0" y1="40" x2="700" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                        <line x1="0" y1="80" x2="700" y2="80" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                        <line x1="0" y1="120" x2="700" y2="120" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                        <line x1="0" y1="160" x2="700" y2="160" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

                        {/* Path points mapping */}
                        {(() => {
                          const pts = analytics.chartData;
                          const stepX = 700 / (pts.length - 1 || 1);
                          
                          // Normalize coordinates
                          const getCommentsY = (val: number) => 180 - (val / 300) * 140;
                          const getDmsY = (val: number) => 180 - (val / 300) * 140;

                          // Generate paths
                          let commentPath = '';
                          let commentAreaPath = '';
                          let dmPath = '';
                          let dmAreaPath = '';

                          pts.forEach((pt, i) => {
                            const x = i * stepX;
                            const cy = getCommentsY(pt.comments);
                            const dy = getDmsY(pt.dms);

                            if (i === 0) {
                              commentPath = `M ${x} ${cy}`;
                              commentAreaPath = `M ${x} 180 L ${x} ${cy}`;
                              dmPath = `M ${x} ${dy}`;
                              dmAreaPath = `M ${x} 180 L ${x} ${dy}`;
                            } else {
                              commentPath += ` L ${x} ${cy}`;
                              commentAreaPath += ` L ${x} ${cy}`;
                              dmPath += ` L ${x} ${dy}`;
                              dmAreaPath += ` L ${x} ${dy}`;
                            }

                            if (i === pts.length - 1) {
                              commentAreaPath += ` L ${x} 180 Z`;
                              dmAreaPath += ` L ${x} 180 Z`;
                            }
                          });

                          return (
                            <>
                              {/* Shaded Areas */}
                              <path d={commentAreaPath} fill="url(#commentsGrad)" />
                              <path d={dmAreaPath} fill="url(#dmsGrad)" />

                              {/* Lines */}
                              <path d={commentPath} fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                              <path d={dmPath} fill="none" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />

                              {/* Interactive dots representing coordinates */}
                              {pts.map((pt, i) => (
                                <g key={i} className="group cursor-pointer">
                                  <circle cx={i * stepX} cy={getCommentsY(pt.comments)} r="4" fill="#3b82f6" stroke="#fff" strokeWidth="1.5" />
                                  <circle cx={i * stepX} cy={getDmsY(pt.dms)} r="4" fill="#a855f7" stroke="#fff" strokeWidth="1.5" />
                                </g>
                              ))}
                            </>
                          );
                        })()}
                      </svg>
                    )}
                  </div>

                  {/* X-axis timeline references selection */}
                  <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono mt-3 select-none">
                    {analytics?.chartData.map((d, index) => (
                      <span key={index}>{d.date}</span>
                    ))}
                  </div>
                </div>

                {/* Grid layout splitting: Left top-performing Reels, Right Workspace Usage */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Top performing Reels selection */}
                  <div className="lg:col-span-2 glass-effect rounded-2xl p-6 border border-white/10 space-y-4">
                    <div>
                      <h3 className="font-display font-extrabold text-[#fff] text-base leading-none">Top Engagement Reels</h3>
                      <p className="text-gray-400 text-xs mt-1.5">Your leading content based on active keyword conversions</p>
                    </div>

                    <div className="divide-y divide-white/5 space-y-4">
                      {analytics?.topReels.map((reel) => (
                        <div key={reel.id} className="flex items-center justify-between gap-4 pt-4 first:pt-0">
                          <div className="flex items-center gap-3">
                            <img 
                              src={reel.thumbnail} 
                              alt="thumbnail" 
                              className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0" 
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <h4 className="font-semibold text-white text-xs md:text-sm line-clamp-1">{reel.title}</h4>
                              <span className="text-gray-500 font-mono text-[10px] uppercase">Post ID: {reel.id}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-6">
                            <div className="text-center">
                              <span className="block text-[10px] uppercase font-bold text-gray-400">Comment Hook</span>
                              <span className="text-white text-xs font-semibold">{reel.comments} count</span>
                            </div>
                            <div className="text-center">
                              <span className="block text-[10px] uppercase font-bold text-gray-400">Rate matched</span>
                              <span className="text-emerald-400 text-xs font-semibold">{reel.conversionRate}%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Plan metrics and details limit counters */}
                  <div className="glass-effect rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-extrabold text-[#fff] text-base leading-none">Workspace Usage</h3>
                        <span className="text-xs text-purple-400 font-bold uppercase font-display select-none">
                          {subscription?.name || 'Free'} Plan
                        </span>
                      </div>

                      {subscription && (
                        <div className="space-y-4 text-xs">
                          {/* Automations percentage */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-center text-gray-400">
                              <span>Active Campaigns</span>
                              <span className="font-mono text-white text-[11px] font-bold">
                                {subscription.usageThisMonth.automations} Active
                              </span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-purple-500 h-full rounded-full" style={{ width: `${Math.min((subscription.usageThisMonth.automations / 20) * 100, 100)}%` }} />
                            </div>
                          </div>

                          {/* Comments percentage */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-center text-gray-400">
                              <span>Webhook Comment limit</span>
                              <span className="font-mono text-white text-[11px] font-bold">
                                {subscription.usageThisMonth.commentsProcessed} / 2,000 processed
                              </span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-blue-500 h-full rounded-full" style={{ width: `${Math.min((subscription.usageThisMonth.commentsProcessed / 2000) * 100, 100)}%` }} />
                            </div>
                          </div>

                          {/* DMs limit */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-center text-gray-400">
                              <span>DM dispatches limit</span>
                              <span className="font-mono text-white text-[11px] font-bold">
                                {subscription.usageThisMonth.dmSent} / 2,000 sent
                              </span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min((subscription.usageThisMonth.dmSent / 2000) * 100, 100)}%` }} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-6 border-t border-white/5 mt-6">
                      <button
                        onClick={() => setActiveTab('billing')}
                        className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer font-display uppercase tracking-wider text-center block"
                      >
                        Upgrade Monthly Limits
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB SECTION: AUTOMATIONS RULES */}
            {activeTab === 'automations' && (
              <div className="space-y-6">

                {/* Sub-Header details */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-display font-extrabold text-white tracking-tight">DM Automation Campaigns</h2>
                    <p className="text-gray-400 text-sm">Control keywords triggers, public autoreply comment pools, and configure direct assets deliveries</p>
                  </div>

                  <button
                    onClick={() => setShowCreateRule(!showCreateRule)}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer font-display font-semibold select-none uppercase tracking-wider"
                  >
                    <span>{showCreateRule ? 'Dismiss Rule Editor' : 'Build Custom Flow rule'}</span>
                    {!showCreateRule && <Plus className="w-4 h-4" />}
                  </button>
                </div>

                {/* Create rule Form panel */}
                {showCreateRule && (
                  <div className="glass-effect rounded-2xl p-6 border border-white/10 space-y-4 animate-fadeIn">
                    <div className="flex items-center gap-2 text-white border-b border-white/5 pb-2">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <h3 className="font-display font-bold text-sm">Visual Flow Customizer</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="rule-name" className="block text-gray-400 text-xs font-medium mb-1.5">Rule Campaign Name (Internal reference)</label>
                        <input
                          id="rule-name"
                          type="text"
                          value={newRuleName}
                          onChange={(e) => setNewRuleName(e.target.value)}
                          className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all font-sans"
                          placeholder="e.g. Workbook PDF pipeline"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="rule-postId" className="block text-gray-400 text-xs font-medium mb-1.5">Post ID</label>
                          <input
                            id="rule-postId"
                            type="text"
                            value={newRulePostId}
                            onChange={(e) => setNewRulePostId(e.target.value)}
                            className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all font-mono"
                            placeholder="reel-101"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="rule-postTitle" className="block text-gray-400 text-xs font-medium mb-1.5">Post Title Placeholder</label>
                          <input
                            id="rule-postTitle"
                            type="text"
                            value={newRulePostTitle}
                            onChange={(e) => setNewRulePostTitle(e.target.value)}
                            className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all"
                            placeholder="My Secrets Reel"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="rule-keywords" className="block text-gray-400 text-xs font-medium mb-1.5">Trigger Keywords (Comma separated)</label>
                        <input
                          id="rule-keywords"
                          type="text"
                          value={newRuleKeywords}
                          onChange={(e) => setNewRuleKeywords(e.target.value)}
                          className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all font-mono text-blue-300"
                          placeholder="secrets, checklist, download, guide"
                        />
                        <span className="block text-[10px] text-gray-500 mt-1">If customers comment any of these keywords, workflow dispatches.</span>
                      </div>

                      <div>
                        <label htmlFor="rule-resource" className="block text-gray-400 text-xs font-medium mb-1.5">Deliverable Resource link</label>
                        <select
                          id="rule-resource"
                          value={newRuleResource}
                          onChange={(e) => setNewRuleResource(e.target.value)}
                          className="w-full px-3 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-semibold font-sans"
                        >
                          <option value="">-- Choose registered Deliver Vault asset --</option>
                          {resources.map((r) => (
                            <option key={r.id} value={r.id}>{r.title} ({r.type})</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="rule-replies" className="block text-gray-400 text-xs font-medium mb-1.5">Randomized Comments Auto-Replies (One per line)</label>
                        <textarea
                          id="rule-replies"
                          rows={3}
                          value={newRuleCommentReplies}
                          onChange={(e) => setNewRuleCommentReplies(e.target.value)}
                          className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all leading-normal"
                          placeholder="Check your DM! Delivered successfully 🚀&#10;Sent to your inbox request folder ✅&#10;Done! Delivered ✨"
                        />
                      </div>

                      <div>
                        <label htmlFor="rule-dm" className="block text-gray-400 text-xs font-medium mb-1.5">Private Direct Message (DM) Body</label>
                        <textarea
                          id="rule-dm"
                          rows={3}
                          value={newRuleDMMsg}
                          onChange={(e) => setNewRuleDMMsg(e.target.value)}
                          className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all"
                          placeholder="Hey! Thanks for expressing interest. Here is direct access to your growth secrets handbook:"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => setShowCreateRule(false)}
                        className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs text-gray-300 transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleCreateAutomationRule}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs text-white font-medium transition-all shadow-md shadow-blue-500/10 cursor-pointer"
                      >
                        Configure Live Rule
                      </button>
                    </div>
                  </div>
                )}

                {/* Automation Rules list grid representation */}
                <div className="grid grid-cols-1 gap-6">
                  {automations.map((rule) => {
                    const isSelectedFlow = selectedFlowRuleId === rule.id;

                    return (
                      <div 
                        key={rule.id} 
                        className={`glass-effect rounded-2xl p-5 border transition-all duration-300 ${isSelectedFlow ? 'border-blue-500/50 shadow-lg shadow-blue-500/5 bg-slate-900/60' : 'border-white/10'} space-y-4`}
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-start gap-4">
                            {/* Reel thumb placeholder */}
                            <img 
                              src={rule.postThumbnail} 
                              alt="thumb" 
                              className="w-14 h-14 rounded-xl object-cover border border-white/15 shrink-0" 
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-display font-extrabold text-[#fff] text-base leading-tight">
                                  {rule.name}
                                </h3>
                                <button 
                                  onClick={() => toggleRuleActive(rule.id, rule.isActive)}
                                  className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border select-none cursor-pointer ${rule.isActive ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-gray-500/10 text-gray-400 border-gray-500/20'}`}
                                >
                                  {rule.isActive ? 'Active' : 'Disabled'}
                                </button>
                              </div>
                              <p className="text-gray-400 text-xs mt-1 leading-none">{rule.postTitle}</p>
                              
                              {/* Rule Keyword triggers tags */}
                              <div className="flex flex-wrap gap-1 mt-2.5">
                                {rule.keywords.map((kw, i) => (
                                  <span key={i} className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/25 rounded-md text-[10px] font-mono leading-none">
                                    #{kw}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Quick statistics and deletion */}
                          <div className="flex items-center gap-4 self-end md:self-center">
                            <div className="text-right">
                              <span className="block text-[10px] text-gray-500 uppercase font-bold">Total matched</span>
                              <span className="text-white text-sm font-semibold">{rule.triggerCount} actions</span>
                            </div>

                            <button
                              onClick={() => setSelectedFlowRuleId(rule.id)}
                              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${isSelectedFlow ? 'bg-blue-600 text-white border-blue-600' : 'bg-white/5 border-white/10 text-gray-300 hover:text-white'}`}
                            >
                              Inspect Blueprint Flow
                            </button>

                            <button
                              onClick={() => handleDeleteAutomationRule(rule.id)}
                              className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                              title="Delete Automation rule"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Live Visual Connected Flow diagrams based on selected Rule campaign */}
                {selectedFlowRuleId && (() => {
                  const targetWorkflow = automations.find(a => a.id === selectedFlowRuleId);
                  if (!targetWorkflow) return null;
                  return (
                    <div className="pt-4">
                      <VisualFlowBuilder automation={targetWorkflow} resources={resources} />
                    </div>
                  );
                })()}

              </div>
            )}

            {/* TAB SECTION: REGISTERED DIGITAL RESOURCE ASSETS */}
            {activeTab === 'resources' && (
              <ResourceLibrary 
                resources={resources} 
                onAddResource={handleAddNewResource} 
                onDeleteResource={handleDeleteResource} 
              />
            )}

            {/* TAB SECTION: CO-PILOT CONFIG & DIALS */}
            {activeTab === 'settings' && (
              <div className="space-y-6">

                {/* Subheader */}
                <div>
                  <h2 className="text-2xl font-display font-extrabold text-white tracking-tight">AI & Channel Connection Desk</h2>
                  <p className="text-gray-400 text-sm">Pair Instagram accounts, manage authorization API parameters, or generate optimal campaigns with Gemini AI Suggestions</p>
                </div>

                {/* Grid layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Pair Meta setup guidelines */}
                  <div className="glass-effect rounded-2xl p-6 border border-white/10 space-y-4">
                    <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                      <Facebook className="w-5 h-5 text-blue-500" />
                      <h3 className="font-display font-bold text-sm text-white">Meta Account Integration</h3>
                    </div>

                    <p className="text-gray-400 text-xs leading-relaxed">
                      Link your authorized enterprise Meta Instagram Business profile to retrieve organic media comments webhooks directly.
                    </p>

                    {instagramAccount ? (
                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-3">
                        <div className="flex items-center gap-3">
                          <img 
                            src={instagramAccount.profilePicUrl} 
                            alt="profile" 
                            className="w-10 h-10 rounded-full object-cover border border-emerald-500/30 shrink-0" 
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="block text-white font-semibold text-xs leading-none">@{instagramAccount.username}</span>
                            <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">CONNECTED SUCCESSFULLY</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-gray-400 border-t border-white/5 pt-2">
                          <span>Followers: {instagramAccount.followersCount.toLocaleString()}</span>
                          <span>Following: {instagramAccount.followingCount}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-center space-y-1">
                        <span className="text-xs text-gray-500">No linked Instagram account metadata found.</span>
                      </div>
                    )}

                    <button
                      onClick={toggleInstagramConnection}
                      className={`w-full py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider font-display transition-all cursor-pointer ${instagramAccount ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/25' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'}`}
                    >
                      {instagramAccount ? 'Disconnect Facebook Application' : 'Simulate Connect Meta Login'}
                    </button>
                  </div>

                  {/* AI Copilot Suggestion builder (Powered by actual backend Gemini integration) */}
                  <div className="glass-effect rounded-2xl p-6 border border-white/10 space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -z-10" />

                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                        <h3 className="font-display font-bold text-sm text-white">Gemini AI Creative Co-pilot</h3>
                      </div>
                      <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">Advised parameters</span>
                    </div>

                    <p className="text-gray-400 text-xs leading-relaxed">
                      Enter your topic or post outline. Saarthi AI will consult Gemini to generate matching high-probability keywords, public replies, and optimized sales messages instantly.
                    </p>

                    <div className="space-y-3">
                      <div>
                        <label htmlFor="ai-topic" className="block text-gray-400 text-[11px] font-medium mb-1">Upcoming Post Topic</label>
                        <input
                          id="ai-topic"
                          type="text"
                          value={aiTopic}
                          onChange={(e) => setAiTopic(e.target.value)}
                          className="w-full px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 transition-all font-display"
                          placeholder="e.g. Free real-estate investing checklist ebook"
                        />
                      </div>

                      <div>
                        <label htmlFor="ai-desc" className="block text-gray-400 text-[11px] font-medium mb-1">Creative Caption Brief (Optional)</label>
                        <textarea
                          id="ai-desc"
                          rows={2}
                          value={aiDescription}
                          onChange={(e) => setAiDescription(e.target.value)}
                          className="w-full px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 transition-all text-xs"
                          placeholder="Brief goals or e-book outline..."
                        />
                      </div>

                      <button
                        type="button"
                        onClick={handleAiOptimize}
                        disabled={aiLoading || !aiTopic}
                        className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs rounded-xl shadow-lg shadow-purple-500/10 transition-all font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {aiLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Inbound Gemini Analysis...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Ask AI suggestions</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Show results suggestions */}
                    {aiSuggestions && (
                      <div className="p-3 bg-purple-900/10 border border-purple-500/20 rounded-xl space-y-2 animate-fadeIn text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-purple-300">Generated Suggestions</span>
                          <button
                            onClick={applyAiSuggestions}
                            className="text-[10px] text-purple-400 font-bold hover:underline"
                          >
                            Apply suggestions to Form
                          </button>
                        </div>
                        <div className="space-y-1 leading-snug">
                          <p className="text-white"><strong className="text-gray-400">Keywords:</strong> {aiSuggestions.keywords.join(', ')}</p>
                          <p className="text-white"><strong className="text-gray-400">Sample Autoreply:</strong> "{aiSuggestions.commentReplies[0]}"</p>
                          <p className="text-gray-300 italic py-1 border-t border-b border-white/5">"{aiSuggestions.dmMessage}"</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional detailed help steps panel */}
                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-start gap-3 text-xs text-gray-400 select-none">
                  <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block mb-1">Production Guidelines (Client integration steps)</span>
                    <p className="leading-relaxed">
                      To move past simulation, deploy Saarthi on live channels by configuring Meta Webhooks inside the developers.facebook.com app profile, registering the token verification secret, and granting <code className="text-blue-200">instagram_manage_comments</code> permissions. Custom endpoints handles all incoming webhook formats natively.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* TAB SECTION: SUBSCRIPTIONS & BILLINGS */}
            {activeTab === 'billing' && (
              <PricingPage 
                onSelectPlan={handleSelectPlanTier} 
                currentPlanName={subscription?.name} 
              />
            )}

            {/* TAB SECTION: SUPER ADMINISTRATION */}
            {activeTab === 'admin' && (
              <AdminPanel 
                users={allUsers} 
                logs={auditLogs} 
                onSetUserStatus={handleSetUserStatusAdmin} 
                onClearLogs={handleClearLogsAdmin} 
              />
            )}

          </div>
        )}

      </main>

      {/* Simulator Lateral Drawer Panel Overlay */}
      {showTesterDrawer && (
        <div className="fixed inset-0 bg-[#000]/70 backdrop-blur-sm z-50 flex justify-end select-none">
          <div className="w-full max-w-lg bg-slate-950/95 border-l border-white/10 p-6 overflow-y-auto overflow-x-hidden relative flex flex-col justify-between animate-fadeIn">
            <div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-6">
                <div className="flex items-center gap-2">
                  <Play className="w-5 h-5 text-pink-400" />
                  <span className="text-sm font-display font-extrabold text-white uppercase tracking-wider">Comment Webhook Simulation</span>
                </div>
                <button 
                  onClick={() => setShowTesterDrawer(false)}
                  className="p-1.5 text-gray-500 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Injected Webhook Tester element, updating metrics dynamically */}
              <WebhookTester 
                automations={automations} 
                onSimulationSuccess={triggerFullDataReload} 
              />
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 text-center">
              <span className="text-[10px] text-gray-600 font-mono">Saarthi Webhook simulation engine — v2.3</span>
            </div>
          </div>
        </div>
      )}

      {/* Universal Footer */}
      <footer className="border-t border-white/10 select-none py-6 text-center text-xs text-gray-500 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display font-semibold">
            Saarthi AI — Enterprise comment & private message workflows platform © 2026. All rights secured.
          </span>
          <div className="flex gap-4">
            <a href="#webhook-tester" onClick={(e) => { e.preventDefault(); setShowTesterDrawer(true); }} className="hover:text-white transition-all">Developer Handshake Simulator</a>
            <span>•</span>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Mock Term policies configured inside the sandbox preset."); }} className="hover:text-white transition-all">Terms & SLA policies</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
