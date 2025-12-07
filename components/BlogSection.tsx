import { ArrowRight, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BlogSection() {
  const articles = [
    {
      category: "Case Study",
      title: "How RevOps teams deploy AI agents safely",
      excerpt: "Learn how operations leaders implement governance frameworks and approval workflows for AI agent deployments.",
      author: "Sarah Chen",
      readTime: "8 min read",
      image: "from-blue-400 to-cyan-400"
    },
    {
      category: "Guide",
      title: "From workflows to workforces: AI in operations",
      excerpt: "The evolution from single-task automation to coordinated AI teams that handle complex business processes.",
      author: "Michael Torres",
      readTime: "6 min read",
      image: "from-cyan-400 to-teal-400"
    },
    {
      category: "Best Practices",
      title: "Designing AI agents that your team actually trusts",
      excerpt: "Five principles for building transparent, reliable AI agents that earn stakeholder confidence.",
      author: "Emily Rodriguez",
      readTime: "10 min read",
      image: "from-teal-400 to-emerald-400"
    }
  ];

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Learn how teams ship AI into production
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Insights, guides, and stories from operations leaders building AI workforces
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl hover:border-blue-300 transition-all duration-300"
            >
              <div className={`h-48 bg-gradient-to-br ${article.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-semibold rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="w-full justify-between group-hover:bg-blue-50 group-hover:text-blue-600"
                >
                  Read story
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-gray-300 hover:border-gray-400"
          >
            View All Resources
          </Button>
        </div>
      </div>
    </section>
  );
}
