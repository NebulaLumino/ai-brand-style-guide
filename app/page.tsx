'use client';

import { useState } from 'react';

const TONE_OPTIONS = [
  { value: 'professional', label: 'Professional & Corporate' },
  { value: 'playful', label: 'Playful & Fun' },
  { value: 'luxury', label: 'Luxury & Elegant' },
  { value: 'minimal', label: 'Minimal & Clean' },
  { value: 'bold', label: 'Bold & Energetic' },
  { value: 'warm', label: 'Warm & Approachable' },
  { value: 'tech', label: 'Tech & Innovative' },
  { value: 'creative', label: 'Creative & Artistic' },
];

export default function BrandStyleGuidePage() {
  const [brandName, setBrandName] = useState('');
  const [industry, setIndustry] = useState('');
  const [description, setDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [tone, setTone] = useState('professional');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!brandName.trim()) { setError('Please enter a brand name.'); return; }
    if (!industry.trim()) { setError('Please enter an industry.'); return; }
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/brand-style-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brandName, industry, description, targetAudience, tone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-violet-400 mb-2">Brand Style Guide Generator</h1>
          <p className="text-gray-400">Generate a comprehensive visual identity and brand style guide in seconds.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-violet-300">Brand Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Brand Name *</label>
              <input
                type="text"
                value={brandName}
                onChange={e => setBrandName(e.target.value)}
                placeholder="e.g., Lumina, Meridian, Apex"
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/70 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Industry *</label>
              <input
                type="text"
                value={industry}
                onChange={e => setIndustry(e.target.value)}
                placeholder="e.g., SaaS, Fashion, Food & Beverage"
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/70 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Tone & Personality *</label>
              <div className="grid grid-cols-2 gap-2">
                {TONE_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setTone(opt.value)}
                    className={`text-sm px-3 py-2 rounded-lg border transition text-left ${
                      tone === opt.value
                        ? 'border-violet-500 bg-violet-500/15 text-violet-300'
                        : 'border-gray-600/50 bg-gray-800/40 text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Brand Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="What does your brand do? What's its mission? What makes it unique?"
                rows={3}
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/70 transition resize-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Audience</label>
              <input
                type="text"
                value={targetAudience}
                onChange={e => setTargetAudience(e.target.value)}
                placeholder="e.g., Gen Z women, B2B executives, indie game developers"
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/70 transition"
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 disabled:text-violet-300 rounded-xl font-semibold transition"
            >
              {loading ? 'Generating...' : 'Generate Style Guide'}
            </button>
          </div>

          {/* Output */}
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-violet-300 mb-4">Generated Style Guide</h2>
            {output ? (
              <div className="prose prose-invert prose-violet max-w-none text-gray-300">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
                {loading ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                    <span>Generating your brand style guide...</span>
                  </div>
                ) : (
                  'Your style guide will appear here.'
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
