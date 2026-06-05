import { Check, ShieldCheck, Zap } from 'lucide-react';
import { SubscriptionPlan } from '../types';

interface PricingPageProps {
  onSelectPlan: (planName: string) => void;
  currentPlanName?: string;
}

export default function PricingPage({ onSelectPlan, currentPlanName }: PricingPageProps) {
  const plans: SubscriptionPlan[] = [
    {
      id: 'sub-free',
      name: 'Free',
      price: 0,
      interval: 'month',
      limits: { automations: 1, commentsProcessed: 50, dmSentLimit: 50, resourcesUploaded: 1 },
      features: [
        '1 Active Automation rule',
        '50 Automation comments /mo',
        '50 Secure DM Dispatches',
        'Standard PDF deliverable formats',
        'Basic local statistics dashboard'
      ]
    },
    {
      id: 'sub-starter',
      name: 'Starter',
      price: 19,
      interval: 'month',
      limits: { automations: 5, commentsProcessed: 500, dmSentLimit: 500, resourcesUploaded: 5 },
      features: [
        '5 Active Automation rules',
        '500 Comment Processings /mo',
        '500 Direct Message dispatches',
        'Support Google Drive & Notion templates',
        'Comprehensive 14-day history reports'
      ]
    },
    {
      id: 'sub-growth',
      name: 'Growth',
      price: 49,
      interval: 'month',
      limits: { automations: 20, commentsProcessed: 2000, dmSentLimit: 2000, resourcesUploaded: 25 },
      features: [
        '20 Active Automation rules',
        '2,000 Comment Processings /mo',
        '2,000 Direct Message dispatches',
        'Gemini API Keywords Co-Pilot',
        'Bespoke Visual Flow Builders',
        'Priority Webhook Latency Queue (~12ms)'
      ]
    },
    {
      id: 'sub-enterprise',
      name: 'Enterprise',
      price: 149,
      interval: 'month',
      limits: { automations: 100, commentsProcessed: 10000, dmSentLimit: 10000, resourcesUploaded: 100 },
      features: [
        'Infinite Automation Rules',
        'Uncapped Webhook triggers',
        'Raw CSV Analytics download exports',
        'Dedicated SLA API Account Manager',
        'Custom Webhooks for 3rd party CRMs'
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-semibold tracking-wide uppercase font-display border border-blue-500/15">
          <Zap className="w-3.5 h-3.5 fill-blue-400" /> Transparent Subscription Models
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight leading-none">
          Scale your Instagram Reach Automatically
        </h2>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
          Upgrade your workspace. Upgrade, downgrade, or cancel your automated pipelines anytime with premium high-concurrency systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
        {plans.map((plan) => {
          const isCurrent = currentPlanName?.toLowerCase() === plan.name.toLowerCase();
          const isGrowthP = plan.name === 'Growth';

          return (
            <div 
              key={plan.id}
              className={`glass-effect rounded-2xl p-6 border flex flex-col justify-between transition-all duration-300 ${isGrowthP ? 'border-purple-500 bg-purple-950/20 ring-1 ring-purple-500/30 lg:scale-[1.03]' : 'border-white/10'} relative overflow-hidden group`}
            >
              {isGrowthP && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-600 to-indigo-600 text-white text-[10px] uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-bl-xl font-display shadow-lg">
                  Most Popular saas choice
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">{plan.name} Plan</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-extrabold text-white tracking-tight">${plan.price}</span>
                    <span className="text-gray-400 text-xs font-medium">/{plan.interval}</span>
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-gray-300">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${isGrowthP ? 'text-purple-400' : 'text-blue-500'}`} />
                      <span className="leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 space-y-3">
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  type="button"
                  disabled={isCurrent}
                  className={`w-full py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider font-display transition-all duration-300 cursor-pointer ${isCurrent ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 cursor-default flex items-center justify-center gap-1.5' : isGrowthP ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/10' : 'bg-white/5 hover:bg-white/10 text-white'}`}
                >
                  {isCurrent ? (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Active Subscription</span>
                    </>
                  ) : (
                    <span>Subscribe to Tiers</span>
                  )}
                </button>
                <p className="text-center text-[10px] text-gray-500">
                  Instantly active inside preview sandbox
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
