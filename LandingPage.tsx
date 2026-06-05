import { ArrowRight, Zap, Play, MessageSquare, Shield, Rocket, ChevronRight, CheckCircle2, Bot } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigateToLogin: () => void;
}

export default function LandingPage({ onGetStarted, onNavigateToLogin }: LandingPageProps) {
  const features = [
    {
      icon: <MessageSquare className="w-5 h-5 text-blue-400" />,
      title: 'Auto Comment Parser',
      desc: 'Detects specified keywords left on any Featured Reel or Post and replies back automatically with randomized natural template loops immediately to elevate ranking parameters.'
    },
    {
      icon: <Rocket className="w-5 h-5 text-purple-400" />,
      title: 'Direct DM Dispatches',
      desc: 'Deliver lead magnets, Notion outlines, or protected PDF files straight to comments commentators inboxes. Moves users from comments to close conversational pipelines instantly.'
    },
    {
      icon: <Bot className="w-5 h-5 text-yellow-400 animate-pulse" />,
      title: 'Gemini AI Advisor',
      desc: 'Generate high-performance keywords, engaging caption outlines, and creative reply trees based on target viewers and video content automatically.'
    },
    {
      icon: <Shield className="w-5 h-5 text-emerald-400" />,
      title: 'Safe Webhook Engine',
      desc: 'Leverages Meta Graph API webhooks with zero polling. Delivers dispatches reliably in under 85ms while complying with standard Instagram guidelines.'
    }
  ];

  const stats = [
    { value: '1.4M+', label: 'Comments Processed' },
    { value: '98.4%', label: 'Delivery Success Rate' },
    { value: '3.8x', label: 'Average Leads Increase' },
    { value: '47ms', label: 'Inbound Ingest Latency' }
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Hero Header Area */}
      <div className="text-center space-y-6 max-w-4xl mx-auto px-4 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-10" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 text-xs text-gray-300 rounded-full font-semibold tracking-wide uppercase font-display backdrop-blur">
          <Zap className="w-3.5 h-3.5 text-blue-400 fill-blue-400/20" /> Leading Comment-to-DM Instagram Pilot
        </div>

        <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-none text-balance">
          Convert Instagram Comments <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent">
            Into Automation Pipelines
          </span>
        </h1>

        <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed text-balance">
          Deliver PDFs, Notion spaces, Google Drive folders, and lead checklists straight to Direct Messages. Elevate organic ranking parameters automatically in 2026.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider font-display rounded-xl transition-all shadow-lg shadow-blue-500/20 cursor-pointer select-none"
          >
            <span>Register & Start Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onNavigateToLogin}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider font-display rounded-xl border border-white/10 transition-all cursor-pointer select-none"
          >
            <span>Sign In to Workspace</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Counter Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 glass-effect rounded-2xl border border-white/10 max-w-5xl mx-auto">
        {stats.map((st, idx) => (
          <div key={idx} className="text-center p-4 rounded-xl hover:bg-white/5 transition-all">
            <div className="text-2xl md:text-4xl font-display font-extrabold text-white tracking-tight">{st.value}</div>
            <div className="text-gray-400 text-xs mt-1.5 leading-none">{st.label}</div>
          </div>
        ))}
      </div>

      {/* Core Features Grid */}
      <div className="space-y-10 max-w-6xl mx-auto px-4">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
            Comprehensive Growth Infrastructure
          </h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            Engineered for creators, digital marketers, subscription hubs, and businesses seeking lightning-fast automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feat, idx) => (
            <div 
              key={idx} 
              className="p-6 glass-effect hover:bg-white/10 border border-white/10 rounded-2xl flex gap-4 transition-all duration-300"
            >
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 h-fit text-white shrink-0">
                {feat.icon}
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-base text-white">{feat.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Workflow Infographic Box */}
      <div className="glass-effect rounded-2xl p-6 border border-white/10 max-w-4xl mx-auto overflow-hidden relative">
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl -z-10" />

        <div className="text-center space-y-2 mb-8">
          <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded font-bold uppercase tracking-widest font-display">Live Execution Flow</span>
          <h3 className="font-display font-bold text-lg text-white">How automated leads are gathered</h3>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-3xl mx-auto relative">
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-center space-y-1 z-10 w-full md:w-44 hover:border-blue-500 transition-all">
            <div className="text-xs font-semibold text-white">1. Core Comment</div>
            <p className="text-[10px] text-gray-400 leading-snug">Client comments "secrets" on your video reel</p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-600 rotate-90 md:rotate-0" />
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-center space-y-1 z-10 w-full md:w-44 hover:border-blue-500 transition-all">
            <div className="text-xs font-semibold text-white">2. Meta Webhook</div>
            <p className="text-[10px] text-gray-400 leading-snug">Webhook immediately relays signal payload in ~45ms</p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-600 rotate-90 md:rotate-0" />
          <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-center space-y-1 z-10 w-full md:w-44 hover:border-purple-500 transition-all font-semibold">
            <div className="text-xs text-white">3. Direct DM Send</div>
            <p className="text-[10px] text-gray-300 leading-snug">Public reply commented; DM dispatched with e-book immediately</p>
          </div>
        </div>
      </div>

      {/* CTA final banner */}
      <div className="text-center space-y-5 py-6">
        <h3 className="text-xl md:text-2xl font-display font-bold text-white">Ready to automate your marketing campaigns?</h3>
        <button
          onClick={onGetStarted}
          className="px-8 py-3.5 bg-white text-black font-bold text-xs rounded-xl uppercase tracking-wider hover:bg-gray-200 transition-all font-display select-none cursor-pointer"
        >
          Connect Account Now
        </button>
      </div>
    </div>
  );
}
