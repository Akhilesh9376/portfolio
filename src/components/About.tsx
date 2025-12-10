export default function About() {
  const skills = [
    { category: "Frontend", items: ["React", "TypeScript", "Redux", "TailwindCSS"] },
    { category: "Backend", items: ["Node.js", "Express", "GraphQL", "REST APIs"] },
    { category: "Cloud", items: ["AWS", "Azure", "Docker", "CI/CD"] },
    { category: "Tools", items: ["Git", "Webpack", "Vite", "Testing"] },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm a passionate full-stack engineer with expertise in building scalable, 
            modern web applications using cutting-edge technologies.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left - Bio */}
          <div className="space-y-4">
            <p className="text-foreground text-lg leading-relaxed">
              With over 3+ years of experience at Infosys, I've developed a strong foundation 
              in full-stack development and a passion for creating elegant solutions to complex problems.
            </p>
            <p className="text-foreground text-lg leading-relaxed">
              My journey began with frontend development during training period in Mysore, and I've evolved to become a proficient 
              full-stack engineer capable of handling everything from database design to responsive 
              UI implementations.
            </p>
            <p className="text-foreground text-lg leading-relaxed">
              I believe in writing clean, maintainable code and staying updated with the latest 
              industry trends. When I'm not coding, you'll find me exploring new technologies 
              or contributing to open-source projects.
            </p>
          </div>

          {/* Right - Quick Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="glass-card p-6 text-center hover:border-primary/50 transition-colors">
              <div className="text-3xl font-bold gradient-text mb-2">3+</div>
              <p className="text-muted-foreground text-sm">Years of Experience</p>
            </div>
            <div className="glass-card p-6 text-center hover:border-primary/50 transition-colors">
              <div className="text-3xl font-bold gradient-text mb-2">07+</div>
              <p className="text-muted-foreground text-sm">Projects Completed</p>
            </div>
            <div className="glass-card p-6 text-center hover:border-primary/50 transition-colors">
              <div className="text-3xl font-bold gradient-text mb-2">15+</div>
              <p className="text-muted-foreground text-sm">Technologies</p>
            </div>
            <div className="glass-card p-6 text-center hover:border-primary/50 transition-colors">
              <div className="text-3xl font-bold gradient-text mb-2">05+</div>
              <p className="text-muted-foreground text-sm">Happy Clients</p>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup) => (
            <div
              key={skillGroup.category}
              className="glass-card p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <h3 className="text-lg font-semibold text-primary mb-4">
                {skillGroup.category}
              </h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-foreground flex items-center gap-2"
                  >
                    <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
