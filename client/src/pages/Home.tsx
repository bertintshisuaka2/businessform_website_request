import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { FileText, Palette, Users, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { user, loading, error, isAuthenticated, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "fr" : "en");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Black Header with Yellow Text */}
      <header className="bg-black border-b border-yellow-500/20">
        <div className="container flex h-24 items-center justify-center">
          {/* Center: Owner Photo */}
          <div className="flex justify-center">
            <img 
              src="/owner-photo.png" 
              alt="Owner" 
              className="h-20 w-20 rounded-full object-cover border-2 border-yellow-500"
            />
          </div>
        </div>
        
        {/* Company Info and Admin Login */}
        <div className="container pb-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              {/* Empty space for balance */}
            </div>
            <div className="flex-1 text-center">
              <h1 className="text-xl font-bold text-yellow-500">{t("company.name")}</h1>
              <p className="text-sm text-yellow-400/80">{t("company.tagline")}</p>
            </div>
            <div className="flex-1 flex items-center gap-4 justify-end">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={toggleLanguage}
                className="text-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/10"
              >
                {language === "en" ? "FR" : "EN"}
              </Button>
              <Link href="/admin/login">
                <Button variant="outline" size="sm" className="text-yellow-500 border-yellow-500 hover:bg-yellow-500 hover:text-black">
                  {t("admin.login")}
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
              {t("hero.title")}
            </h2>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 mb-8">
              <p className="text-lg italic text-white/90 mb-2">
                "{t("hero.quote")}"
              </p>
              <p className="text-sm font-medium text-white">— {t("hero.author")}</p>
            </div>
            <p className="text-lg text-white/90 leading-relaxed">
              {t("hero.description")}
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
                {t("hero.cta")}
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
            <div className="bg-white border border-blue-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/easy-process.jpg" 
                  alt="Easy Process" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t("feature.easy.title")}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {t("feature.easy.description")}
                </p>
              </div>
            </div>

            {/* Custom Design */}
            <div className="bg-white border border-blue-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/custom-design.jpg" 
                  alt="Custom Design" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t("feature.custom.title")}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {t("feature.custom.description")}
                </p>
              </div>
            </div>

            {/* Reach More Customers */}
            <div className="bg-white border border-blue-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/reach-customers.jpg" 
                  alt="Reach More Customers" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t("feature.reach.title")}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {t("feature.reach.description")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section - White */}
      <section className="py-16 bg-white">
        <div className="container">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">{t("included.title")}</h3>
          <div className="max-w-3xl mx-auto bg-blue-50 border border-blue-200 rounded-lg p-8 shadow-sm">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">{t("included.home")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">{t("included.about")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">{t("included.hours")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">{t("included.products")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">{t("included.events")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">{t("included.contact")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800">{t("included.mobile")}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Our Workspace Section - Image */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-6">{t("workspace.title")}</h3>
            <p className="text-center text-gray-700 mb-10 max-w-2xl mx-auto">
              {t("workspace.description")}
            </p>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="/business-office.jpg" 
                alt="Modern business workspace" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-gray-50 mt-auto">
        <div className="container text-center">
          <p className="text-sm text-gray-600">
            {t("footer.copyright")}
          </p>
        </div>
      </footer>
    </div>
  );
}
