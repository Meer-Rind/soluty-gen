import { Video, Sparkles, Users, TrendingUp, Target, CheckCircle2, Play, Zap } from "lucide-react";

export default function UGCVideoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        {/* Hero Section */}
        <section className="pt-12 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              UGC Video Agent that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-500">
                creates content
              </span>{" "}
              while you sleep.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Generate authentic user-generated content videos at scale. Our UGC Agent matches
              creators, writes scripts, manages production, and optimizes performance — so you
              get scroll-stopping content without the coordination headache.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-500 text-white font-semibold rounded-lg hover:from-rose-700 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl">
                Get UGC Video Bot →
              </button>
              <button className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all border border-slate-200">
                See UGC Agent in action
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-rose-500" />
                <span>AI creator matching & briefing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-rose-500" />
                <span>Script writing & hook testing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-rose-500" />
                <span>Performance optimization</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-xs text-slate-500">UGC Agent • Active Campaigns</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-rose-50 border border-rose-100">
                  <Users className="w-8 h-8 text-rose-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Match: Finding creators</h3>
                      <span className="text-xs px-2 py-1 rounded bg-rose-100 text-rose-700">Matching</span>
                    </div>
                    <p className="text-sm text-slate-600">12 creators matched to campaign brief.</p>
                    <div className="mt-2 h-1.5 bg-rose-200 rounded-full overflow-hidden">
                      <div className="h-full bg-rose-600 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 border border-purple-100">
                  <Sparkles className="w-8 h-8 text-purple-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Create: Writing scripts</h3>
                      <span className="text-xs px-2 py-1 rounded bg-purple-100 text-purple-700">Scripting</span>
                    </div>
                    <p className="text-sm text-slate-600">Hook variations and storylines generated.</p>
                    <div className="mt-2 h-1.5 bg-purple-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-600 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
                  <Video className="w-8 h-8 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Produce: Managing shoots</h3>
                      <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">Production</span>
                    </div>
                    <p className="text-sm text-slate-600">8 videos in production, 4 in review.</p>
                    <div className="mt-2 h-1.5 bg-blue-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <TrendingUp className="w-8 h-8 text-slate-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Performance tracking...</h3>
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">+245% CTR lift</span>
                    </div>
                    <p className="text-sm text-slate-600">Top performers identified for scaling.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-16 border-t border-slate-200">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-rose-100 text-rose-600 mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Matches perfect creators</h3>
              <p className="text-slate-600">
                AI analyzes creator portfolios, audience fit, and performance history to match
                your brand with the right UGC talent every time.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-pink-100 text-pink-600 mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Scales production</h3>
              <p className="text-slate-600">
                Go from one-off videos to systematic content creation. The agent manages
                multiple creators and campaigns simultaneously.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-purple-100 text-purple-600 mb-4">
                <Play className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Optimizes performance</h3>
              <p className="text-slate-600">
                Track what works, double down on winners. The agent identifies top-performing
                hooks, styles, and creators to maximize ROI.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 border-t border-slate-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How the UGC Video Agent works
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Behind the scenes, UGC Agent combines creator intelligence, script optimization,
              and performance tracking to produce authentic content that converts.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Brief & match</h3>
              <p className="text-slate-600">
                Define your campaign goals and target audience. The agent matches ideal
                creators from its network.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Script & approve</h3>
              <p className="text-slate-600">
                AI generates script variations with proven hooks. You approve or request
                revisions before shooting.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Produce & review</h3>
              <p className="text-slate-600">
                Creators shoot videos based on approved scripts. Agent manages timeline
                and deliverables.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Optimize & scale</h3>
              <p className="text-slate-600">
                Track performance metrics. Agent identifies winners and scales what works
                across more creators.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Complete UGC Workflow
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Six intelligent tools that automate your entire UGC video production pipeline.
            </p>
          </div>

          <div className="space-y-8">
            <div className="sticky top-20 z-[10] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-rose-600">Creator Matcher</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Find perfect creators for your brand by analyzing audience demographics, engagement rates, and content style.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Smart creator discovery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Audience alignment scoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Performance prediction</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium border border-rose-100">
                    Creator Discovery
                  </span>
                  <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-medium border border-pink-100">
                    AI Matching
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Users className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Active Creators</p>
                  <p className="text-2xl font-bold mt-1">327</p>
                </div>
                <div className="text-xs opacity-75">In your network</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[20] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-rose-600">Script Generator</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Create engaging video scripts tailored to each creator's style and your brand message.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Hook-focused openings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Platform-optimized formats</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>CTA optimization</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium border border-rose-100">
                    Script Writing
                  </span>
                  <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-medium border border-pink-100">
                    Viral Hooks
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Sparkles className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Scripts Created</p>
                  <p className="text-2xl font-bold mt-1">1,234</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[30] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-rose-600">Brief Builder</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Generate comprehensive creative briefs with brand guidelines, do's and don'ts, and example videos.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Brand voice guidelines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Visual style references</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Automated approval workflows</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium border border-rose-100">
                    Creative Briefs
                  </span>
                  <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-medium border border-pink-100">
                    Brand Safety
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Target className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Active Campaigns</p>
                  <p className="text-2xl font-bold mt-1">42</p>
                </div>
                <div className="text-xs opacity-75">In production</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[40] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-rose-600">Review Analyzer</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Automated video review with AI checking for brand compliance, quality standards, and performance potential.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Brand guideline compliance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Quality scoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Viral potential prediction</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium border border-rose-100">
                    AI Review
                  </span>
                  <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-medium border border-pink-100">
                    Quality Check
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-blue-500 via-sky-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Video className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Videos Reviewed</p>
                  <p className="text-2xl font-bold mt-1">2,847</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[50] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-rose-600">Performance Tracker</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Monitor video performance across platforms and identify top-performing content patterns.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Cross-platform analytics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Engagement insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>ROI calculation</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium border border-rose-100">
                    Analytics
                  </span>
                  <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-medium border border-pink-100">
                    ROI Tracking
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <TrendingUp className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Avg. Engagement</p>
                  <p className="text-2xl font-bold mt-1">8.4%</p>
                </div>
                <div className="text-xs opacity-75">Across all videos</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[60] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-rose-600">Content Optimizer</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Learn from successful videos and automatically improve future campaigns with data-driven insights.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Success pattern identification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Continuous learning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>Automated recommendations</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium border border-rose-100">
                    Optimization
                  </span>
                  <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-medium border border-pink-100">
                    Self-improving
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <CheckCircle2 className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Success Rate</p>
                  <p className="text-2xl font-bold mt-1">76%</p>
                </div>
                <div className="text-xs opacity-75">Videos meeting KPIs</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
