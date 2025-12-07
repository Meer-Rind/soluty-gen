"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Bot, Users, BarChart3 } from "lucide-react";

const STATUS_STEPS = [
  "Planning",
  "Analysis",
  "Execution",
  "Generating reports",
];

export default function HeroSection() {
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % STATUS_STEPS.length);
    }, 2500); // change every 2.5s

    return () => clearInterval(interval);
  }, []);

  const currentStatus = STATUS_STEPS[statusIndex];

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-white -z-10"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-5 -z-10"></div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="absolute top-40 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-semibold mb-6">
              <Bot className="w-4 h-4 mr-2" />
              AI Agents & Bots Platform
            </div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Deploy powerful{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                AI agents & bots
              </span>{" "}
              that work 24/7
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              SolutyGen provides ready-to-deploy AI agents and custom bots for
              sales, support, marketing, and operations. Automate tasks, engage
              customers, and scale your business instantly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all text-lg px-8 py-6"
              >
                Get Your AI Bot Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-300 hover:border-gray-400 text-lg px-8 py-6"
              >
                <Play className="mr-2 h-5 w-5" />
                See Bots in Action
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-gray-600">
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 border-2 border-white"></div>
                </div>
                <span className="ml-3">5,000+ bots deployed</span>
              </div>
              <div className="flex items-center">
                <span className="text-yellow-500 mr-1">★★★★★</span>
                <span>4.9/5 rating</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE – DASHBOARD */}
          <div className="relative">
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
              {/* top bar */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-sm text-gray-500 font-mono">
                  Your AI Bots Dashboard
                </div>
                <div className="hidden sm:flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>{currentStatus}…</span>
                </div>
              </div>

              {/* AGENT CARDS */}
              <div className="space-y-3">
                {/* AI BDR Agent */}
                <div
                  className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-200 hover:shadow-md transition-shadow"
                  style={{
                    animation: "cardGlow 7s ease-in-out infinite",
                    animationDelay: "0s",
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          AI BDR Agent
                        </div>
                        <div className="text-xs text-gray-500">
                          Active • 47 leads qualified
                        </div>
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full"
                      style={{
                        animation: "statusPulse 3s ease-in-out infinite",
                      }}
                    >
                      {currentStatus}
                    </div>
                  </div>

                  {/* running bar */}
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/70">
                    <div
                      className="h-full w-1/2 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400"
                      style={{ animation: "taskSweep 2.4s linear infinite" }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 bg-white text-xs rounded-md border border-blue-200">
                      Lead Qualification
                    </span>
                    <span className="px-2 py-1 bg-white text-xs rounded-md border border-blue-200">
                      Email Outreach
                    </span>
                  </div>
                </div>

                {/* Support Agent */}
                <div
                  className="bg-gradient-to-r from-cyan-50 to-teal-50 p-4 rounded-xl border border-cyan-200 hover:shadow-md transition-shadow"
                  style={{
                    animation: "cardGlow 7s ease-in-out infinite",
                    animationDelay: "0.5s",
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Support Agent
                        </div>
                        <div className="text-xs text-gray-500">
                          Active • 124 tickets resolved
                        </div>
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full"
                      style={{
                        animation: "statusPulse 3s ease-in-out infinite",
                        animationDelay: "0.2s",
                      }}
                    >
                      {currentStatus}
                    </div>
                  </div>

                  {/* running bar */}
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/70">
                    <div
                      className="h-full w-1/2 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400"
                      style={{ animation: "taskSweep 2.6s linear infinite" }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 bg-white text-xs rounded-md border border-cyan-200">
                      Ticket Triage
                    </span>
                    <span className="px-2 py-1 bg-white text-xs rounded-md border border-cyan-200">
                      Auto-resolve
                    </span>
                  </div>
                </div>

                {/* Research Agent */}
                <div
                  className="bg-gradient-to-r from-teal-50 to-emerald-50 p-4 rounded-xl border border-teal-200 hover:shadow-md transition-shadow"
                  style={{
                    animation: "cardGlow 7s ease-in-out infinite",
                    animationDelay: "1s",
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Research Agent
                        </div>
                        <div className="text-xs text-gray-500">
                          Active • 89 accounts enriched
                        </div>
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full"
                      style={{
                        animation: "statusPulse 3s ease-in-out infinite",
                        animationDelay: "0.4s",
                      }}
                    >
                      {currentStatus}
                    </div>
                  </div>

                  {/* running bar */}
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/70">
                    <div
                      className="h-full w-1/2 bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-400"
                      style={{ animation: "taskSweep 2.8s linear infinite" }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 bg-white text-xs rounded-md border border-teal-200">
                      Market Research
                    </span>
                    <span className="px-2 py-1 bg-white text-xs rounded-md border border-teal-200">
                      Data Enrichment
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    Total Tasks Completed Today
                  </span>
                  <span className="font-bold text-gray-900">1,247</span>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
