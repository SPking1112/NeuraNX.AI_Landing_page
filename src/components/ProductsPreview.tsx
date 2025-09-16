import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/data/products";

const ProductsPreview = () => {
  const previewProducts = products.slice(0, 3);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            <span className="text-foreground">Our </span>
            <span className="text-neon bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Products
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our cutting-edge solutions designed to accelerate your Web3 journey
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {previewProducts.map((product) => (
            <Card key={product.id} className="glass hover:glass-strong transition-all duration-300 group">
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
              <CardContent className="p-6 pt-0">
                <Link to={`/products/${product.id}`}>
                  <Button variant="outline" className="w-full btn-glass-dark hover:glow-border">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Products Button */}
        <div className="text-center">
          <Link to="/products">
            <Button className="btn-demo text-lg px-8 py-3">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsPreview;