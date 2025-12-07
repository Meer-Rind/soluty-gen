import { Zap, Sliders, Rocket, RefreshCw } from "lucide-react";

export default function PlatformSteps() {
  const steps = [
    {
      icon: Zap,
      step: "Step 1",
      title: "Build quickly",
      description: "Start with pre-built templates or use our visual builder to create custom agents. No coding required. Connect your data sources and define agent objectives in minutes.",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Sliders,
      step: "Step 2",
      title: "Customize deeply",
      description: "Fine-tune agent behavior, set approval workflows, and define guardrails. Configure prompts, tools, and integrations to match your exact business processes.",
      gradient: "from-cyan-500 to-cyan-600"
    },
    {
      icon: Rocket,
      step: "Step 3",
      title: "Deploy confidently",
      description: "Test in sandbox environments, then deploy to production with confidence. Monitor performance in real-time and maintain full control over agent actions.",
      gradient: "from-teal-500 to-teal-600"
    },
    {
      icon: RefreshCw,
      step: "Step 4",
      title: "Iterate together",
      description: "Collaborate with your team to improve agents over time. Version control, A/B testing, and analytics help you optimize performance continuously.",
      gradient: "from-emerald-500 to-emerald-600"
    }
  ];

  return (
    <section id="product" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Build, customize, deploy and improve in one platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From idea to production in minutes. A complete workflow for AI workforce management.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className={`flex flex-col lg:flex-row gap-8 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                <div className="flex-1">
                  <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                          {step.step}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 h-64 flex items-center justify-center border border-gray-300">
                    <div className="absolute inset-0 bg-gradient-to-br opacity-10 rounded-2xl" style={{
                      backgroundImage: `linear-gradient(135deg, transparent 25%, rgba(255,255,255,.5) 25%, rgba(255,255,255,.5) 50%, transparent 50%, transparent 75%, rgba(255,255,255,.5) 75%, rgba(255,255,255,.5))`,
                      backgroundSize: '20px 20px'
                    }}></div>
                    <div className="relative text-center">
                      <div className={`w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${step.gradient} opacity-20 blur-xl`}></div>
                      <div className="text-gray-400 font-semibold mt-4">Visual Placeholder</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
