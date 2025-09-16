import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Brain, 
  Zap, 
  Shield, 
  Target, 
  CheckCircle, 
  Star,
  ArrowRight,
  Sparkles
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AiCapabilities = () => {
  const capabilities = [
    {
      icon: Brain,
      title: "Intelligent Automation",
      description: "Advanced AI algorithms that learn and adapt to your business processes, delivering smarter automation solutions.",
      color: "text-neon-blue"
    },
    {
      icon: Zap,
      title: "Real-time Analytics",
      description: "Instant data processing and insights with AI-powered analytics that scale with your business needs.",
      color: "text-accent"
    },
    {
      icon: Shield,
      title: "Predictive Security",
      description: "Proactive threat detection and prevention using machine learning to safeguard your digital assets.",
      color: "text-primary-glow"
    },
    {
      icon: Target,
      title: "Precision Targeting",
      description: "Smart algorithms that optimize targeting and personalization for maximum engagement and conversion.",
      color: "text-neon-cyan"
    }
  ];

  const plans = [
    {
      name: "Starter Plan",
      price: 199,
      period: "month",
      description: "Perfect for individuals new to AI capabilities",
      features: [
        "Access to basic AI models",
        "Up to 1,000 API calls/month",
        "Email support",
        "Basic analytics dashboard"
      ],
      popular: false
    },
    {
      name: "Professional Plan", 
      price: 499,
      period: "month",
      description: "Ideal for teams with advanced AI knowledge",
      features: [
        "Access to advanced AI models",
        "Up to 10,000 API calls/month",
        "Priority support",
        "Advanced analytics",
        "Custom integrations"
      ],
      popular: true
    },
    {
      name: "Enterprise Plan",
      price: 999,
      period: "month", 
      description: "For organizations seeking cutting-edge AI solutions",
      features: [
        "Full access to all AI models",
        "Unlimited API calls",
        "24/7 dedicated support",
        "Custom AI model training",
        "White-label solutions"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-deep">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background-deep to-background opacity-90" />
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-primary">AI Capabilities</span> that Drive
            <br />
            <span className="text-foreground">the Future Forward</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Harness the power of advanced artificial intelligence to transform your business processes, 
            automate complex tasks, and unlock unprecedented insights from your data.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/solutions">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-glass-border text-foreground hover:bg-glass/50"
              >
                Explore Solutions
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 glow-circle opacity-30" />
        <div className="absolute bottom-20 right-10 w-48 h-48 glow-circle opacity-20" />
      </section>

      {/* AI Capabilities Overview */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Why AI Capabilities Matter
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              AI is transforming industries across the digital landscape. Here's why it's essential for your business success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, index) => (
              <Card 
                key={index} 
                className="glass hover:glass-strong group transition-all duration-300 hover:glow border-glass-border/40"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 rounded-full bg-glass w-fit">
                    <capability.icon className={`w-8 h-8 ${capability.color} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <CardTitle className="text-primary text-xl">
                    {capability.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    {capability.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-background-deep to-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Why AI Capabilities Matter
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Artificial Intelligence is revolutionizing the way we handle data, automate processes, and 
                create intelligent systems. By leveraging cutting-edge AI technologies, businesses can 
                unlock new opportunities, streamline operations, and gain competitive advantages that 
                drive sustainable growth in today's digital economy.
              </p>
              <Button className="bg-gradient-to-r from-primary to-accent text-white hover:glow transition-all duration-300">
                Learn More
                <Sparkles className="ml-2 w-4 h-4" />
              </Button>
            </div>
            
            <div className="relative">
              <div className="glass p-8 rounded-2xl">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
                    <div className="text-muted-foreground">Accuracy Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-glow mb-2">50x</div>
                    <div className="text-muted-foreground">Faster Processing</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-neon-blue mb-2">24/7</div>
                    <div className="text-muted-foreground">Continuous Learning</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-neon-cyan mb-2">∞</div>
                    <div className="text-muted-foreground">Scalability</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-primary">Pricing</span> <span className="text-accent">Plans</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your needs and start exploring the power of AI capabilities today.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card 
                key={index}
                className={`relative glass hover:glass-strong transition-all duration-300 border-glass-border/40 ${
                  plan.popular ? 'ring-2 ring-accent hover:glow-strong' : 'hover:glow'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-xl text-foreground mb-2">
                    {plan.name}
                  </CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-accent">
                      ${plan.price}
                    </span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {plan.description}
                  </p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className={`w-full mt-6 ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-primary to-accent text-white hover:glow-strong' 
                        : 'bg-glass hover:bg-glass-strong border border-glass-border'
                    }`}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-background-deep via-background to-background-deep">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to Scale with AI Capabilities?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Transform your business with cutting-edge AI solutions. Let's build your intelligent future today.
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-accent text-white hover:glow-strong transition-all duration-300 px-8"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AiCapabilities;