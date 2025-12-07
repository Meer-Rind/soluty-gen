import { Send, Users, Bot, Zap, BarChart, CheckCircle2, MessageSquare, Shield, Sparkles } from "lucide-react";

export default function TelegramBotsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        {/* Hero Section */}
        <section className="pt-12 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Telegram Bots that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
                automate your community
              </span>{" "}
              24/7.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Build intelligent Telegram bots that engage members, moderate content, and automate
              community management. From conversations to analytics, your bot handles it all
              while you focus on growth.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="px-6 py-3 bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-semibold rounded-lg hover:from-sky-700 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl">
                Get Telegram Bot →
              </button>
              <button className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all border border-slate-200">
                See Bots in action
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-sky-500" />
                <span>AI-powered conversations & moderation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-sky-500" />
                <span>Auto-engage members with smart prompts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-sky-500" />
                <span>Works with groups, channels & DMs</span>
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
                <span className="text-xs text-slate-500">Telegram Bot • Live workflow</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-sky-50 border border-sky-100">
                  <MessageSquare className="w-8 h-8 text-sky-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Receive: User messages</h3>
                      <span className="text-xs px-2 py-1 rounded bg-sky-100 text-sky-700">Listening</span>
                    </div>
                    <p className="text-sm text-slate-600">Monitoring 47 groups for mentions and commands.</p>
                    <div className="mt-2 h-1.5 bg-sky-200 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-600 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-cyan-50 border border-cyan-100">
                  <Bot className="w-8 h-8 text-cyan-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Process: AI analysis</h3>
                      <span className="text-xs px-2 py-1 rounded bg-cyan-100 text-cyan-700">Processing</span>
                    </div>
                    <p className="text-sm text-slate-600">Understanding context and intent of messages.</p>
                    <div className="mt-2 h-1.5 bg-cyan-200 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-600 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-teal-50 border border-teal-100">
                  <Sparkles className="w-8 h-8 text-teal-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Respond: Smart replies</h3>
                      <span className="text-xs px-2 py-1 rounded bg-teal-100 text-teal-700">Responding</span>
                    </div>
                    <p className="text-sm text-slate-600">Crafting personalized responses for each user.</p>
                    <div className="mt-2 h-1.5 bg-teal-200 rounded-full overflow-hidden">
                      <div className="h-full bg-teal-600 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <BarChart className="w-8 h-8 text-slate-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Analyzing engagement metrics...</h3>
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">+68% engagement</span>
                    </div>
                    <p className="text-sm text-slate-600">Activity rate, member growth, and response times.</p>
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
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-sky-100 text-sky-600 mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Intelligent conversations</h3>
              <p className="text-slate-600">
                Natural language AI understands context, answers questions, and engages
                users with human-like conversations across groups and DMs.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Auto-moderation</h3>
              <p className="text-slate-600">
                Keep communities safe with spam detection, content filtering, and automated
                warnings. Your bot enforces rules 24/7 without burnout.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-100 text-teal-600 mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Community growth</h3>
              <p className="text-slate-600">
                Welcome new members, boost engagement with daily prompts, and track
                analytics to understand what drives your community forward.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 border-t border-slate-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How Telegram Bots work
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Deploy AI-powered Telegram bots in minutes. They learn your community style,
              handle conversations, and scale engagement without human limits.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Connect your bot</h3>
              <p className="text-slate-600">
                Link your Telegram bot token, select groups to monitor, and set your moderation rules.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Train personality</h3>
              <p className="text-slate-600">
                Customize bot behavior, tone of voice, and conversation style to match your brand.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Deploy & automate</h3>
              <p className="text-slate-600">
                Your bot starts engaging members, moderating content, and handling support instantly.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Monitor & optimize</h3>
              <p className="text-slate-600">
                Track analytics, refine responses, and scale to multiple groups as your community grows.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Complete Bot Automation
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Six powerful modules for creating engaging Telegram experiences.
            </p>
          </div>

          <div className="space-y-8">
            <div className="sticky top-20 z-[10] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-sky-600">Conversation Engine</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Natural language processing that understands context and provides intelligent responses to user queries.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Context-aware conversations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Multi-language support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Personality customization</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-medium border border-sky-100">
                    AI Chat
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    NLP Powered
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Bot className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Messages</p>
                  <p className="text-2xl font-bold mt-1">124K</p>
                </div>
                <div className="text-xs opacity-75">Processed this month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[20] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-sky-600">Auto-Moderator</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Keep your Telegram groups safe with automated spam detection, content filtering, and member management.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Spam detection and removal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Content policy enforcement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Automated warnings and bans</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-medium border border-sky-100">
                    Moderation
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Safety First
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <CheckCircle2 className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Threats Blocked</p>
                  <p className="text-2xl font-bold mt-1">3,847</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[30] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-sky-600">Engagement Booster</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Increase group activity with automated welcome messages, daily prompts, and interactive games.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Welcome message automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Daily engagement prompts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Interactive polls and quizzes</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-medium border border-sky-100">
                    Engagement
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Community
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Zap className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Engagement Rate</p>
                  <p className="text-2xl font-bold mt-1">68%</p>
                </div>
                <div className="text-xs opacity-75">Active participation</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[40] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-sky-600">Command Builder</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Create custom commands and workflows with no-code interface for powerful bot interactions.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>No-code command creation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Workflow automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>API integrations</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-medium border border-sky-100">
                    Custom Commands
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    No-code
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Zap className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Commands</p>
                  <p className="text-2xl font-bold mt-1">147</p>
                </div>
                <div className="text-xs opacity-75">Active custom commands</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[50] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-sky-600">Member Manager</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Intelligent member onboarding, role assignment, and activity tracking for growing communities.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Automated onboarding flows</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Role-based permissions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Activity analytics</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-medium border border-sky-100">
                    Member Management
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Auto-onboard
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-blue-500 via-sky-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Users className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Members</p>
                  <p className="text-2xl font-bold mt-1">24,847</p>
                </div>
                <div className="text-xs opacity-75">Across all groups</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[60] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-sky-600">Analytics Dashboard</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Track bot performance, user engagement, and community growth with comprehensive analytics.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Real-time metrics tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>User behavior insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                    <span>Growth predictions</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-medium border border-sky-100">
                    Analytics
                  </span>
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Insights
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <BarChart className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Growth Rate</p>
                  <p className="text-2xl font-bold mt-1">+143%</p>
                </div>
                <div className="text-xs opacity-75">Month over month</div>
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
