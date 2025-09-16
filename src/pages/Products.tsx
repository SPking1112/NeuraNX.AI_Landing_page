import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/data/products";

const Products = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Our </span>
            <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Product Suite
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore Neuranx.AI's comprehensive suite of cloud solutions and AI-powered products designed to optimize your business operations and accelerate digital transformation.
          </p>
          <Link to="/contact">
  <Button 
    size="lg" 
    className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300"
  >
    Get Started
  </Button>
</Link>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product) => (
              <Card key={product.id} className="glass hover:glass-strong transition-all duration-300 group h-full">
                <CardHeader className="p-6">
                  <div className="aspect-video mb-4 rounded-lg overflow-hidden bg-muted">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground group-hover:text-neon-blue transition-colors">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {product.shortDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0 flex-1 flex flex-col justify-end">
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Starting at <span className="text-primary font-semibold">{product.price}</span>
                    </div>
                    <Link to={`/products/${product.id}`} className="block">
                      <Button variant="outline" className="w-full btn-glass-dark hover:glow-border hover:text-accent transition-all duration-300">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Products;