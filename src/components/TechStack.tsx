interface Technology {
  name: string;
  icon: string;
  color: string;
}

export default function TechStack() {
  const technologies: Technology[] = [
    { name: "React", icon: "⚛️", color: "#61dafb" },
    { name: "TypeScript", icon: "🔷", color: "#3178c6" },
    { name: "Node.js", icon: "🟢", color: "#339933" },
    { name: "GraphQL", icon: "🔴", color: "#e10098" },
    { name: "MongoDB", icon: "🍃", color: "#13aa52" },
    { name: "PostgreSQL", icon: "🐘", color: "#336791" },
    { name: "AWS", icon: "☁️", color: "#ff9900" },
    { name: "Azure", icon: "▢", color: "#0078d4" },
    { name: "Docker", icon: "🐳", color: "#2496ed" },
    { name: "Git", icon: "📦", color: "#f1502f" },
    { name: "TailwindCSS", icon: "🎨", color: "#06b6d4" },
    { name: "Vite", icon: "⚡", color: "#646cff" },
  ];

  return (
    <section id="tech-stack" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to build modern, scalable applications.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              className="glass-card p-6 flex flex-col items-center justify-center gap-3 hover:border-primary/50 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/10 cursor-pointer"
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.05}s backwards`,
              }}
            >
              <div className="relative">
                <div
                  className="text-4xl group-hover:scale-110 transition-transform inline-block"
                  role="img"
                  aria-label={tech.name}
                >
                  {tech.icon}
                </div>
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
              </div>
              <span className="text-sm font-medium text-foreground text-center">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Tech Categories */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-primary mb-3">Frontend</h3>
            <p className="text-muted-foreground text-sm">
              React, TypeScript, TailwindCSS, Vite, Redux, GraphQL for building responsive and interactive UIs.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-secondary mb-3">Backend</h3>
            <p className="text-muted-foreground text-sm">
              Node.js, Express, GraphQL APIs, REST services, and database design with MongoDB and PostgreSQL.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-accent mb-3">DevOps</h3>
            <p className="text-muted-foreground text-sm">
              AWS, Azure, Docker containerization, CI/CD pipelines, and cloud infrastructure management.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
