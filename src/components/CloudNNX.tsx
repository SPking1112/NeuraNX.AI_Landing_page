import { Button } from "@/components/ui/button";
import { Cloud, Server, Database, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const CloudNNX = () => {
  const features = [
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Enterprise-grade cloud solutions with automated scaling and optimization"
    },
    {
      icon: Server,
      title: "DevOps Automation", 
      description: "Streamline development and deployment with intelligent CI/CD pipelines"
    },
    {
      icon: Database,
      title: "Cost Management",
      description: "Optimize cloud spending with AI-driven resource allocation"
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise-grade security with automated compliance checks"
    }
  ];

  return (
    <section id="cloud-nnx" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            CloudNx Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Neuranx.AI is at the forefront of next-generation cloud and DevOps innovation. 
            Our powerful suite of products empowers businesses to optimize cloud spending, 
            accelerate development cycles, and manage multi-cloud environments with ease.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="glass rounded-2xl p-6 hover:glow transition-all duration-300 text-center"
            >
              <div className="mb-6 flex justify-center">
                <div className="p-3 rounded-full bg-gradient-to-r from-primary to-accent">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-8">
            Join the growing number of enterprises transforming their operations with 
            intelligent, automated solutions from Neuranx.AI.
          </p>
          <Link to="/solutions">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300"
            >
              Explore Our Solutions
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CloudNNX;