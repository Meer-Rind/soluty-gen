import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          About SolutyGen
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          SolutyGen is an AI automation company focused on building powerful,
          intelligent agents that help businesses scale faster. We combine
          automation, AI workflows, and agent-based systems to create
          real-world results.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Our mission is to make AI accessible to businesses of all sizes —
          from small teams to enterprise-scale organizations. Whether you need
          SEO automation, email outreach, LinkedIn lead generation, WhatsApp
          bots, or custom AI solutions, we provide end-to-end tools to help you
          grow.
        </p>

        <h2 className="text-3xl font-semibold text-gray-900 mt-10 mb-4">
          Why Choose Us?
        </h2>

        <ul className="list-disc ml-6 text-gray-700 space-y-3 text-lg">
          <li>AI-powered agents that work 24/7</li>
          <li>No-code dashboards and automation tools</li>
          <li>Enterprise-grade reliability</li>
          <li>Customizable workflows for any business</li>
          <li>Dedicated support and onboarding</li>
        </ul>
      </section>

      <Footer />
    </div>
  );
}
