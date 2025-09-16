import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { ArrowLeft, Upload, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { jobs } from "@/data/jobs";
import { Link } from "react-router-dom";

const JobApplication = () => {
  const { jobId } = useParams();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    experience: "",
    resume: null as File | null
  });

  const job = jobs.find(j => j.id === jobId);

  if (!job) {
    return <Navigate to="/career" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (allowedTypes.includes(file.type)) {
        setFormData(prev => ({ ...prev, resume: file }));
      } else {
        alert('Please upload only PDF, DOC, or DOCX files');
        e.target.value = '';
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-4 max-w-2xl">
            <Card className="p-8 text-center bg-card border-border">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-primary mb-4">
                Application Submitted Successfully!
              </h1>
              <p className="text-muted-foreground mb-6">
                Thank you for your interest in the {job.title} position. We'll review your application and get back to you soon.
              </p>
              <Link to="/career">
                <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
                  Back to Careers
                </Button>
              </Link>
            </Card>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Back Link */}
          <Link 
            to="/career" 
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Careers
          </Link>

          <Card className="p-8 bg-card border-border">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-primary mb-2">
                Apply for {job.title}
              </h1>
              <p className="text-muted-foreground">
                Please fill out the form below to apply for this position.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-background border-border focus:border-primary"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="bg-background border-border focus:border-primary"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="bg-background border-border focus:border-primary"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Address */}
              <div className="space-y-2">
                <Label htmlFor="address" className="text-foreground">
                  Address *
                </Label>
                <Textarea
                  id="address"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                  className="bg-background border-border focus:border-primary min-h-[100px]"
                  placeholder="Enter your complete address"
                />
              </div>

              {/* Experience Level */}
              <div className="space-y-3">
                <Label className="text-foreground">Experience Level *</Label>
                <RadioGroup
                  value={formData.experience}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="fresher" id="fresher" />
                    <Label htmlFor="fresher" className="text-foreground cursor-pointer">
                      Fresher
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="experienced" id="experienced" />
                    <Label htmlFor="experienced" className="text-foreground cursor-pointer">
                      Experienced
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Resume Upload */}
              <div className="space-y-2">
                <Label htmlFor="resume" className="text-foreground">
                  Resume Upload *
                </Label>
                <div className="relative">
                  <Input
                    id="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    onChange={handleFileChange}
                    className="bg-background border-border focus:border-primary file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                  />
                  <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <Upload className="w-4 h-4" />
                    <span>Only PDF, DOC, DOCX files are allowed</span>
                  </div>
                  {formData.resume && (
                    <p className="text-sm text-primary mt-1">
                      Selected: {formData.resume.name}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300 py-3"
              >
                Submit Application
              </Button>
            </form>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default JobApplication;