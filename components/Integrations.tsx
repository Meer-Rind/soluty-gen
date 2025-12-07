import { Brain, Database, Mail, MessageSquare, LineChart, Globe } from "lucide-react";

export default function Integrations() {
  const llmProviders = [
    { name: "OpenAI", icon: Brain },
    { name: "Google AI", icon: Brain },
    { name: "Meta AI", icon: Brain },
    { name: "Anthropic", icon: Brain }
  ];

  const tools = [
    { name: "CRM", icon: Database },
    { name: "Email", icon: Mail },
    { name: "Slack", icon: MessageSquare },
    { name: "Analytics", icon: LineChart },
    { name: "Web APIs", icon: Globe }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Works with your favorite LLMs and tools
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Bring your own models or use our hosted options. Connect to any tool via API or choose from 100+ pre-built integrations.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
            Supported LLM Providers
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {llmProviders.map((provider, index) => {
              const Icon = provider.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
                >
                  <Icon className="w-6 h-6 text-blue-600" />
                  <span className="font-semibold text-gray-900">{provider.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
            Popular Integrations
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl border border-gray-200 hover:border-cyan-300 hover:shadow-lg transition-all"
                >
                  <Icon className="w-6 h-6 text-cyan-600" />
                  <span className="font-semibold text-gray-900">{tool.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full border border-blue-200">
            <Globe className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">
              <span className="font-semibold">REST API</span> available for custom integrations
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
