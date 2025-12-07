import { Brain, Zap, Network, Sparkles, Target, CheckCircle2, GitBranch, Cpu } from "lucide-react";

export default function AgenticAIPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        {/* Hero Section */}
        <section className="pt-12 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Agentic AI that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-500">
                thinks and acts
              </span>{" "}
              autonomously.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Deploy AI agents that don't just respond — they plan, execute, and adapt.
              From breaking down complex goals to orchestrating tools and self-correcting
              errors, these agents work like autonomous team members.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl">
                Get Agentic AI →
              </button>
              <button className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all border border-slate-200">
                See Agents in action
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                <span>Autonomous goal planning & execution</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                <span>Dynamic tool selection & orchestration</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                <span>Self-correction & adaptive learning</span>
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
                <span className="text-xs text-slate-500">Agentic AI • Live workflow</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-cyan-50 border border-cyan-100">
                  <Target className="w-8 h-8 text-cyan-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Plan: Goal decomposition</h3>
                      <span className="text-xs px-2 py-1 rounded bg-cyan-100 text-cyan-700">Planning</span>
                    </div>
                    <p className="text-sm text-slate-600">Breaking complex task into 7 actionable subtasks.</p>
                    <div className="mt-2 h-1.5 bg-cyan-200 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-600 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
                  <GitBranch className="w-8 h-8 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Orchestrate: Tool selection</h3>
                      <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">Executing</span>
                    </div>
                    <p className="text-sm text-slate-600">Selecting optimal tools and APIs for each subtask.</p>
                    <div className="mt-2 h-1.5 bg-blue-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-sky-50 border border-sky-100">
                  <Sparkles className="w-8 h-8 text-sky-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Adapt: Self-correction</h3>
                      <span className="text-xs px-2 py-1 rounded bg-sky-100 text-sky-700">Adapting</span>
                    </div>
                    <p className="text-sm text-slate-600">Error detected in step 3, replanning alternative approach.</p>
                    <div className="mt-2 h-1.5 bg-sky-200 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-600 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <Brain className="w-8 h-8 text-slate-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Analyzing agent performance...</h3>
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">94.3% success</span>
                    </div>
                    <p className="text-sm text-slate-600">Task completion rate, efficiency, and learning curve.</p>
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
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Autonomous planning</h3>
              <p className="text-slate-600">
                Agents understand high-level goals, decompose them into steps, and create
                execution plans — no micromanagement required from you.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600 mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Tool orchestration</h3>
              <p className="text-slate-600">
                Smart agents select and chain the right tools for each task. From APIs
                to databases to search engines — they know what to use when.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-sky-100 text-sky-600 mb-4">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Self-correction</h3>
              <p className="text-slate-600">
                When errors occur, agents detect them, learn from mistakes, and adjust
                strategies in real-time — just like a human teammate would.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 border-t border-slate-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How Agentic AI works
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Give agents high-level objectives, grant tool access, and watch them
              plan, execute, and adapt autonomously — like having an AI team member.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Define goals</h3>
              <p className="text-slate-600">
                Tell agents what outcomes you want, not how to achieve them. Think outcomes, not steps.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Grant tool access</h3>
              <p className="text-slate-600">
                Connect APIs, databases, and services your agents can use to accomplish tasks.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Deploy & monitor</h3>
              <p className="text-slate-600">
                Agents plan, execute, and self-correct autonomously. You just monitor progress.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Scale intelligence</h3>
              <p className="text-slate-600">
                As agents learn and improve, deploy more to handle increasingly complex workflows.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Autonomous Intelligence
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Six powerful capabilities that enable truly autonomous AI agents.
            </p>
          </div>

          <div className="space-y-8">
            <div className="sticky top-20 z-[10] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-cyan-600">Goal Planning</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Agents that understand objectives, break them down into actionable steps, and create execution plans.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Autonomous goal decomposition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Strategic planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Adaptive replanning</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Planning
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                    Autonomous
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-500 to-sky-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Target className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Goals Completed</p>
                  <p className="text-2xl font-bold mt-1">3,247</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[20] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-cyan-600">Tool Orchestration</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Intelligent selection and chaining of tools and APIs to accomplish complex multi-step tasks.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Dynamic tool selection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>API integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Workflow automation</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Tool Use
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                    Orchestration
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Zap className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Tool Calls</p>
                  <p className="text-2xl font-bold mt-1">124K</p>
                </div>
                <div className="text-xs opacity-75">Executed this month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[30] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-cyan-600">Self-Correction</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Agents that detect errors, learn from mistakes, and adjust strategies in real-time.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Error detection and recovery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Continuous learning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Strategy adaptation</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Self-healing
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                    Adaptive
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Brain className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Success Rate</p>
                  <p className="text-2xl font-bold mt-1">94.3%</p>
                </div>
                <div className="text-xs opacity-75">Task completion</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[40] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-cyan-600">Memory System</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Long-term and short-term memory that enables context retention and knowledge accumulation.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Conversation history tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Knowledge graph building</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Experience retention</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Memory
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                    Contextual
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Network className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Memory Items</p>
                  <p className="text-2xl font-bold mt-1">847K</p>
                </div>
                <div className="text-xs opacity-75">Stored contexts</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[50] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-cyan-600">Multi-Agent Collaboration</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Coordinate multiple specialized agents to tackle complex problems requiring diverse expertise.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Agent communication protocols</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Task delegation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Consensus building</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Collaboration
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                    Multi-agent
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Network className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Active Agents</p>
                  <p className="text-2xl font-bold mt-1">47</p>
                </div>
                <div className="text-xs opacity-75">Working together</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[60] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-cyan-600">Reasoning Engine</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Advanced reasoning capabilities including causal inference, logical deduction, and creative problem-solving.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Chain-of-thought reasoning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Causal understanding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span>Creative problem solving</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium border border-cyan-100">
                    Reasoning
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                    Advanced AI
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Sparkles className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Reasoning Steps</p>
                  <p className="text-2xl font-bold mt-1">234K</p>
                </div>
                <div className="text-xs opacity-75">Processed this month</div>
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
