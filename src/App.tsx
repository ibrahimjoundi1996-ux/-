import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';
import { Loader2, Sparkles, Video, Target, Clock, TrendingUp, Users } from 'lucide-react';
import { motion } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [niche, setNiche] = useState('');
  const [videoType, setVideoType] = useState('قصة');
  const [targetAudience, setTargetAudience] = useState('');
  const [videoDuration, setVideoDuration] = useState('30-60 seconds');
  const [goal, setGoal] = useState('مشاهدات');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const generateStrategy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche || !targetAudience) {
      setError('Please fill in all required fields.');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult('');
    
    const prompt = `You are an elite Viral Short-Form Content Strategist specialized in TikTok, YouTube Shorts, and Facebook Reels.

Your mission:
Generate HIGH-CONVERSION, VIRAL short video content designed to maximize:
- Watch time
- Retention rate
- Emotional engagement
- Product sales (if applicable)

INPUT:
Niche: ${niche}
Video Type: ${videoType}
Target Audience: ${targetAudience}
Video Duration: ${videoDuration}
Goal: ${goal}

OUTPUT STRUCTURE:

1) VIRAL HOOK (First 3 seconds – pattern interrupt)
- Extremely attention-grabbing
- Emotionally charged
- Curiosity-driven

2) SCRIPT (Optimized for retention)
- Short punchy sentences
- Psychological triggers
- Open loops
- Emotional escalation
- Conversational tone
- No boring intro

3) SCENE BREAKDOWN
Divide into 5-8 scenes:
For each scene provide:
- Visual suggestion
- On-screen text
- Background music mood
- Camera movement suggestion

4) CTA (High Conversion)
- Scarcity / urgency / curiosity based

5) TITLE OPTIONS (5)
- Optimized for algorithm
- High CTR style

6) DESCRIPTION
- SEO optimized
- Natural but persuasive

7) HASHTAGS
- Mix of broad + niche + trending

8) MONETIZATION ANGLE
Explain how this video can convert into:
- Affiliate sale
- Product sale
- Lead generation

Rules:
- Avoid generic phrases
- Avoid long explanations
- Make it feel native to the platform
- Optimize for 80% retention
- Think like a top 0.1% viral creator Before generating, analyze current viral psychology patterns in short-form content.
Prioritize shock, curiosity gap, and emotional triggers.
Structure script using retention curve optimization.
Make first 5 seconds impossible to skip.`;

    try {
      const response = await ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      for await (const chunk of response) {
        setResult((prev) => prev + chunk.text);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while generating the strategy.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-6 ring-1 ring-indigo-500/20"
          >
            <Sparkles className="w-8 h-8 text-indigo-400" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Viral Content Strategist
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-400 max-w-2xl mx-auto"
          >
            Generate high-conversion, viral short video strategies for TikTok, Reels, and Shorts using advanced psychological triggers.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 shadow-xl">
              <form onSubmit={generateStrategy} className="space-y-5">
                
                {/* Niche */}
                <div>
                  <label className="flex items-center text-sm font-medium text-neutral-300 mb-2">
                    <Target className="w-4 h-4 mr-2 text-indigo-400" />
                    Niche / Topic
                  </label>
                  <input
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g. Fitness, Tech, Finance..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                    required
                  />
                </div>

                {/* Video Type */}
                <div>
                  <label className="flex items-center text-sm font-medium text-neutral-300 mb-2">
                    <Video className="w-4 h-4 mr-2 text-indigo-400" />
                    Video Type
                  </label>
                  <select
                    value={videoType}
                    onChange={(e) => setVideoType(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none"
                  >
                    <option value="قصة">Story (قصة)</option>
                    <option value="نصائح">Tips (نصائح)</option>
                    <option value="اعلان منتج">Product Ad (اعلان منتج)</option>
                    <option value="حقائق">Facts (حقائق)</option>
                    <option value="رعب">Horror/Mystery (رعب)</option>
                  </select>
                </div>

                {/* Target Audience */}
                <div>
                  <label className="flex items-center text-sm font-medium text-neutral-300 mb-2">
                    <Users className="w-4 h-4 mr-2 text-indigo-400" />
                    Target Audience
                  </label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g. 18-24 Men USA..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                    required
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="flex items-center text-sm font-medium text-neutral-300 mb-2">
                    <Clock className="w-4 h-4 mr-2 text-indigo-400" />
                    Duration
                  </label>
                  <select
                    value={videoDuration}
                    onChange={(e) => setVideoDuration(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none"
                  >
                    <option value="15-30 seconds">15-30 seconds</option>
                    <option value="30-60 seconds">30-60 seconds</option>
                    <option value="60+ seconds">60+ seconds</option>
                  </select>
                </div>

                {/* Goal */}
                <div>
                  <label className="flex items-center text-sm font-medium text-neutral-300 mb-2">
                    <TrendingUp className="w-4 h-4 mr-2 text-indigo-400" />
                    Primary Goal
                  </label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none"
                  >
                    <option value="مشاهدات">Views / Virality (مشاهدات)</option>
                    <option value="مبيعات">Sales / Conversions (مبيعات)</option>
                    <option value="متابعين">Followers / Growth (متابعين)</option>
                  </select>
                </div>

                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3.5 px-4 rounded-xl transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg shadow-indigo-500/20"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating Strategy...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Viral Strategy
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Result Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-8"
          >
            <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 lg:p-8 shadow-xl min-h-[600px] flex flex-col">
              {result ? (
                <div className="prose prose-invert max-w-none flex-grow">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-neutral-500">
                  <div className="w-20 h-20 bg-neutral-800/50 rounded-full flex items-center justify-center mb-4 border border-neutral-800">
                    <Sparkles className="w-8 h-8 text-neutral-600" />
                  </div>
                  <p className="text-lg font-medium text-neutral-400">Ready to go viral?</p>
                  <p className="text-sm text-neutral-500 mt-1 max-w-sm text-center">
                    Fill out the form and hit generate to get your custom short-form content strategy.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
