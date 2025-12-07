import { Bot, Wrench, LayoutDashboard, Store } from "lucide-react";

export default function ProductOverview() {
  const features = [
    {
      icon: Bot,
      title: "Ready-to-Deploy Bots",
      description: "Get instant access to pre-built AI bots for every business need",
      points: [
        "Sales bots that qualify leads & book meetings",
        "Support bots that resolve tickets 24/7",
        "Marketing bots that nurture campaigns"
      ]
    },
    {
      icon: Wrench,
      title: "Custom Bot Builder",
      description: "Create tailored AI bots for your unique business workflows",
      points: [
        "Visual bot designer - no coding needed",
        "Train bots on your data & processes",
        "Deploy in minutes, not months"
      ]
    },
    {
      icon: LayoutDashboard,
      title: "Bot Management Hub",
      description: "Control all your AI bots from one unified dashboard",
      points: [
        "Real-time monitoring & analytics",
        "Easy bot updates & improvements",
        "Scale from 1 to 1000+ bots instantly"
      ]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-semibold mb-6">
            <Store className="w-4 h-4 mr-2" />
            AI Bots & Agents Marketplace
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Get AI bots working for you in minutes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our bot library or build custom AI agents tailored to your business. Deploy instantly and watch them work 24/7.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-300 hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <ul className="space-y-3">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
