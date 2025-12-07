import { MessageCircle, Users, Zap, Bot, TrendingUp, CheckCircle2, ShoppingBag, Headphones, Package } from "lucide-react";

export default function WhatsAppPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        {/* Hero Section */}
        <section className="pt-12 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              WhatsApp Bots that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                close deals while you sleep
              </span>
              .
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Turn WhatsApp into your top sales and support channel. AI-powered bots
              qualify leads, answer customer questions, process orders, and deliver
              support — 24/7, in any language.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-lg hover:from-green-700 hover:to-emerald-600 transition-all shadow-lg hover:shadow-xl">
                Get WhatsApp Bot →
              </button>
              <button className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all border border-slate-200">
                See Bot in action
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Instant customer support in 100+ languages</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Qualify leads & hand off to sales</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Process orders & payments in-chat</span>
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
                <span className="text-xs text-slate-500">WhatsApp Bot • Live workflow</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-100">
                  <MessageCircle className="w-8 h-8 text-green-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Greet: Welcome message</h3>
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">Greeting</span>
                    </div>
                    <p className="text-sm text-slate-600">Instant response to new customer inquiry.</p>
                    <div className="mt-2 h-1.5 bg-green-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-600 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                  <Users className="w-8 h-8 text-emerald-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Qualify: Lead scoring</h3>
                      <span className="text-xs px-2 py-1 rounded bg-emerald-100 text-emerald-700">Qualifying</span>
                    </div>
                    <p className="text-sm text-slate-600">Asking smart questions to understand needs.</p>
                    <div className="mt-2 h-1.5 bg-emerald-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: '70%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-teal-50 border border-teal-100">
                  <ShoppingBag className="w-8 h-8 text-teal-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Process: Order handling</h3>
                      <span className="text-xs px-2 py-1 rounded bg-teal-100 text-teal-700">Processing</span>
                    </div>
                    <p className="text-sm text-slate-600">Taking order details and payment information.</p>
                    <div className="mt-2 h-1.5 bg-teal-200 rounded-full overflow-hidden">
                      <div className="h-full bg-teal-600 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <TrendingUp className="w-8 h-8 text-slate-600 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-900">Generating conversation insights...</h3>
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">94.7% satisfaction</span>
                    </div>
                    <p className="text-sm text-slate-600">Customer sentiment, conversion rate, and response time.</p>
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
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-green-100 text-green-600 mb-4">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">24/7 customer support</h3>
              <p className="text-slate-600">
                Instant answers to FAQs, product questions, and order status — in any language.
                Your bot never sleeps, never takes breaks, and scales infinitely.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Smart lead qualification</h3>
              <p className="text-slate-600">
                Automatically qualify leads through conversations, score them by fit,
                and route hot prospects to sales with full context and conversation history.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-100 text-teal-600 mb-4">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">In-chat commerce</h3>
              <p className="text-slate-600">
                Show products, process orders, collect payments, and send tracking
                updates — all without leaving WhatsApp. Commerce made conversational.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 border-t border-slate-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How WhatsApp Bots work
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Connect your WhatsApp Business number and let AI handle everything from
              first contact to closed deal. Human handoff only when you need it.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Connect WhatsApp Business</h3>
              <p className="text-slate-600">
                Link your WhatsApp Business API, import FAQs, product catalog, and set up workflows.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Train your bot</h3>
              <p className="text-slate-600">
                Upload knowledge base, set conversation flows, and customize bot personality for your brand.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Deploy & scale</h3>
              <p className="text-slate-600">
                Bot starts handling conversations instantly — support, sales, orders, and more.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Optimize & grow</h3>
              <p className="text-slate-600">
                Review analytics, refine responses, and watch conversion rates climb as your bot learns.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Complete WhatsApp Solution
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Six intelligent features that revolutionize your WhatsApp business presence.
            </p>
          </div>

          <div className="space-y-8">
            <div className="sticky top-20 z-[10] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-green-600">Chat Assistant</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Natural conversations that understand customer intent and provide accurate responses instantly.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Context-aware conversations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Multi-language support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Instant response time</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                    AI Chat
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100">
                    24/7 Support
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <MessageCircle className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Conversations</p>
                  <p className="text-2xl font-bold mt-1">34,521</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[20] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-green-600">Lead Qualifier</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Automatically qualify leads through intelligent conversations and route hot prospects to your sales team.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Smart qualification questions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Lead scoring automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>CRM integration</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                    Lead Gen
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100">
                    Auto-qualify
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-blue-500 via-sky-500 to-cyan-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Users className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Qualified Leads</p>
                  <p className="text-2xl font-bold mt-1">1,847</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[30] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-green-600">Broadcast Manager</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Send personalized bulk messages with smart scheduling and compliance management.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Personalized bulk messaging</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Smart scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Compliance monitoring</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                    Broadcasts
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100">
                    Personalized
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Zap className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Messages Sent</p>
                  <p className="text-2xl font-bold mt-1">142K</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[40] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-green-600">Order Processor</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Handle product inquiries, process orders, and manage payments directly through WhatsApp.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Product catalog integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Payment processing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Order tracking</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                    E-commerce
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100">
                    Payments
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <Bot className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Orders</p>
                  <p className="text-2xl font-bold mt-1">3,421</p>
                </div>
                <div className="text-xs opacity-75">Processed this month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[50] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-green-600">Support Ticket System</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Automatically create, track, and resolve customer support tickets with intelligent routing.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Automatic ticket creation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Smart agent routing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Resolution tracking</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                    Support
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100">
                    Ticketing
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <CheckCircle2 className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Tickets Resolved</p>
                  <p className="text-2xl font-bold mt-1">8,234</p>
                </div>
                <div className="text-xs opacity-75">This month</div>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
              </div>
            </div>

            <div className="sticky top-20 z-[60] rounded-3xl border border-slate-100 bg-white/90 shadow-xl p-6 lg:p-8 grid gap-6 grid-cols-1 sm:grid-cols-[1.8fr_1.2fr] items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  AI <span className="text-green-600">Analytics Dashboard</span>
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Track conversation metrics, customer satisfaction, and business impact in real-time.
                </p>

                <ul className="space-y-2 mb-5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Conversation analytics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Customer satisfaction tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>ROI measurement</span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">
                    Analytics
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100">
                    Insights
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-500 to-blue-400 text-white p-5 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10">
                  <TrendingUp className="w-10 h-10 mb-3 opacity-90" />
                  <p className="text-sm font-medium opacity-90">Satisfaction Rate</p>
                  <p className="text-2xl font-bold mt-1">94.7%</p>
                </div>
                <div className="text-xs opacity-75">Customer satisfaction</div>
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
