import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="w-full mt-auto">
      {/* Top Gradient Bar */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h3 className="text-white text-lg font-semibold">Contact Neuranx.Ai</h3>
          <div className="flex gap-3">
            <Button 
              asChild 
              variant="secondary" 
              size="sm"
              className="bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <Link to="/products">Product →</Link>
            </Button>
            <Button 
              asChild 
              size="sm"
              className="bg-cyan-500 text-black hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
            >
              <Link to="/contact">Contact →</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* NeuraNx.Ai Column */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Neuranx.Ai</h4>
              <p className="text-muted-foreground text-sm">
                Advanced AI solutions for the future of technology
              </p>
            </div>

            {/* Developers Column */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Developers</h4>
              <ul className="space-y-2">
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Forum
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Open Source
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Partnerships
                  </a>
                </li>
                <li>
                  <Link 
                    to="/career" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Column */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Social</h4>
              <ul className="space-y-2">
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border bg-muted/30">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-muted-foreground text-sm">©2025 Neuranx.Ai</p>
            <div className="flex items-center gap-4 mt-2 sm:mt-0">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
              >
                Terms
              </a>
              <span className="text-muted-foreground">|</span>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
              >
                Privacy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;