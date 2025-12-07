"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Megaphone,
  Headphones,
  Settings,
  Search,
  Bot,
} from "lucide-react";

export default function UseCases() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const teams = [
    {
      icon: TrendingUp,
      name: "Sales",
      description:
        "Deploy sales bots that work 24/7 to qualify leads, book meetings, and drive revenue.",
      outcomes: [
        "Lead qualification bot scores & qualifies leads instantly",
        "Outreach bot sends personalized emails at scale",
        "Meeting scheduler bot books demos automatically",
        "CRM bot updates records and logs all activities",
      ],
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 via-blue-50 to-cyan-50",
    },
    {
      icon: Megaphone,
      name: "Marketing",
      description:
        "Marketing bots that create content, manage campaigns, and engage your audience.",
      outcomes: [
        "Content bot generates blogs, emails & social posts",
        "Campaign bot optimizes ad spend & performance",
        "Segmentation bot personalizes customer journeys",
        "Social listening bot monitors brand mentions 24/7",
      ],
      gradient: "from-cyan-500 to-cyan-600",
      bgGradient: "from-cyan-50 via-cyan-50 to-teal-50",
    },
    {
      icon: Headphones,
      name: "Customer Support",
      description:
        "Support bots that handle tickets, answer questions, and delight customers instantly.",
      outcomes: [
        "Help desk bot resolves 80% of tickets automatically",
        "Chat bot provides instant answers on your website",
        "Triage bot routes complex issues to the right agent",
        "Feedback bot monitors satisfaction & escalates issues",
      ],
      gradient: "from-teal-500 to-teal-600",
      bgGradient: "from-teal-50 via-teal-50 to-emerald-50",
    },
    {
      icon: Settings,
      name: "Operations",
      description:
        "Operations bots that automate workflows, process data, and keep systems running.",
      outcomes: [
        "Invoice bot processes bills & manages payments",
        "Reporting bot generates dashboards automatically",
        "Workflow bot orchestrates multi-step processes",
        "Monitoring bot alerts teams on system issues",
      ],
      gradient: "from-emerald-500 to-emerald-600",
      bgGradient: "from-emerald-50 via-emerald-50 to-green-50",
    },
    {
      icon: Search,
      name: "Research",
      description:
        "Research bots that gather data, analyze markets, and deliver actionable insights.",
      outcomes: [
        "Competitor bot tracks rivals' moves & updates",
        "News bot aggregates industry trends & insights",
        "Data enrichment bot fills gaps in your CRM",
        "Research bot validates hypotheses with data",
      ],
      gradient: "from-violet-500 to-violet-600",
      bgGradient: "from-violet-50 via-violet-50 to-purple-50",
    },
  ];

  // -----------------------
  // SCROLL & STICK OVERLAP
  // -----------------------
  useEffect(() => {
    const step = 450; // scroll height between cards
    const stickyTop = 120; // where cards stick on the screen

    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const sectionTop = section.offsetTop;
      const scrollPosition = window.scrollY;

      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const cardStart = sectionTop + index * step;
        const cardEnd = cardStart + step;
        const rawProgress = (scrollPosition - cardStart) / step;
        const progress = Math.min(Math.max(rawProgress, 0), 1);

        if (scrollPosition < cardStart) {
          card.style.position = "relative";
          card.style.top = "0px";
          card.style.transform = "translateY(50px) scale(0.95)";
          card.style.opacity = "0";
        } else if (scrollPosition >= cardStart && scrollPosition < cardEnd) {
          const translateY = 50 - progress * 50;
          const scale = 0.95 + progress * 0.05;

          card.style.position = "sticky";
          card.style.top = `${stickyTop}px`;
          card.style.transform = `translateY(${translateY}px) scale(${scale})`;
          card.style.opacity = progress.toString();
        } else {
          card.style.position = "relative";
          card.style.top = "0px";
          card.style.transform = "translateY(0px) scale(1)";
          card.style.opacity = "1";
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="py-24 bg-white relative overflow-hidden"
    >
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ minHeight: "350vh" }}
      >
        {/* HEADING */}
        <div className="text-center mb-16 sticky top-20 z-[100] bg-white/95 backdrop-blur-sm py-8 rounded-2xl">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            AI bots for every department
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Deploy specialized bots tailored for sales, marketing, support,
            operations, and research teams.
          </p>
        </div>

        <div
          className="relative"
          style={{ paddingTop: "50px", paddingBottom: "40vh" }}
        >
          {teams.map((team, index) => {
            const Icon = team.icon;

            return (
              <div
                key={team.name}
                ref={(el) => el && (cardsRef.current[index] = el)}
                className="transition-all duration-300 ease-out"
                style={{
                  opacity: 0,
                  transform: "translateY(50px) scale(0.95)",
                  zIndex: index + 1,
                }}
              >
                {/* STACKED CARD WRAPPER */}
                <div className="relative">
                  {/* BACK TRANSPARENT CARD */}
                  <div
                    className="
                      pointer-events-none
                      absolute inset-0
                      -translate-y-6
                      scale-[0.98]
                      rounded-3xl
                      bg-transparent
                    "
                  />

                  {/* FRONT CARD */}
                  <div
                    className={`
                      relative
                      bg-gradient-to-br ${team.bgGradient}
                      rounded-3xl
                      p-8 lg:p-12
                      border border-gray-200
                      shadow-2xl
                    `}
                  >
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                      {/* LEFT SIDE */}
                      <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 mb-6 shadow-md">
                          <Icon className="w-4 h-4" />
                          {team.name} Team
                        </div>

                        <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                          {team.description}
                        </h3>

                        <ul className="space-y-4 mb-6">
                          {team.outcomes.map((outcome, idx) => (
                            <li key={idx} className="flex items-start">
                              <div
                                className={`
                                  w-6 h-6 rounded-full bg-gradient-to-br ${team.gradient}
                                  flex items-center justify-center flex-shrink-0 mt-0.5
                                `}
                              >
                                <svg
                                  className="w-4 h-4 text-white"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              </div>
                              <span className="ml-3 text-gray-700 text-lg">
                                {outcome}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {/* EXTRA CTA ONLY FOR MARKETING -> SEO AGENT */}
                        {team.name === "Marketing" && (
                          <Link href="/seo-agent">
                            <span className="inline-flex items-center text-sm font-semibold text-cyan-700 bg-white/80 border border-cyan-100 rounded-full px-4 py-2 shadow-sm hover:bg-white hover:shadow-md cursor-pointer transition">
                              Explore SEO Agent for Marketing
                              <span className="ml-1.5 text-xs">→</span>
                            </span>
                          </Link>
                        )}
                      </div>

                      {/* RIGHT SIDE: Active Agents */}
                      <div className="relative">
                        <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
                          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                            <div className="text-sm font-semibold text-gray-900">
                              Active Agents
                            </div>
                            <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                              3 Running
                            </div>
                          </div>

                          <div className="space-y-3">
                            {[1, 2, 3].map((item) => (
                              <div
                                key={item}
                                className={`flex items-center justify-between p-4 bg-gradient-to-r ${team.bgGradient} rounded-lg border border-gray-200`}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`
                                      w-10 h-10 rounded-full bg-gradient-to-br ${team.gradient}
                                      flex items-center justify-center shadow-lg
                                    `}
                                  >
                                    <Bot className="w-5 h-5 text-white" />
                                  </div>
                                  <div>
                                    <div className="font-semibold text-gray-900">
                                      Agent {item}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      Processing tasks
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                  <span className="text-sm text-gray-600 font-medium">
                                    Active
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="text-2xl font-bold text-gray-900">
                                847
                              </div>
                              <div className="text-sm text-gray-600">
                                Tasks Today
                              </div>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="text-2xl font-bold text-gray-900">
                                98%
                              </div>
                              <div className="text-sm text-gray-600">
                                Success Rate
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* END RIGHT SIDE */}
                    </div>
                  </div>
                  {/* END FRONT CARD */}
                </div>
                {/* END STACK WRAPPER */}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
