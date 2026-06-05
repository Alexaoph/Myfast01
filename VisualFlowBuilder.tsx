import { AutomationRule, ResourceItem } from '../types';
import { 
  Sparkles, 
  MessageSquare, 
  Settings, 
  ArrowRight, 
  TrendingUp, 
  BookOpen, 
  Zap,
  Info
} from 'lucide-react';

interface VisualFlowBuilderProps {
  automation: AutomationRule;
  resources: ResourceItem[];
}

export default function VisualFlowBuilder({ automation, resources }: VisualFlowBuilderProps) {
  const matchedResource = resources.find(r => r.id === automation.resourceId);

  // Define steps
  const steps = [
    {
      id: 'step-trigger',
      title: '1. Inbound Comment Trigger',
      subtitle: `On Post: "${automation.postTitle.substring(0, 18)}..."`,
      icon: <MessageSquare className="w-5 h-5 text-pink-400" />,
      color: 'border-pink-500/30 text-pink-400 bg-pink-500/5',
      desc: 'Listens to all dynamic comments left on your featured reel'
    },
    {
      id: 'step-keyword',
      title: '2. Keyword Match Engine',
      subtitle: `Matches: [${automation.keywords.join(', ')}]`,
      icon: <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />,
      color: 'border-yellow-500/30 text-yellow-400 bg-yellow-500/5',
      desc: 'Validates if incoming user comments contain your target keywords'
    },
    {
      id: 'step-reply',
      title: '3. Random Public Reply',
      subtitle: `${automation.commentReplies.length} template variations`,
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      color: 'border-purple-500/30 text-purple-400 bg-purple-500/5',
      desc: 'Instantly comments back to post naturally to boost SEO'
    },
    {
      id: 'step-dm',
      title: '4. Secure DM Dispatch',
      subtitle: 'Delivered instantly to inbox',
      icon: <ArrowRight className="w-5 h-5 text-blue-400" />,
      color: 'border-blue-500/30 text-blue-400 bg-blue-500/5',
      desc: 'Launches full sales flow via secure Instagram DM request'
    },
    {
      id: 'step-resource',
      title: '5. Resource Delivery',
      subtitle: matchedResource ? `File: "${matchedResource.title.substring(0, 15)}..."` : 'Default Link',
      icon: <BookOpen className="w-5 h-5 text-emerald-400" />,
      color: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5',
      desc: 'Safely delivers the linked spreadsheet, Notion page, or PDF link'
    },
    {
      id: 'step-analytics',
      title: '6. Live Analytics Save',
      subtitle: `${automation.triggerCount} conversions registered`,
      icon: <TrendingUp className="w-5 h-5 text-cyan-400" />,
      color: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5',
      desc: 'Logs conversion ratios to your premium dashboard'
    }
  ];

  return (
    <div className="glass-effect rounded-2xl p-6 border border-white/10 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-white">Visual Flow Engine Blueprint</h4>
            <p className="text-gray-400 text-xs">Real-time workflow pipelines for "{automation.name}"</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded-lg text-[10px] font-semibold tracking-wider uppercase">
          <Zap className="w-3.5 h-3.5" /> LIVE PIPELINE ACTIVE
        </div>
      </div>

      {/* Grid Flow nodes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
        {/* SVG flowchart arrow connection overlay for standard desktop layouts */}
        <div className="hidden lg:block absolute inset-0 -z-10 pointer-events-none opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Connection path Line 1 -> Line 2 */}
            <path d="M 210,65 L 290,65" stroke="#9333ea" strokeWidth="2" fill="none" className="animated-flow-line" />
            <path d="M 520,65 L 600,65" stroke="#9333ea" strokeWidth="2" fill="none" className="animated-flow-line" />
            
            {/* Connection path row 2 */}
            <path d="M 210,195 L 290,195" stroke="#3b82f6" strokeWidth="2" fill="none" className="animated-flow-line" />
            <path d="M 520,195 L 600,195" stroke="#3b82f6" strokeWidth="2" fill="none" className="animated-flow-line" />
            
            {/* Row curve loops */}
            <path d="M 720,100 C 720,130 110,130 110,160" stroke="#a855f7" strokeWidth="2" strokeDasharray="5" fill="none" />
          </svg>
        </div>

        {steps.map((step, index) => (
          <div 
            key={step.id} 
            className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between ${step.color} glass-effect relative group`}
          >
            {/* Floating Index indicator */}
            <div className="absolute top-3 right-3 opacity-15 font-sans font-bold text-lg group-hover:opacity-40 transition-all">
              0{index + 1}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                {step.icon}
                <span className="font-display font-bold text-sm text-white">{step.title}</span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
              <span className="text-gray-500 text-[10px] font-mono tracking-wider uppercase font-semibold">Value state</span>
              <span className="text-white text-[11px] font-mono font-medium">{step.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-start gap-2 text-xs text-gray-400 select-none">
        <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <p>
          This visual node sequence is compiled on Meta Graph servers. When comments trigger matches, actions are dispatched sequentially with under 47ms lateral latency.
        </p>
      </div>
    </div>
  );
}
