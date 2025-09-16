import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Cloud, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background-deep to-background opacity-90" />
      
      {/* Animated Background Circles */}
      <div className="absolute top-20 left-10 w-32 h-32 glow-circle" />
      <div className="absolute bottom-20 right-10 w-48 h-48 glow-circle" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 glow-circle" style={{ animationDelay: "1s" }} />

      <div className="relative max-w-7xl mx-auto text-center">
        {/* Hero Content */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            Transforming Business
            <br />
            <span className="text-foreground">Through Innovation</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Empowering enterprises with cutting-edge cloud solutions and AI-driven automation 
            to accelerate digital transformation and drive business growth.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300 px-8 py-4 text-lg">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/solutions">
              <Button size="lg" variant="outline" className="border-glass-border text-foreground hover:bg-glass/50 px-8 py-4 text-lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glass rounded-2xl p-6 hover:glow transition-all duration-300">
            <div className="text-3xl font-bold text-accent mb-2">100+</div>
            <div className="text-muted-foreground">Projects Delivered</div>
          </div>
          <div className="glass rounded-2xl p-6 hover:glow transition-all duration-300">
            <div className="text-3xl font-bold text-accent mb-2">40%</div>
            <div className="text-muted-foreground">Cloud Cost Savings</div>
          </div>
          <div className="glass rounded-2xl p-6 hover:glow transition-all duration-300">
            <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
            <div className="text-muted-foreground">Success Rate</div>
          </div>
        </div>

        {/* Feature Icons */}
        <div className="flex justify-center space-x-8 text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-accent" />
            <span>Enterprise Security</span>
          </div>
          <div className="flex items-center space-x-2">
            <Cloud className="h-6 w-6 text-accent" />
            <span>Multi-Cloud</span>
          </div>
          <div className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-accent" />
            <span>AI-Powered</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;