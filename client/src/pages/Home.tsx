import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { FileText, Palette, Users, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Black Header with Yellow Text */}
      <header className="bg-black border-b border-yellow-500/20">
        <div className="container flex h-24 items-center justify-between">
          {/* Left: University of Phoenix Logo */}
          <div className="flex-1 flex justify-start">
            <img 
              src="/uophoenix-logo.png" 
              alt="University of Phoenix" 
              className="h-16 object-contain"
            />
          </div>
          
          {/* Center: Owner Photo */}
          <div className="flex-1 flex justify-center">
            <img 
              src="/owner-photo.png" 
              alt="Owner" 
              className="h-20 w-20 rounded-full object-cover border-2 border-yellow-500"
            />
          </div>
          
          {/* Right: Georgia Tech Logo */}
          <div className="flex-1 flex justify-end items-center gap-4">
            <img 
              src="/gatech-logo.png" 
              alt="Georgia Tech" 
              className="h-16 object-contain"
            />
          </div>
        </div>
        
        {/* Company Info and Admin Login */}
        <div className="container pb-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-yellow-500">Divalaser Software Solutions</h1>
              <p className="text-sm text-yellow-400/80">Building Excellence in Digital Solutions</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/10">
                FR
              </Button>
              <Link href="/admin/login">
                <Button variant="outline" size="sm" className="text-yellow-500 border-yellow-500 hover:bg-yellow-500 hover:text-black">
                  Admin Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Blue Background */}
      <section className="py-16 md:py-24 bg-blue-600">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Build Your Business's Digital Presence
            </h2>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 mb-8">
              <p className="text-lg italic text-white/90 mb-2">
                "Success in business requires training and discipline and hard work. But if you're not frightened by these things, the opportunities are just as great today as they ever were."
              </p>
              <p className="text-sm font-medium text-white">— David Rockefeller</p>
            </div>
            <p className="text-lg text-white/90 leading-relaxed">
              Let us help you create a beautiful, functional website that serves your customers and expands your market reach globally.
            </p>
          </div>

          {/* Team Image */}
          <div className="max-w-3xl mx-auto mb-12">
            <img 
              src="/team.jpg" 
              alt="Divalaser Software Solutions Team" 
              className="w-full rounded-lg shadow-2xl"
            />
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Link href="/form">
              <Button size="lg" className="text-lg px-8 py-6 h-auto bg-yellow-500 text-black hover:bg-yellow-400">
                Get Started - Request Your Website
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section - Light Blue */}
      <section className="py-16 bg-blue-50">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Easy Process */}
            <div className="bg-white border border-blue-200 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Easy Process</h3>
              <p className="text-gray-600 leading-relaxed">
                Simply fill out our comprehensive form with your business's information and requirements.
              </p>
            </div>

            {/* Custom Design */}
            <div className="bg-white border border-blue-200 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Palette className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Custom Design</h3>
              <p className="text-gray-600 leading-relaxed">
                We'll create a unique website that reflects your business's mission, vision, and brand.
              </p>
            </div>

            {/* Reach More Customers */}
            <div className="bg-white border border-blue-200 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Reach More Customers</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with your customers and attract new clients with an engaging online presence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section - White */}
      <section className="py-16 bg-white">
        <div className="container">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">What's Included</h3>
          <div className="max-w-3xl mx-auto bg-blue-50 border border-blue-200 rounded-lg p-8 shadow-sm">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">Home page with welcoming design and clear navigation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">About page with mission, vision, and company history</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">Business hours, location, and contact information</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">Products and services showcase</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">Events calendar and blog capabilities</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">Contact form and online payment integration</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">Mobile-responsive design for all devices</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-gray-50 mt-auto">
        <div className="container text-center">
          <p className="text-sm text-gray-600">
            © 2025 Divalaser Software Solutions. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
