import { FileText, Database, Mail, PenTool, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TemplateLibrary() {
  const templates = [
    {
      icon: Mail,
      name: "Email Marketing Bot",
      description: "Automates email campaigns based on customer behavior and journey stage"
    },
    {
      icon: Database,
      name: "Data Enrichment Bot",
      description: "Automatically enriches CRM contacts with fresh company and contact data"
    },
    {
      icon: FileText,
      name: "Email Assistant Bot",
      description: "Triages inbox, categorizes emails, and drafts intelligent responses"
    },
    {
      icon: PenTool,
      name: "Content Writer Bot",
      description: "Researches topics and generates SEO-optimized blog posts and articles"
    },
    {
      icon: TrendingUp,
      name: "Pipeline Management Bot",
      description: "Tracks deals, updates CRM automatically, and alerts on at-risk opportunities"
    },
    {
      icon: Users,
      name: "Onboarding Assistant Bot",
      description: "Guides new customers through setup with personalized step-by-step help"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            100+ ready-to-deploy AI bot templates
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Browse our bot library and deploy proven AI solutions in minutes. Each bot is ready to work immediately.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => {
            const Icon = template.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    Preview
                  </Button>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {template.name}
                </h3>
                <p className="text-gray-600 text-sm">{template.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-gray-300 hover:border-gray-400"
          >
            Browse All Bots
          </Button>
        </div>
      </div>
    </section>
  );
}
