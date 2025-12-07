import { UserCheck, SearchCheck, MessageSquare, Target, Clock, CheckCircle2 } from "lucide-react";

export default function FeaturedAgents() {
  const agents = [
    {
      icon: UserCheck,
      name: "Sales BDR Bot",
      description: "Your 24/7 sales development bot that qualifies leads, sends emails, and books meetings.",
      benefits: [
        "Qualifies 100+ leads daily automatically",
        "Sends personalized emails at optimal times",
        "Books meetings directly to your calendar"
      ],
      tags: ["Works 24/7", "Never forgets follow-ups", "Instant lead response"]
    },
    {
      icon: SearchCheck,
      name: "Customer Support Bot",
      description: "Intelligent support bot that answers questions, resolves tickets, and escalates when needed.",
      benefits: [
        "Resolves 80% of tickets automatically",
        "Responds to customers in under 10 seconds",
        "Available 24/7 in multiple languages"
      ],
      tags: ["Instant responses", "Happy customers", "Reduced support costs"]
    },
    {
      icon: MessageSquare,
      name: "Marketing Campaign Bot",
      description: "Automated marketing bot that creates content, manages campaigns, and optimizes performance.",
      benefits: [
        "Creates email & social content instantly",
        "Optimizes campaigns for best ROI",
        "Segments audiences automatically"
      ],
      tags: ["Content on demand", "Better conversions", "Scale marketing"]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-cyan-50 rounded-full text-cyan-700 text-sm font-semibold mb-6">
            <Target className="w-4 h-4 mr-2" />
            Popular AI Bots
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Choose from our bot marketplace or build your own
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get instant access to proven AI bots or create custom bots for your specific needs. Deploy in minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {agents.map((agent, index) => {
            const Icon = agent.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-300 p-8 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {agent.name}
                </h3>

                <p className="text-gray-600 mb-6">{agent.description}</p>

                <div className="space-y-3 mb-6">
                  {agent.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-200">
                  {agent.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 text-xs font-medium rounded-full border border-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-center text-white">
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8" />
              <div className="text-left">
                <div className="text-2xl font-bold">2 minutes</div>
                <div className="text-blue-100">To deploy a bot</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/30 hidden md:block"></div>
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8" />
              <div className="text-left">
                <div className="text-2xl font-bold">100+ bots</div>
                <div className="text-blue-100">Ready to use</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/30 hidden md:block"></div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8" />
              <div className="text-left">
                <div className="text-2xl font-bold">Zero code</div>
                <div className="text-blue-100">Required to start</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
