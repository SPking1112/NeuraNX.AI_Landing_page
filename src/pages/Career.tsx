import { Link } from "react-router-dom";
import { ChevronRight, MapPin, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { jobs } from "@/data/jobs";
import teamPhoto from "@/assets/team-photo.jpg";

const Career = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-to-br from-background to-background-deep">
        <div className="container mx-auto px-4">
          <div className="text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 mb-8 text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">Career</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
              Career
            </h1>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Meet the team work behind our success
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our team consists of a group of talents. We value diversity, problem solving creativity. All of our team members are trusted, skilled, and passionate.
              </p>
            </div>
            <div className="relative">
              <img 
                src={teamPhoto} 
                alt="Team working together" 
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Currently open positions
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <Card key={job.id} className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {job.title}
                  </h3>
                  <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {job.type}
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {job.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salaryRange}</span>
                  </div>
                </div>
                
                <Link to={`/career/apply/${job.id}`}>
                  <Button 
                    className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300"
                  >
                    Apply
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground mb-8">
            Trusted by 1800+ of the world's most popular companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-foreground">Neuranx</div>
            <div className="text-2xl font-bold text-foreground">Microsoft</div>
            <div className="text-2xl font-bold text-foreground">Webmin</div>
            <div className="text-2xl font-bold text-foreground">Mondia</div>
            <div className="text-2xl font-bold text-foreground">MongoDB</div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Career;