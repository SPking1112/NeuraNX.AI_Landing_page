export interface Product {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  features: string[];
  stats: {
    label: string;
    value: string;
  }[];
  price: string;
  ctaText: string;
}

export const products: Product[] = [
  {
    id: "ai-prompt-companion",
    title: "AI Prompt Companion",
    description: "Revolutionize your AI interactions with our intelligent prompt optimization platform. Generate, refine, and perfect prompts for any AI model with advanced templates and real-time optimization.",
    shortDescription: "Effortless prompt perfection for all AI models",
    image: "/lovable-uploads/63d14ac5-f14f-4272-af79-1c48c91d62e5.png",
    features: [
      "25M+ created prompts",
      "Advanced prompt templates",
      "Real-time optimization",
      "Multi-model compatibility",
      "Collaborative workspace",
      "Performance analytics"
    ],
    stats: [
      { label: "Happy Users", value: "12K+" },
      { label: "Generated Prompts", value: "25M+" },
      { label: "Success Rate", value: "95%" },
      { label: "Response Time", value: "<2s" }
    ],
    price: "$29/month",
    ctaText: "Start 14-day Trial"
  },
  {
    id: "solana-ai-gateway",
    title: "Solana AI Gateway",
    description: "The ultimate bridge to Solana's AI ecosystem. Deploy, tokenize, and trade AI agents across Solana's biggest marketplaces with our comprehensive protocol.",
    shortDescription: "Your gateway to Solana's AI marketplace",
    image: "/lovable-uploads/f65719ec-8e7c-4b7c-9c4a-118951eccf61.png",
    features: [
      "AI agent deployment",
      "Token marketplace integration",
      "Cross-chain compatibility",
      "Smart contract automation",
      "Real-time trading",
      "Ecosystem partnerships"
    ],
    stats: [
      { label: "Active Users", value: "1,000+" },
      { label: "AI Agents", value: "500+" },
      { label: "Volume Traded", value: "$2M+" },
      { label: "Network Uptime", value: "99.9%" }
    ],
    price: "Contact Sales",
    ctaText: "Launch Now"
  },
  {
    id: "web3-onramp",
    title: "Web3 OnRamp Suite",
    description: "Seamlessly onboard users to Web3 with our comprehensive suite of tools. From fiat-to-crypto conversions to wallet integrations, we make Web3 accessible to everyone.",
    shortDescription: "Frictionless Web3 onboarding for everyone",
    image: "/placeholder.svg",
    features: [
      "Instant fiat-to-crypto",
      "Multi-wallet support", 
      "KYC/AML compliance",
      "Global payment methods",
      "White-label solutions",
      "24/7 support"
    ],
    stats: [
      { label: "Transactions", value: "100K+" },
      { label: "Supported Countries", value: "150+" },
      { label: "Average Speed", value: "2 min" },
      { label: "Success Rate", value: "98%" }
    ],
    price: "2.5% fee",
    ctaText: "Get Started"
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};