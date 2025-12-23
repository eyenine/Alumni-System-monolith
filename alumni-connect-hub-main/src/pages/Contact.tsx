import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, HelpCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    detail: "alumni@iit.juniv.edu",
    description: "We'll respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+880 2-7791045",
    description: "Mon-Fri, 9 AM - 5 PM",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "IIT, Jahangirnagar University",
    description: "Savar, Dhaka-1342",
  },
];

const faqs = [
  {
    question: "How do I register as an alumni member?",
    answer: "Click the 'Join Now' button on our homepage and fill out the registration form with your details. You'll need to provide your graduation year and verify your email address.",
  },
  {
    question: "Is the alumni network free to join?",
    answer: "Yes! Basic membership is completely free. We offer premium features for verified alumni who want enhanced networking capabilities.",
  },
  {
    question: "How can I verify my alumni status?",
    answer: "After registration, you can submit your student ID or graduation certificate through your profile settings. Our team will verify your documents within 2-3 business days.",
  },
  {
    question: "Can I post job opportunities?",
    answer: "Yes, verified alumni can post job opportunities on our job board. This helps connect current students and fellow alumni with career opportunities.",
  },
  {
    question: "How do I update my profile information?",
    answer: "Log into your account and navigate to 'Profile Settings'. From there, you can update your personal information, work experience, and contact details.",
  },
  {
    question: "How can I participate in events?",
    answer: "Browse our events page to see upcoming gatherings. Log in to RSVP for events and receive notifications about upcoming activities.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "We'll get back to you as soon as possible.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-hero-gradient relative overflow-hidden flex items-center min-h-[50vh]">
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-soft-light pointer-events-none"></div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] right-[10%] w-[35rem] h-[35rem] bg-accent/5 rounded-full blur-[100px] animate-pulse-soft" />
          <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6 animate-fade-up">
              <MessageSquare className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-white">Get In Touch</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-up stagger-1 leading-tight">
              Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">Us</span>
            </h1>
            <p className="text-xl text-blue-100/80 animate-fade-up stagger-2 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                  Contact Information
                </h2>
                <p className="text-muted-foreground text-lg">
                  Reach out to us through any of the following channels.
                </p>
              </div>

              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border hover:border-accent/40 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-navy transition-colors">
                    <info.icon className="w-6 h-6 text-accent group-hover:text-navy transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">{info.title}</h3>
                    <p className="text-accent font-medium mb-1">{info.detail}</p>
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                  </div>
                </div>
              ))}

              {/* Office Hours */}
              <div className="p-8 rounded-2xl bg-navy text-primary-foreground relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <Clock className="w-6 h-6 text-accent" />
                  <h3 className="font-display text-xl font-bold">Office Hours</h3>
                </div>
                <div className="space-y-3 text-primary-foreground/80 relative z-10">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-white">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Saturday</span>
                    <span className="font-semibold text-white">10:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-accent">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-3xl p-8 md:p-10 border border-border shadow-xl shadow-black/5">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-gold-gradient flex items-center justify-center shadow-lg shadow-accent/20">
                    <MessageSquare className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <div>
                    <h2 className="font-display text-3xl font-bold text-foreground">
                      Send Us a Message
                    </h2>
                    <p className="text-muted-foreground text-lg">
                      Fill out the form and we'll get back to you
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-base">Your Name</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                        className="h-12 bg-muted/30 border-border focus:border-accent/50 focus:ring-accent/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                        className="h-12 bg-muted/30 border-border focus:border-accent/50 focus:ring-accent/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-base">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="How can we help you?"
                      value={formData.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      required
                      className="h-12 bg-muted/30 border-border focus:border-accent/50 focus:ring-accent/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-base">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                      className="bg-muted/30 border-border focus:border-accent/50 focus:ring-accent/20 resize-none p-4"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="xl"
                    className="w-full md:w-auto px-8 shadow-lg shadow-accent/20"
                    disabled={isLoading}
                  >
                    {isLoading ? "Sending..." : "Send Message"}
                    <Send className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8 text-accent" />
              </div>
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground text-lg">
                Find answers to common questions about the alumni network.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-2xl border border-border px-6 shadow-sm"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg text-foreground hover:text-accent hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 w-full relative grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.2697887917584!2d90.26477741498247!3d23.881595584552795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755eb6c8e6b7f4d%3A0x8f6b5e8b7f0b6e8d!2sJahangirnagar%20University!5e0!3m2!1sen!2sbd!4v1620000000000!5m2!1sen!2sbd"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="IIT JU Location"
          className="w-full h-full block"
        />
        <div className="absolute inset-0 bg-navy/20 pointer-events-none mix-blend-multiply" />
      </section>
    </PublicLayout>
  );
}
