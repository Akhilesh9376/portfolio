import { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "@/src/hooks/useTheme";
import { toast } from "sonner";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };
  const handleResumeDownload = () => {
    toast.success("downloading resume");
    const dummyResumeLink = "https://drive.google.com/file/d/1KpIE6p_dbUDfWmLZOr62-JO-BSm7zBUV/view?usp=drive_link";
    const anchor = document.createElement("a");
    anchor.href = dummyResumeLink;
    anchor.download = "Akhilesh_Resume.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity"
            >
              Akhilesh
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("tech-stack")}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              Tech Stack
            </button>
            <button
              onClick={() => scrollToSection("ai-tools")}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              AI Tools
            </button>
            <button
              onClick={() => scrollToSection("certifications")}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              Certifications
            </button>
            <button
              onClick={handleResumeDownload}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              Resume
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Contact
            </button>

            <button
              onClick={toggleTheme}
              className="relative w-12 h-12 rounded-full bg-gradient-to-r from-primary via-accent to-secondary hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center group"
            >
              <div className="absolute inset-1 rounded-full bg-background group-hover:bg-background/80 transition-colors"></div>
              <div className="relative z-10">
                {theme === "dark" ? (
                  <Sun size={20} className="text-primary animate-spin" style={{ animationDuration: "3s" }} />
                ) : (
                  <Moon size={20} className="text-primary" />
                )}
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-foreground"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("tech-stack")}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
              >
                Tech Stack
              </button>
              <button
                onClick={() => scrollToSection("ai-tools")}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
              >
                AI Tools
              </button>
              <button
                onClick={() => scrollToSection("certifications")}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
              >
                Certifications
              </button>
              <button
                onClick={handleResumeDownload}
                className="block w-full text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
              >
                Resume
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity text-left"
              >
                Contact
              </button>

              <button
                onClick={toggleTheme}
                className="relative w-full h-12 rounded-lg bg-gradient-to-r from-primary via-accent to-secondary hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center group"
              >
                <div className="absolute inset-1 rounded-lg bg-background group-hover:bg-background/80 transition-colors"></div>
                <div className="relative z-10 flex items-center gap-2">
                  {theme === "dark" ? (
                    <>
                      <Sun size={20} className="text-primary" />
                      <span className="text-sm font-medium text-primary">Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon size={20} className="text-primary" />
                      <span className="text-sm font-medium text-primary">Dark Mode</span>
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card/30 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold gradient-text mb-4">
                Akhilesh Yadav
              </h3>
              <p className="text-muted-foreground text-sm">
                Full Stack Engineer at Infosys | React | TypeScript | AWS/Azure
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="hover:text-primary transition-colors"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="hover:text-primary transition-colors"
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="hover:text-primary transition-colors"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    onClick={handleResumeDownload}
                    className="block w-full text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
                  >
                    Resume
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Connect
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Akhilesh Yadav. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
