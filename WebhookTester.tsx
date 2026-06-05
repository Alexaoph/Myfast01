import React, { useState } from 'react';
import { Play, CheckCircle, XCircle, ChevronRight, MessageSquare, Mail, RefreshCw, Layers } from 'lucide-react';
import { AutomationRule } from '../types';

interface WebhookTesterProps {
  automations: AutomationRule[];
  onSimulationSuccess: () => void;
}

export default function WebhookTester({ automations, onSimulationSuccess }: WebhookTesterProps) {
  const [commentator, setCommentator] = useState('creative_alex');
  const [commentText, setCommentText] = useState('send secrets guide please');
  const [customPostId, setCustomPostId] = useState('reel-101');
  const [isLoading, setIsLoading] = useState(false);
  const [simulationResult, setSimulationResult] = useState<{
    matched: boolean;
    selectedReply?: string;
    dmSent?: string;
    steps: { action: string; outcome: string; success: boolean }[];
  } | null>(null);

  const [activeTab, setActiveTab] = useState<'triggers' | 'guide'>('triggers');

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !commentator.trim()) return;

    setIsLoading(true);
    setSimulationResult(null);

    try {
      const response = await fetch('/api/instagram/webhook-simulate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          commentator,
          text: commentText,
          postId: customPostId,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSimulationResult(data);
        onSimulationSuccess(); // Trigger parent stats reload
      } else {
        setSimulationResult({
          matched: false,
          steps: [
            {
              action: 'Ingest Webhook Message',
              outcome: `Error: ${data.error || 'Server failed to process simulator webhook.'}`,
              success: false,
            },
          ],
        });
      }
    } catch (err) {
      console.error(err);
      setSimulationResult({
        matched: false,
        steps: [
          {
            action: 'Network Handshake',
            outcome: 'Could not connect to webhook server listener. Verify connection.',
            success: false,
          },
        ],
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadPreset = (kw: string, postId: string) => {
    setCommentText(kw);
    setCustomPostId(postId);
  };

  return (
    <div id="webhook-tester" className="glass-effect rounded-2xl p-6 border border-white/10 relative overflow-hidden">
      {/* Decorative gradient blur in background */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -z-10" />

      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl">
            <Layers className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white">Interactive Webhook Simulator</h3>
            <p className="text-gray-400 text-xs text-balance">Test Comment keywords & trace real-time execution steps</p>
          </div>
        </div>
        <div className="flex gap-1 bg-white/5 p-1 rounded-lg text-xs">
          <button
            onClick={() => setActiveTab('triggers')}
            type="button"
            className={`px-3 py-1.5 rounded-md transition-all font-medium ${activeTab === 'triggers' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
          >
            Triggers
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            type="button"
            className={`px-3 py-1.5 rounded-md transition-all font-medium ${activeTab === 'guide' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
          >
            Guide
          </button>
        </div>
      </div>

      {activeTab === 'guide' ? (
        <div className="text-sm text-gray-300 space-y-3 bg-white/5 p-4 rounded-xl border border-white/5 mb-4">
          <p className="font-medium text-white mb-1 font-display">How does Instagram Automation work?</p>
          <ol className="list-decimal list-inside space-y-2 text-xs text-gray-400">
            <li>A fan leaves a comment specifying a configured keyword (e.g., <code className="text-blue-300 bg-white/5 px-1 py-0.5 rounded">secrets</code>).</li>
            <li>Meta's Graph Webhook immediately notifies the Saarthi servers in ~31ms.</li>
            <li>Saarthi processes the payload, updates metrics, and triggers a public reply template selected at random.</li>
            <li>A direct message containing the linked Google Drive link, PDF download, or Notion template is delivered instantly.</li>
          </ol>
          <div className="pt-2">
            <button
              onClick={() => setActiveTab('triggers')}
              type="button"
              className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-medium"
            >
              Open Simulation Form <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSimulate} className="space-y-4 mb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sim-username" className="block text-gray-400 text-xs font-medium mb-1.5">Simulated Username</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-500 font-mono text-xs">@</span>
                <input
                  id="sim-username"
                  type="text"
                  value={commentator}
                  onChange={(e) => setCommentator(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-all font-mono"
                  placeholder="instagram_user"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="sim-post" className="block text-gray-400 text-xs font-medium mb-1.5">Instagram Post Selector</label>
              <select
                id="sim-post"
                value={customPostId}
                onChange={(e) => setCustomPostId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all"
              >
                {automations.map((a) => (
                  <option key={a.id} value={a.postId}>
                    {a.postTitle.length > 30 ? a.postTitle.substring(0, 30) + '...' : a.postTitle}
                  </option>
                ))}
                <option value="other-reel">Other Unlisted Reel</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="sim-comment" className="block text-gray-400 text-xs font-medium mb-1.5">Simulated Comment Text</label>
            <input
              id="sim-comment"
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-all"
              placeholder="e.g. Can I have the guide link?"
              required
            />
          </div>

          {/* Quick Preset Tags based on active rules */}
          {automations.length > 0 && (
            <div className="bg-slate-900/50 p-2.5 rounded-xl border border-white/5">
              <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-semibold mb-1.5">Quick Match Presets</span>
              <div className="flex flex-wrap gap-1.5">
                {automations.map((rule) => 
                  rule.keywords.map((kw) => (
                    <button
                      key={`${rule.id}-${kw}`}
                      type="button"
                      onClick={() => loadPreset(kw, rule.postId)}
                      className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-gray-300 text-[11px] rounded-lg transition-all border border-white/10 flex items-center gap-1 font-mono"
                    >
                      <span>"{kw}"</span>
                      <span className="text-gray-500 text-[9px] font-sans">({rule.postId})</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || automations.length === 0}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all font-display uppercase tracking-wider"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Simulating Webhook Web Handshake...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Fire Hook Signal Event</span>
              </>
            )}
          </button>
        </form>
      )}

      {/* Simulator Stepper Steps Result Stream */}
      {simulationResult && (
        <div className="mt-4 p-4 bg-slate-950/80 rounded-xl border border-white/10 animate-fadeIn space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider font-display">Simulation Engine Trace</span>
            <div className="flex items-center gap-1 text-[11px]">
              {simulationResult.matched ? (
                <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" /> MATCHED AUTOMATION
                </span>
              ) : (
                <span className="text-amber-400 flex items-center gap-1 font-semibold">
                  <XCircle className="w-3.5 h-3.5" /> NO MATCH TRACE
                </span>
              )}
            </div>
          </div>

          {/* List of actions analyzed */}
          <div className="space-y-3">
            {simulationResult.steps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs">
                {step.success ? (
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                )}
                <div>
                  <div className="font-semibold text-white">{step.action}</div>
                  <div className="text-gray-400 text-[11px] leading-relaxed font-mono">{step.outcome}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Public response dispatch summary */}
          {simulationResult.matched && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 mt-2 border-t border-white/5">
              <div className="p-2 bg-white/5 rounded-lg border border-white/5 space-y-1">
                <span className="text-[10px] uppercase font-bold text-gray-400 flex items-center gap-1 font-display">
                  <MessageSquare className="w-3 h-3 text-pink-400" /> Auto comment success
                </span>
                <p className="text-white text-xs bg-slate-900/40 p-1.5 rounded font-sans italic border border-white/5">
                  @{commentator}: {selectedReplyTemplate(simulationResult.selectedReply)}
                </p>
              </div>

              <div className="p-2 bg-white/5 rounded-lg border border-white/5 space-y-1">
                <span className="text-[10px] uppercase font-bold text-gray-400 flex items-center gap-1 font-display">
                  <Mail className="w-3 h-3 text-purple-400" /> DM Delivered Link
                </span>
                <p className="text-white text-xs bg-slate-900/40 p-1.5 rounded font-mono break-all leading-tight border border-white/5 whitespace-pre-wrap">
                  {simulationResult.dmSent}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function selectedReplyTemplate(replyOptional?: string) {
  return replyOptional || "Sent successfully! Check your inbox ✨";
}
