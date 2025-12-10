import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "Priya Sharma",
      role: "Product Manager",
      company: "TechCorp Solutions",
      quote: "Akhilesh's expertise in full-stack development was instrumental in delivering our claims management system on time. His attention to detail and clean code practices are exceptional.",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      role: "CTO",
      company: "InsureFlow",
      quote: "Working with Akhilesh was a game-changer for our project. His understanding of both frontend and backend systems, combined with his ability to optimize performance, made a significant impact.",
      rating: 5,
    },
    {
      name: "Anisha Patel",
      role: "Engineering Lead",
      company: "Infosys",
      quote: "As a colleague at Infosys, I can attest to Akhilesh's dedication and technical prowess. He's a valuable team member who consistently delivers quality solutions.",
      rating: 5,
    },
    {
      name: "Vikram Singh",
      role: "Startup Founder",
      company: "CloudStart",
      quote: "Akhilesh helped us architect and build our entire platform from scratch. His knowledge of cloud technologies and best practices was invaluable to our success.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">What Others Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Testimonials from colleagues, clients, and managers I've worked with throughout my career.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.name}-${testimonial.company}`}
              className="glass-card p-8 hover:border-primary/50 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/10"
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-foreground mb-6 leading-relaxed">
                <p className="text-lg font-medium">&ldquo;{testimonial.quote}&rdquo;</p>
              </blockquote>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role} at <span className="text-primary">{testimonial.company}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
