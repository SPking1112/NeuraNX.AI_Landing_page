import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4">
      <div
    className={`
      mx-auto transition-[max-width] duration-700 ease-in-out
      ${isScrolled ? "max-w-full" : "max-w-7xl"}
    `}
  >
    <div
  className={`
    px-6 py-4 transition-colors duration-500 ease-in-out
    rounded-2xl
    ${isScrolled 
      ? "bg-background/90 border border-glass-border/40" 
      : "bg-transparent"
    }
  `}
>
      <div className="flex items-center justify-between">
            {/* Logo with text */}
<Link to="/" className="flex items-center space-x-2">
  <img
  src="/lovable-uploads/NNX_logo.png"
  alt="NeuraNX.AI Logo"
  className="h-8 w-auto object-contain"
  style={{ maxWidth: "120px" }}
/>

  <span className="text-xl font-bold text-foreground hover:opacity-80 transition-opacity">
    NeuraNX.AI
  </span>
</Link>


            {/* Center Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link 
                to="/solutions" 
                className={`transition-colors duration-300 ${
                  location.pathname === "/solutions" 
                    ? "text-foreground font-medium" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Solutions
              </Link>
              
              <Link 
                to="/products" 
                className={`transition-colors duration-300 ${
                  location.pathname.startsWith('/products') 
                    ? "text-foreground font-medium" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Product
              </Link>
              
              <Link 
                to="/ai-capabilities" 
                className={`transition-colors duration-300 ${
                  location.pathname === "/ai-capabilities" 
                    ? "text-foreground font-medium" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                AI Capabilities
              </Link>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300">
                Demo
              </Button>
              <Link to="/contact">
                <Button variant="outline" className="text-foreground border-glass-border hover:bg-glass/50">
                  Contact
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground hover:opacity-80 transition-opacity"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-glass-border/20 rounded-2xl flex justify-center" style={{ background: 'var(--gradient-primary)' }}>
              <div className="flex flex-col space-y-4">
                <Link 
                  to="/solutions" 
                  className={`transition-colors duration-300 ${
                    location.pathname === "/solutions" 
                      ? "text-foreground font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Solutions
                </Link>
                
                <Link 
                  to="/products" 
                  className={`transition-colors duration-300 ${
                    location.pathname.startsWith('/products') 
                      ? "text-foreground font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Product
                </Link>
                
                <Link 
                  to="/ai-capabilities" 
                  className={`transition-colors duration-300 ${
                    location.pathname === "/ai-capabilities" 
                      ? "text-foreground font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  AI Capabilities
                </Link>
                
                <div className="flex flex-col space-y-3 pt-4">
                  <Button className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground">
                    Demo
                  </Button>
                  <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full text-foreground border-glass-border hover:bg-glass/50">
                      Contact
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;