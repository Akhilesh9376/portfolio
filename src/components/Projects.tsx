import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  impact: string;
  link?: string;
  github?: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Full Stack News Web App",
      description: "A fast, scalable MERN-based news platform delivering real-time, category-wise updates with a seamless user experience",
      image: "https://plus.unsplash.com/premium_photo-1688561384438-bfa9273e2c00?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmV3c3xlbnwwfHwwfHx8MA%3D%3D",
      tags: ["React", "TypeScript", "Redux", "Node","Express","MongoDB"],
      impact: "Improved user engagement by delivering fast, organized, and easily accessible news content.",
      link: "https://news-client-iota.vercel.app/",
      github: "https://github.com/Akhilesh9376/News_Client",
    },
    {
      title: "Document Scan AI-Powered Document Analysis Platform",
      description: "A modern application that provides intelligent document analysis with AI-powered insights, summaries, and interactive Q&A capabilities.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
      tags: ["TypeScript", "React",, "Express","MongoDB","Cloudinary","Gemini-ai"],
      impact:"Our app streamlines document understanding by instantly extracting insights, summaries, and answers, enabling faster and smarter decision-making.",
      link: "https://example.com",
      github: "https://github.com",
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my expertise in full-stack development, 
            problem-solving, and delivering impactful solutions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card overflow-hidden hover:border-primary/50 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/10"
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`,
              }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Impact Highlight */}
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-4">
                  <p className="text-sm text-primary font-medium">
                    <span className="font-semibold">Impact:</span> {project.impact}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary/10 border border-secondary/20 text-secondary rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                      View Project
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 border border-primary/30 text-primary rounded-lg font-medium text-sm hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
