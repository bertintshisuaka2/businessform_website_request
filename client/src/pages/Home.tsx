import { Button } from "@/components/ui/button";
import { FileText, Palette, Users, CheckCircle2 } from "lucide-react";
import { APP_LOGO } from "@/const";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-accent/5">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={APP_LOGO} alt="Divalaser Software Solutions" className="h-10 w-10 rounded-full" />
            <div>
              <h1 className="text-lg font-semibold text-foreground">Divalaser Software Solutions</h1>
              <p className="text-xs text-muted-foreground">Building Excellence in Digital Solutions</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">FR</Button>
            <Button variant="outline" size="sm">Admin Login</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-accent/10">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Build Your Business's Digital Presence
            </h2>
            <div className="bg-card border border-border rounded-lg p-6 mb-8 shadow-sm">
              <p className="text-lg italic text-muted-foreground mb-2">
                "Success in business requires training and discipline and hard work. But if you're not frightened by these things, the opportunities are just as great today as they ever were."
              </p>
              <p className="text-sm font-medium text-foreground">— David Rockefeller</p>
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Let us help you create a beautiful, functional website that serves your customers and expands your market reach globally.
            </p>
          </div>

          {/* Team Image */}
          <div className="max-w-3xl mx-auto mb-12">
            <img 
              src="/team.jpg" 
              alt="Divalaser Software Solutions Team" 
              className="w-full rounded-lg shadow-xl"
            />
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Button size="lg" className="text-lg px-8 py-6 h-auto">
              Get Started - Request Your Website
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Easy Process */}
            <div className="bg-card border border-border rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Easy Process</h3>
              <p className="text-muted-foreground leading-relaxed">
                Simply fill out our comprehensive form with your business's information and requirements.
              </p>
            </div>

            {/* Custom Design */}
            <div className="bg-card border border-border rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                <Palette className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Custom Design</h3>
              <p className="text-muted-foreground leading-relaxed">
                We'll create a unique website that reflects your business's mission, vision, and brand.
              </p>
            </div>

            {/* Reach More Customers */}
            <div className="bg-card border border-border rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Reach More Customers</h3>
              <p className="text-muted-foreground leading-relaxed">
                Connect with your customers and attract new clients with an engaging online presence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-16 bg-accent/5">
        <div className="container">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">What's Included</h3>
          <div className="max-w-3xl mx-auto bg-card border border-border rounded-lg p-8 shadow-sm">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-card-foreground">Home page with welcoming design and clear navigation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-card-foreground">About page with mission, vision, and company history</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-card-foreground">Business hours, location, and contact information</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-card-foreground">Products and services showcase</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-card-foreground">Events calendar and blog capabilities</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-card-foreground">Contact form and online payment integration</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-card-foreground">Mobile-responsive design for all devices</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-background mt-auto">
        <div className="container text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Divalaser Software Solutions. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
