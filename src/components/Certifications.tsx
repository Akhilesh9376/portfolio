import { Award, CheckCircle2 } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  icon: string;
  description: string;
}

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      icon: "☁️",
      description: "Certified in Azure AI services and fundamentals. Demonstrates expertise in cloud-based AI solutions and machine learning concepts.",
    },
    {
      title: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      icon: "⚙️",
      description: "Foundational certification in Microsoft Azure cloud platform. Covers core Azure services, resources, and cloud concepts.",
    },
    {
      title: "Infosys Certified React Developer",
      issuer: "Infosys",
      icon: "⚛️",
      description: "Professional certification in React development from Infosys. Validates expertise in building modern React applications and best practices.",
    },
    {
      title: "Infosys Certified Node Backend Developer",
      issuer: "Infosys",
      icon: "🟢",
      description: "Professional certification in Node.js backend development from Infosys. Demonstrates proficiency in building scalable server-side applications and RESTful APIs.",
    },
  ];

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional certifications that validate my expertise and commitment to continuous learning.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className="glass-card p-8 hover:border-primary/50 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/10 relative overflow-hidden"
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`,
              }}
            >
              {/* Decorative top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary"></div>

              {/* Icon */}
              <div className="flex items-start justify-between mb-4">
                <div className="relative">
                  <div className="text-5xl" role="img" aria-label={cert.issuer}>
                    {cert.icon}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-primary rounded-full p-1">
                    <CheckCircle2 size={20} className="text-primary-foreground" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-2 leading-tight">
                  {cert.title}
                </h3>
                <p className="text-sm text-primary font-semibold mb-3 flex items-center gap-1">
                  <Award size={16} />
                  {cert.issuer}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Hover effect background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 rounded-lg"></div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Continuously updating my skills and staying current with industry standards through professional certifications and continuous learning.
          </p>
        </div>
      </div>
    </section>
  );
}
