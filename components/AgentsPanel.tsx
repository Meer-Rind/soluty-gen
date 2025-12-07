"use client";

import Link from "next/link";
import {
  Bot,
  Bitcoin,
  Mail,
  Linkedin,
  Facebook,
  Database,
  Search,
  MessageCircle,
  Camera,
  Phone,
  Youtube,
  Layers,
  DollarSign,
} from "lucide-react";

const useCases = [
  {
    icon: Bot,
    title: "Agentic AI Agents",
    description: "Fully autonomous AI agents that perform complex tasks.",
    href: "/agents/agentic",
  },
  {
    icon: Bitcoin,
    title: "Crypto Bot",
    description: "Automated crypto insights, alerts, research & monitoring.",
    href: "/agents/crypto",
  },
  {
    icon: Mail,
    title: "Email Marketing Bot",
    description: "Automated campaigns, flows & email content creation.",
    href: "/agents/email",
  },
  {
    icon: Linkedin,
    title: "LinkedIn Leads Bot",
    description: "Automate LinkedIn outreach, scraping & lead generation.",
    href: "/agents/linkedinleadbot",
  },
  {
    icon: Facebook,
    title: "Meta Lead Bot",
    description: "Extract, qualify & automate Meta platform leads.",
    href: "/agents/meta",
  },
  {
    icon: Layers,
    title: "RAG System",
    description: "Retrieve-augmented generation for documents & workflows.",
    href: "/agents/rag",
  },
  {
    icon: DollarSign,
    title: "Sales Bot",
    description: "AI-powered sales follow-ups, closing & pipeline automation.",
    href: "/agents/sales",
  },
  {
    icon: Search,
    title: "SEO Agent",
    description: "Auto-generate SEO pages, blogs & ranking improvements.",
    href: "/agents/seo",
  },
  {
    icon: MessageCircle,
    title: "Telegram Bot",
    description: "Automate Telegram group replies, funnels & workflows.",
    href: "/agents/telegram",
  },
  {
    icon: Camera,
    title: "UGC Creator Bot",
    description: "Auto-generate UGC scripts, outlines & video concepts.",
    href: "/agents/ugc",
  },
  {
    icon: Phone,
    title: "WhatsApp Bot",
    description: "Automate WhatsApp chats, replies, funnels & follow-ups.",
    href: "/agents/whatsapp",
  },
  {
    icon: Youtube,
    title: "YouTube Bot",
    description: "Create scripts, titles & automate your YouTube workflow.",
    href: "/agents/youtube",
  },
];

export default function AgentsPanel() {
  return (
    <div
      className="
        relative
        w-[960px] max-w-[90vw]
        rounded-[32px]
        bg-white
        shadow-[0_24px_80px_rgba(15,23,42,0.18)]
        border border-slate-200
        p-6 lg:p-8
        overflow-hidden
      "
    >
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        
        {/* LEFT: USE CASES */}
        <div>
          <div className="mb-4 text-xs font-semibold tracking-[0.18em] text-slate-500">
            USE CASES
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map(({ icon: Icon, title, description, href }) => (
              <Link
                href={href}
                key={title}
                className="
                  flex flex-col items-start
                  rounded-2xl
                  border border-slate-200
                  bg-slate-50
                  px-4 py-3
                  text-left
                  transition
                  hover:border-violet-300
                  hover:bg-violet-50
                  hover:shadow-sm
                "
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {title}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{description}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT: LATEST DROP */}
        <div className="flex flex-col">
          <div className="mb-4 flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-slate-500">
            <span>LATEST DROP</span>
            <button
              type="button"
              className="text-[11px] font-semibold text-violet-500 hover:text-violet-600"
            >
              VIEW ALL ▸
            </button>
          </div>

          <div
            className="
              flex flex-1 flex-col
              overflow-hidden
              rounded-2xl
              border border-slate-200
              bg-slate-50
            "
          >
            <div className="h-32 w-full bg-violet-500 flex items-center justify-center">
              <span className="text-xs font-semibold text-white">
                New Agent Collection 2025
              </span>
            </div>

            <div className="space-y-1 px-4 py-3">
              <p className="text-xs font-semibold text-slate-500">
                The Next Era
              </p>
              <p className="text-sm font-semibold text-slate-900 leading-snug">
                Fully Autonomous Business AI Agents
              </p>
              <p className="text-xs text-slate-500">
                Explore AI bots that automate your entire workflow end-to-end.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
