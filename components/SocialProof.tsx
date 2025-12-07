import Image from "next/image";

export default function SocialProof() {
  const companies = [
    { name: "Canva", logo: "/logos/canva.svg" },
    { name: "Atlassian", logo: "/logos/atlassian.svg" },
    { name: "MongoDB", logo: "/logos/mongodb.svg" },
    { name: "Confluent", logo: "/logos/confluent.svg" },
    { name: "Slack", logo: "/logos/slack.svg" },
    { name: "n8n", logo: "/logos/n8nio4659.svg" },
    { name: "YouTube", logo: "/logos/youtube.svg" },
    { name: "Stripe", logo: "/logos/stripe.svg" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white via-gray-50 to-white border-y border-gray-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-wider mb-10">
          Powering AI bots for leading companies worldwide
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-10 items-center">
          {companies.map((company, index) => (
            <div
              key={company.name}
              className="group flex items-center justify-center opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 hover:scale-105"
              style={{
                animation: "float 6s ease-in-out infinite",
                animationDelay: `${index * 0.12}s`,
              }}
            >
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                width={120}
                height={40}
                className="object-contain mix-blend-multiply drop-shadow-sm group-hover:drop-shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
