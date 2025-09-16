import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  MessageCircle, 
  CheckCircle, 
  Zap, 
  Rocket,
  Settings,
  DollarSign,
  Layers,
  Shield,
  Palette,
  Headphones,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const Solutions = () => {
  const processSteps = [
    {
      icon: MessageCircle,
      title: "Start with a prompt",
      description: "Describe your needs, we customize solutions",
      color: "from-purple-400 to-purple-600",
      glow: "shadow-purple-500/30"
    },
    {
      icon: CheckCircle,
      title: "Approve your build plan",
      description: "Clear roadmap, transparent execution",
      color: "from-blue-400 to-blue-600",
      glow: "shadow-blue-500/30"
    },
    {
      icon: Zap,
      title: "Refine through feedback",
      description: "Adaptive and iterative improvements",
      color: "from-cyan-400 to-cyan-600",
      glow: "shadow-cyan-500/30"
    },
    {
      icon: Rocket,
      title: "Launch in minutes",
      description: "Deploy with scalability and speed",
      color: "from-green-400 to-green-600",
      glow: "shadow-green-500/30"
    }
  ];

  const features = [
    {
      icon: Settings,
      title: "Smart Scalability",
      description: "Auto-scaling infrastructure that grows with your business",
      color: "from-purple-400 to-purple-600",
      glow: "shadow-purple-500/30"
    },
    {
      icon: DollarSign,
      title: "Optimized Costs",
      description: "Pay only for what you use with intelligent resource management",
      color: "from-orange-400 to-orange-600",
      glow: "shadow-orange-500/30"
    },
    {
      icon: Layers,
      title: "Seamless Integration",
      description: "Connect with existing systems through robust APIs",
      color: "from-blue-400 to-blue-600",
      glow: "shadow-blue-500/30"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security with compliance standards",
      color: "from-green-400 to-green-600",
      glow: "shadow-green-500/30"
    },
    {
      icon: Palette,
      title: "Full Customization",
      description: "Tailor every aspect to match your brand and needs",
      color: "from-pink-400 to-pink-600",
      glow: "shadow-pink-500/30"
    },
    {
      icon: Headphones,
      title: "Reliable Support",
      description: "24/7 expert support with dedicated account management",
      color: "from-violet-400 to-violet-600",
      glow: "shadow-violet-500/30"
    }
  ];

  const faqs = [
    {
      question: "What industries can use Cloud NNX?",
      answer: "Cloud NNX serves businesses across all industries including healthcare, finance, e-commerce, education, and technology. Our flexible platform adapts to specific industry requirements and compliance standards."
    },
    {
      question: "How quickly can I deploy solutions?",
      answer: "Most solutions can be deployed within minutes to hours depending on complexity. Our streamlined process includes automated provisioning, testing, and deployment pipelines for rapid time-to-market."
    },
    {
      question: "Do you provide long-term support?",
      answer: "Yes, we offer comprehensive long-term support including 24/7 monitoring, regular updates, security patches, and dedicated account management to ensure your solutions remain optimal."
    },
    {
      question: "What integrations are supported?",
      answer: "We support integrations with major platforms including AWS, Azure, Google Cloud, Salesforce, HubSpot, Slack, and hundreds of other services through our robust API ecosystem."
    },
    {
      question: "How is pricing structured?",
      answer: "Our pricing is transparent and usage-based. You pay only for the resources you consume with no hidden fees. We offer flexible plans from startup-friendly to enterprise-scale solutions."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background-deep to-background opacity-90" />
        
        {/* Animated background circles */}
        <div className="absolute top-20 left-10 w-32 h-32 glow-circle" />
        <div className="absolute bottom-20 right-10 w-48 h-48 glow-circle" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 glow-circle" style={{ animationDelay: "1s" }} />

        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            Cloud NNX Solutions
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Scalable, reliable, and future-ready solutions to power your business.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300 px-8 py-4 text-lg">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From concept to deployment in four simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={step.title}
                  className={`
                    relative p-8 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50
                    hover:bg-gray-700/60 hover:border-gray-600/70 hover:${step.glow} hover:shadow-2xl
                    hover:scale-105 transition-all duration-300 ease-out group
                    animate-fade-in
                  `}
                  style={{
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  {/* Step number */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>

                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  {/* Icon */}
                  <div className={`relative mb-6 w-12 h-12 rounded-lg bg-gradient-to-br ${step.color} p-3 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-full h-full text-white" />
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gray-100 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      {step.description}
                    </p>
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Key Capabilities
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Why Cloud NNX is the right choice for your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={`
                    relative p-8 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50
                    hover:bg-gray-700/60 hover:border-gray-600/70 hover:${feature.glow} hover:shadow-2xl
                    hover:scale-105 transition-all duration-300 ease-out group
                    animate-fade-in
                  `}
                  style={{
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  {/* Icon */}
                  <div className={`relative mb-6 w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} p-3 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-full h-full text-white" />
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gray-100 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get answers to common questions about Cloud NNX
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border border-gray-700/50 rounded-lg bg-gray-800/50 backdrop-blur-sm hover:bg-gray-700/60 transition-colors duration-300"
                >
                  <AccordionTrigger className="px-6 py-4 text-left text-white hover:text-purple-300 transition-colors duration-300">
                    <span className="text-lg font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 text-gray-300 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-cyan-900/30"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">
            Ready to Scale with
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mt-2">
              Cloud NNX?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Let's build your solution today.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white hover:from-purple-700 hover:to-cyan-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            Get Started
            <Rocket className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Solutions;