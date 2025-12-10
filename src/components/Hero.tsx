import { ArrowRight } from "lucide-react";
import { useAnimatedText } from "@/src/hooks/useAnimatedText";
import AnimatedNetworkBg from "./AnimatedNetworkBg";

export default function Hero() {
  const animatedAkhilesh = useAnimatedText("Akhilesh Yadav", 120);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="animated-gradient-bg min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Network Background */}
      <AnimatedNetworkBg />
      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Animated badge */}
        <div className="mb-8 inline-block animate-fade-in-up">
          <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            Full Stack Engineer @ Infosys
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up [animation-delay:0.1s]">
          <span className="gradient-text inline-block min-h-[1.2em]">
            {animatedAkhilesh}
            <span className="inline-block w-1 h-[1.1em] bg-primary ml-1 animate-pulse align-middle"></span>
          </span>
          <br />
          <span className="text-foreground">Building the Future</span>
        </h1>

        {/* Tagline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in-up [animation-delay:0.2s]">
          Full stack developer crafting beautiful, scalable web applications. 
          Specializing in React, TypeScript, and cloud architectures.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up [animation-delay:0.3s]">
          <button
            onClick={() => scrollToSection("projects")}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-all hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2"
          >
            View My Work
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-3 border border-primary/30 text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
          >
            Get In Touch
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <svg
            className="w-6 h-6 mx-auto text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl opacity-50 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-50 animate-float [animation-delay:1s]"></div>
    </section>
  );
}
