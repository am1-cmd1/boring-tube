"use client";

import { useState } from "react";
import { Search, Youtube, TrendingUp, DollarSign, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [niche, setNiche] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const generateTopics = () => {
    if (!niche) return;
    setLoading(true);
    
    // Simulate API call / algorithmic generation
    setTimeout(() => {
      setResults({
        comparison: [
          `${niche} vs Excel`,
          `${niche} vs [Competitor]`,
          `Best ${niche} for small business 2024`
        ],
        decision: [
          `${niche} pricing guide`,
          `Is ${niche} worth it?`,
          `${niche} case study ROI`
        ],
        problem: [
          `How to solve [Problem] with ${niche}`,
          `Why your current ${niche} strategy is failing`,
          `Top 5 mistakes when choosing a ${niche}`
        ],
        tutorial: [
          `${niche} setup guide for beginners`,
          `Advanced ${niche} workflow tutorial`,
          `Integrating ${niche} with your stack`
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-8 max-w-4xl mx-auto">
      {/* Header */}
      <header className="w-full flex justify-between items-center mb-16 pt-4">
        <div className="flex items-center gap-2 font-bold text-xl text-slate-800">
          <Youtube className="w-6 h-6 text-red-600" />
          <span>BoringTube</span>
        </div>
        <div className="text-sm text-slate-500">From the maker of nothing</div>
      </header>

      {/* Hero */}
      <div className="text-center mb-12 space-y-4">
        <div className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold mb-2">
          FOR B2B FOUNDERS
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900">
          Stop chasing virality.<br/>Start chasing <span className="text-red-600">revenue</span>.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Your customers aren't looking for entertainment. They are looking for solutions.
          Find the "boring" high-intent topics that convert cold traffic into demos.
        </p>
      </div>

      {/* Input */}
      <div className="w-full max-w-xl relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex bg-white rounded-lg shadow-xl overflow-hidden p-2">
          <input 
            type="text"
            placeholder="e.g. CRM for Plumbers, AI Copywriting, Kubernetes Monitoring..."
            className="flex-1 px-4 py-3 outline-none text-slate-700 placeholder:text-slate-400"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generateTopics()}
          />
          <button 
            onClick={generateTopics}
            disabled={loading || !niche}
            className="bg-slate-900 text-white px-6 py-2 rounded-md font-medium hover:bg-slate-800 transition flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Find Topics'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="w-full mt-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Card 1: Comparisons */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-blue-600">
                <TrendingUp className="w-5 h-5" />
                <h3 className="font-bold">Comparison / Alternatives</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">High intent. People comparing are ready to buy.</p>
              <ul className="space-y-3">
                {results.comparison.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 p-2 hover:bg-slate-50 rounded cursor-pointer transition">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-slate-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2: Decision */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-green-600">
                <DollarSign className="w-5 h-5" />
                <h3 className="font-bold">Decision Stage</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">Bottom of funnel. Validation before purchase.</p>
              <ul className="space-y-3">
                {results.decision.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 p-2 hover:bg-slate-50 rounded cursor-pointer transition">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-slate-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Problem Aware */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-orange-600">
                <Search className="w-5 h-5" />
                <h3 className="font-bold">Problem Solving</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">Capture them when they feel the pain.</p>
              <ul className="space-y-3">
                {results.problem.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 p-2 hover:bg-slate-50 rounded cursor-pointer transition">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-slate-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 4: Tutorial */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-purple-600">
                <Youtube className="w-5 h-5" />
                <h3 className="font-bold">Tutorials</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">Show, don't just tell. Demonstrate value.</p>
              <ul className="space-y-3">
                {results.tutorial.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 p-2 hover:bg-slate-50 rounded cursor-pointer transition">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-slate-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}
