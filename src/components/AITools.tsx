interface AITechnology {
  name: string;
  icon: string;
  category: string;
}

export default function AITools() {
  const aiTechnologies: AITechnology[] = [
    { name: "ChatGPT", icon: "🤖", category: "LLM" },
    { name: "Claude", icon: "🧠", category: "LLM" },
    { name: "Gemini", icon: "✨", category: "LLM" },
    { name: "TensorFlow", icon: "🎯", category: "ML Framework" },
    { name: "PyTorch", icon: "🔥", category: "ML Framework" },
    { name: "OpenAI API", icon: "🔌", category: "API" },
    { name: "Hugging Face", icon: "🤗", category: "Models" },
    { name: "LangChain", icon: "⛓️", category: "Framework" },
    { name: "RAG", icon: "📚", category: "Technique" },
    { name: "Pinecone", icon: "📌", category: "Vector DB" },
    { name: "LLaMA", icon: "🦙", category: "LLM" },
    { name: "Stable Diffusion", icon: "🎨", category: "Image Gen" },
  ];

  const categories = ["LLM", "ML Framework", "API", "Models", "Framework", "Technique", "Vector DB", "Image Gen"];
  const categoryColors: { [key: string]: string } = {
    LLM: "bg-primary/10 border-primary/20 text-primary",
    "ML Framework": "bg-secondary/10 border-secondary/20 text-secondary",
    API: "bg-accent/10 border-accent/20 text-accent",
    Models: "bg-purple-500/10 border-purple-500/20 text-purple-400",
    Framework: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    Technique: "bg-green-500/10 border-green-500/20 text-green-400",
    "Vector DB": "bg-pink-500/10 border-pink-500/20 text-pink-400",
    "Image Gen": "bg-orange-500/10 border-orange-500/20 text-orange-400",
  };

  return (
    <section id="ai-tools" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">AI & Machine Learning</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proficient in cutting-edge AI tools, machine learning frameworks, and modern AI technologies for building intelligent applications.
          </p>
        </div>

        {/* AI Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16">
          {aiTechnologies.map((tech, index) => (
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
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">{tech.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{tech.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* AI Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 hover:border-primary/50 transition-all duration-300">
            <h3 className="text-lg font-semibold text-primary mb-3">Large Language Models</h3>
            <p className="text-muted-foreground text-sm">
              ChatGPT, Claude, Gemini, and LLaMA for natural language processing and conversational AI.
            </p>
          </div>
          <div className="glass-card p-6 hover:border-secondary/50 transition-all duration-300">
            <h3 className="text-lg font-semibold text-secondary mb-3">ML Frameworks</h3>
            <p className="text-muted-foreground text-sm">
              TensorFlow and PyTorch for building, training, and deploying machine learning models at scale.
            </p>
          </div>
          <div className="glass-card p-6 hover:border-accent/50 transition-all duration-300">
            <h3 className="text-lg font-semibold text-accent mb-3">AI Infrastructure</h3>
            <p className="text-muted-foreground text-sm">
              LangChain, RAG systems, and vector databases like Pinecone for advanced AI applications.
            </p>
          </div>
          <div className="glass-card p-6 hover:border-primary/50 transition-all duration-300">
            <h3 className="text-lg font-semibold text-primary mb-3">Generative AI</h3>
            <p className="text-muted-foreground text-sm">
              Stable Diffusion and text-to-image models for creative AI applications and content generation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
