import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  privacyPolicy: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
  privacyPolicy?: string;
}

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    privacyPolicy: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
      });
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
        privacyPolicy: false,
      });
      setErrors({});
      setIsSubmitting(false);
    }, 1000);
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Team avatars data
  const teamMembers = [
    { id: 1, name: "Alex Johnson", color: "bg-emerald-500" },
    { id: 2, name: "Sarah Chen", color: "bg-amber-500" },
    { id: 3, name: "Marcus Rodriguez", color: "bg-blue-500" },
    { id: 4, name: "Emily Park", color: "bg-purple-500" },
    { id: 5, name: "David Kim", color: "bg-rose-500" },
    { id: 6, name: "Lisa Wang", color: "bg-cyan-500" },
    { id: 7, name: "James Brown", color: "bg-indigo-500" },
    { id: 8, name: "Anna Taylor", color: "bg-pink-500" },
    { id: 9, name: "Ryan Cooper", color: "bg-teal-500" },
    { id: 10, name: "Maya Patel", color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Heading */}
<div className="pt-28 px-6 flex items-center justify-center relative">
  {/* Back to Home button */}
  <a
    href="/"
    className="absolute left-6 flex items-center text-gray hover:text-accent transition-colors"
  >
    <span className="mr-2">←</span>
    Back to Home
  </a>

  {/* Contact Us heading */}
  <h1 className="text-4xl md:text-5xl font-bold text-primary text-center">
    Contact Us!
  </h1>
</div>
      
      {/* Contact Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* <div className="mb-16 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Get in Touch
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Ready to transform your business? Contact our team of experts to discuss 
              your project and discover how we can help you achieve your goals.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-strong transition-all duration-300">
              Get Started
            </Button>
          </div> */}

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray mb-3">Email</h3>
                <p className="text-gray-500 mb-2">Contact us by email, and we will respond shortly.</p>
                <p className="font-medium text-foreground">hey@neuranx.ai</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray mb-3">Phone</h3>
                <p className="text-gray-600 mb-2">Call us on weekdays from 9 AM to 6 PM.</p>
                <p className="font-medium text-foreground">+1 (222) 333 444</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray mb-3">Mobile</h3>
                <p className="text-gray-600 mb-2">Call us on weekdays from 9 AM to 6 PM.</p>
                <p className="font-medium text-foreground">+2 (222) 333 444</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray mb-3">Office</h3>
                <p className="text-gray-600 mb-2">Visit us at our headquarters.</p>
                <div className="font-medium text-foreground">
                  <p>87206 Green Station, Eufros,</p>
                  <p>Oregon</p>
                  <p>26797, Canada</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-white shadow-lg border-0">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Write us a message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First name *
                      </label>
                      <Input
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        placeholder="John"
                        className={`bg-gray-50 border-gray-200 text-black ${errors.firstName ? "border-red-500" : ""}`}
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last name *
                      </label>
                      <Input
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        placeholder="Smith"
                        className={`bg-gray-50 border-gray-200 text-black ${errors.lastName ? "border-red-500" : ""}`}
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="js@email.com"
                      className={`bg-gray-50 border-gray-200 text-black ${errors.email ? "border-red-500" : ""}`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Leave us a message..."
                      rows={4}
                      className={`bg-gray-50 border-gray-200 resize-none text-black ${errors.message ? "border-red-500" : ""}`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* <div className="flex items-start space-x-2">
                    <Checkbox
                      id="privacy"
                      checked={formData.privacyPolicy}
                      onCheckedChange={(checked) => handleInputChange("privacyPolicy", !!checked)}
                    />
                    <label htmlFor="privacy" className="text-sm text-gray-600 leading-5">
                      I agree to the Privacy Policy
                    </label>
                  </div> */}
                  {/* {errors.privacyPolicy && (
                    <p className="text-red-500 text-sm">{errors.privacyPolicy}</p>
                  )} */}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 rounded-lg transition-colors"
                  >
                    {isSubmitting ? "Sending..." : "Send"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          {/* Curved Grid of Avatars */}
          <div className="relative mb-12">
            <div className="flex flex-wrap justify-center items-center gap-4 mb-8">
              {teamMembers.map((member, index) => (
                <div
                  key={member.id}
                  className={`w-16 h-16 rounded-2xl ${member.color} flex items-center justify-center text-white font-semibold text-sm transform rotate-12 hover:rotate-0 transition-transform duration-300`}
                  style={{
                    transform: `rotate(${(index - 4) * 8}deg) translateY(${Math.sin(index) * 10}px)`,
                  }}
                >
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
              ))}
            </div>
            
            {/* Star Rating */}
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
            <p className="text-sm text-gray-600 mb-8">
              4.9 ratings<br />
              Trusted by 1000+ companies
            </p>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Power Up<br />
            Your Team?
          </h2>
          
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of teams boosting productivity with smarter tools, faster workflows,
            and better collaboration.
          </p>
          
          <Button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-full text-lg font-medium">
           Join Our Team →
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Contact;