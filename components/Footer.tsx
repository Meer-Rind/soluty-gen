import { Github, Twitter, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    function: {
      title: "Function",
      links: [
        "Sales",
        "Marketing",
        "Customer Support",
        "Research",
        "Operations"
      ]
    },
    product: {
      title: "Product",
      links: [
        "AI Agents",
        "AI Workforce",
        "AI Tools",
        "Integrations",
        "API"
      ]
    },
    support: {
      title: "Support",
      links: [
        "Documentation",
        "Help Center",
        "API Reference",
        "Community",
        "System Status"
      ]
    },
    learn: {
      title: "Learn",
      links: [
        "Blog",
        "Case Studies",
        "Templates",
        "Webinars",
        "Guides"
      ]
    },
    company: {
      title: "Company",
      links: [
        "About",
        "Careers",
        "Partners",
        "Contact"
      ]
    },
    legal: {
      title: "Legal",
      links: [
        "Privacy Policy",
        "Terms of Service",
        "Security",
        "Compliance"
      ]
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {Object.values(footerLinks).map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                SolutyGen
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="text-center md:text-left mt-8 text-sm text-gray-500">
            © {new Date().getFullYear()} SolutyGen. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
