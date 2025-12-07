import { Layers, Shield, Award, Plug } from "lucide-react";

export default function WhySolutyGen() {
  const features = [
    {
      icon: Layers,
      title: "100+ ready-to-use bots",
      points: [
        "Pre-built bots for sales, support, marketing & ops",
        "Deploy in 2 minutes without technical setup",
        "Custom bot builder for unique needs"
      ]
    },
    {
      icon: Shield,
      title: "Enterprise-grade reliability",
      points: [
        "99.9% uptime with automatic failover",
        "SOC 2 compliant and GDPR ready",
        "Full audit logs and access controls"
      ]
    },
    {
      icon: Award,
      title: "Human-quality bot responses",
      points: [
        "Powered by GPT-4, Claude & Gemini",
        "Learns from every customer interaction",
        "Context-aware with memory capabilities"
      ]
    },
    {
      icon: Plug,
      title: "Integrates with everything",
      points: [
        "Connects to CRM, email, Slack, & 100+ apps",
        "RESTful API for custom integrations",
        "Webhooks for real-time data sync"
      ]
    }
  ];

  return (
    <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-cyan-900/20"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Why businesses choose SolutyGen AI bots
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Deploy intelligent bots that work 24/7, scale instantly, and deliver measurable ROI from day one
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <ul className="space-y-3">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-2 flex-shrink-0"></div>
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
            <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              10x
            </div>
            <div className="text-gray-300">Faster than human workers</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
            <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              80%
            </div>
            <div className="text-gray-300">Cost savings on average</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
            <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              24/7
            </div>
            <div className="text-gray-300">Bots never sleep</div>
          </div>
        </div>
      </div>
    </section>
  );
}
