"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import AgentsPanel from "@/components/AgentsPanel";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [agentsOpen, setAgentsOpen] = useState(false);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);

  // Handle scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Optional: Close dropdown when scrolling
      if (window.scrollY > 200) setAgentsOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth hover behaviour for dropdown
  const openAgents = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setAgentsOpen(true);
  };

  const closeAgents = () => {
    hoverTimeout.current = setTimeout(() => setAgentsOpen(false), 150);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a
              href="/"
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"
            >
              SolutyGen
            </a>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center space-x-8">

            <a
              href="/product"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Product
            </a>

            <a
              href="/function"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Function
            </a>

            {/* Agents Dropdown */}
            <div
              className="relative"
              onMouseEnter={openAgents}
              onMouseLeave={closeAgents}
            >
              <button
                type="button"
                className="text-gray-700 hover:text-gray-900 transition-colors flex items-center group"
              >
                Agents
                <ChevronDown className="ml-1 h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              {agentsOpen && (
                <div className="absolute left-1/2 top-full z-40 mt-4 -translate-x-1/2 pointer-events-auto">
                  <AgentsPanel />
                </div>
              )}
            </div>

            <a
              href="/resources"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Resources
            </a>

            {/* NEW ITEMS */}
            <a
              href="/about"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              About
            </a>

            <a
              href="/contact-us"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Contact Us
            </a>

          </div>

          {/* Desktop CTA buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button variant="outline" className="border-gray-300">
              See Bots Demo
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all">
              Get Your Bot Free
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-6 space-y-4">

            <a href="/product" className="block py-2 text-gray-700">Product</a>
            <a href="/function" className="block py-2 text-gray-700">Function</a>
            <a href="/agents" className="block py-2 text-gray-700">Agents</a>
            <a href="/resources" className="block py-2 text-gray-700">Resources</a>
            <a href="/about" className="block py-2 text-gray-700">About</a>
            <a href="/contact-us" className="block py-2 text-gray-700">Contact Us</a>

            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full">
                See Bots Demo
              </Button>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                Get Your Bot Free
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
