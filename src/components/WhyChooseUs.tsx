import { Code, Smartphone, MessageCircle, Zap, Layers } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Clean Code",
      description: "Structured, readable, and maintainable",
      icon: Code,
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "UX-Focused",
      description: "Seamless experience on all devices",
      icon: Smartphone,
      gradient: "from-purple-500/20 to-blue-500/20"
    },
    {
      title: "Reliable Support",
      description: "Long-term maintenance and stability",
      icon: MessageCircle,
      gradient: "from-cyan-500/20 to-purple-500/20"
    },
    {
      title: "Fast Development",
      description: "Efficient workflows and quick delivery",
      icon: Zap,
      gradient: "from-blue-500/20 to-purple-500/20"
    },
    {
      title: "Modern Stack",
      description: "Up-to-date tools for top performance",
      icon: Layers,
      gradient: "from-purple-500/20 to-cyan-500/20",
      isWide: true,
      techStack: ["Python", "JavaScript", "Node.js", "PHP"]
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Should{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              You Choose
            </span>{" "}
            Me?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Why should you choose me specifically over other developers?
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative overflow-hidden rounded-2xl glass border border-white/10 p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 animate-fade-in ${
                  feature.isWide ? "md:col-span-2 lg:col-span-1" : ""
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Tech Stack (only for Modern Stack card) */}
                  {feature.techStack && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {feature.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/0 via-primary/5 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;