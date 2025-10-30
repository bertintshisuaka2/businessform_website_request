import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    "company.name": "Divalaser Software Solutions",
    "company.tagline": "Building Excellence in Digital Solutions",
    "admin.login": "Admin Login",
    
    // Hero
    "hero.title": "Build Your Business's Digital Presence",
    "hero.quote": "Success in business requires training and discipline and hard work. But if you're not frightened by these things, the opportunities are just as great today as they ever were.",
    "hero.author": "David Rockefeller",
    "hero.description": "Let us help you create a beautiful, functional website that serves your customers and expands your market reach globally.",
    "hero.cta": "Get Started - Request Your Website",
    
    // Features
    "feature.easy.title": "Easy Process",
    "feature.easy.description": "Simply fill out our comprehensive form with your business's information and requirements.",
    "feature.custom.title": "Custom Design",
    "feature.custom.description": "We'll create a unique website that reflects your business's mission, vision, and brand.",
    "feature.reach.title": "Reach More Customers",
    "feature.reach.description": "Connect with your customers and attract new clients with an engaging online presence.",
    
    // What's Included
    "included.title": "What's Included",
    "included.home": "Home page with welcoming design and clear navigation",
    "included.about": "About page with mission, vision, and company history",
    "included.hours": "Business hours, location, and contact information",
    "included.products": "Products and services showcase",
    "included.events": "Events calendar and blog capabilities",
    "included.contact": "Contact form and online payment integration",
    "included.mobile": "Mobile-responsive design for all devices",
    
    // Workspace
    "workspace.title": "Our Modern Workspace",
    "workspace.description": "Experience the environment where innovation meets collaboration. Our team works in a state-of-the-art facility designed to foster creativity and deliver exceptional results for your business.",
    
    // Footer
    "footer.copyright": "© 2025 Divalaser Software Solutions. All rights reserved.",
    
    // Form
    "form.title": "Website Request Form",
    "form.description": "Fill out the information below and we'll get back to you with a custom quote for your business website.",
    "form.businessName": "Business Name",
    "form.contactName": "Contact Name",
    "form.email": "Email Address",
    "form.phone": "Phone Number",
    "form.website": "Current Website (if any)",
    "form.businessDescription": "Business Description",
    "form.requirements": "Website Requirements",
    "form.submit": "Submit Request",
    "form.submitting": "Submitting...",
    "form.cancel": "Cancel",
    "form.success": "Your request has been submitted successfully!",
    "form.error": "Submission failed",
    
    // Admin
    "admin.dashboard": "Admin Dashboard",
    "admin.logout": "Logout",
    "admin.submissions": "Customer Submissions",
    "admin.submissions.description": "View and manage all website request submissions",
    "admin.loading": "Loading...",
    "admin.noSubmissions": "No submissions yet",
    "admin.date": "Date",
    "admin.businessName": "Business Name",
    "admin.contactName": "Contact Name",
    "admin.email": "Email",
    "admin.phone": "Phone",
    "admin.description": "Description",
    "admin.status": "Status",
    "admin.actions": "Actions",
    "admin.deleteConfirm": "Are you sure you want to delete this submission?",
    "admin.deleteSuccess": "Submission deleted successfully",
    "admin.deleteError": "Delete failed",
    "admin.logoutSuccess": "Logged out successfully",
    
    // Status
    "status.pending": "Pending",
    "status.in_progress": "In Progress",
    "status.completed": "Completed",
    
    // Admin Login
    "login.title": "Admin Login",
    "login.description": "Enter your 4-digit PIN to access the admin dashboard",
    "login.pin": "PIN Code",
    "login.pinPlaceholder": "Enter 4-digit PIN",
    "login.login": "Login",
    "login.backHome": "Back to Home",
    "login.success": "Login successful!",
    "login.error": "Invalid PIN. Please try again.",
  },
  fr: {
    // Header
    "company.name": "Divalaser Solutions Logicielles",
    "company.tagline": "Construire l'Excellence dans les Solutions Numériques",
    "admin.login": "Connexion Admin",
    
    // Hero
    "hero.title": "Construisez la Présence Numérique de Votre Entreprise",
    "hero.quote": "Le succès en affaires nécessite de la formation, de la discipline et du travail acharné. Mais si vous n'êtes pas effrayé par ces choses, les opportunités sont aussi grandes aujourd'hui qu'elles ne l'ont jamais été.",
    "hero.author": "David Rockefeller",
    "hero.description": "Laissez-nous vous aider à créer un site web beau et fonctionnel qui sert vos clients et élargit votre portée de marché à l'échelle mondiale.",
    "hero.cta": "Commencer - Demander Votre Site Web",
    
    // Features
    "feature.easy.title": "Processus Facile",
    "feature.easy.description": "Remplissez simplement notre formulaire complet avec les informations et les exigences de votre entreprise.",
    "feature.custom.title": "Design Personnalisé",
    "feature.custom.description": "Nous créerons un site web unique qui reflète la mission, la vision et la marque de votre entreprise.",
    "feature.reach.title": "Atteindre Plus de Clients",
    "feature.reach.description": "Connectez-vous avec vos clients et attirez de nouveaux clients avec une présence en ligne engageante.",
    
    // What's Included
    "included.title": "Ce Qui Est Inclus",
    "included.home": "Page d'accueil avec design accueillant et navigation claire",
    "included.about": "Page à propos avec mission, vision et histoire de l'entreprise",
    "included.hours": "Heures d'ouverture, emplacement et coordonnées",
    "included.products": "Présentation des produits et services",
    "included.events": "Calendrier d'événements et capacités de blog",
    "included.contact": "Formulaire de contact et intégration de paiement en ligne",
    "included.mobile": "Design réactif pour tous les appareils",
    
    // Espace de travail
    "workspace.title": "Notre Espace de Travail Moderne",
    "workspace.description": "Découvrez l'environnement où l'innovation rencontre la collaboration. Notre équipe travaille dans des installations de pointe conçues pour favoriser la créativité et offrir des résultats exceptionnels pour votre entreprise.",
    
    // Footer
    "footer.copyright": "© 2025 Divalaser Solutions Logicielles. Tous droits réservés.",
    
    // Form
    "form.title": "Formulaire de Demande de Site Web",
    "form.description": "Remplissez les informations ci-dessous et nous vous répondrons avec un devis personnalisé pour votre site web d'entreprise.",
    "form.businessName": "Nom de l'Entreprise",
    "form.contactName": "Nom du Contact",
    "form.email": "Adresse Email",
    "form.phone": "Numéro de Téléphone",
    "form.website": "Site Web Actuel (si disponible)",
    "form.businessDescription": "Description de l'Entreprise",
    "form.requirements": "Exigences du Site Web",
    "form.submit": "Soumettre la Demande",
    "form.submitting": "Envoi en cours...",
    "form.cancel": "Annuler",
    "form.success": "Votre demande a été soumise avec succès!",
    "form.error": "Échec de la soumission",
    
    // Admin
    "admin.dashboard": "Tableau de Bord Admin",
    "admin.logout": "Déconnexion",
    "admin.submissions": "Soumissions de Clients",
    "admin.submissions.description": "Voir et gérer toutes les soumissions de demandes de sites web",
    "admin.loading": "Chargement...",
    "admin.noSubmissions": "Aucune soumission pour le moment",
    "admin.date": "Date",
    "admin.businessName": "Nom de l'Entreprise",
    "admin.contactName": "Nom du Contact",
    "admin.email": "Email",
    "admin.phone": "Téléphone",
    "admin.description": "Description",
    "admin.status": "Statut",
    "admin.actions": "Actions",
    "admin.deleteConfirm": "Êtes-vous sûr de vouloir supprimer cette soumission?",
    "admin.deleteSuccess": "Soumission supprimée avec succès",
    "admin.deleteError": "Échec de la suppression",
    "admin.logoutSuccess": "Déconnexion réussie",
    
    // Status
    "status.pending": "En Attente",
    "status.in_progress": "En Cours",
    "status.completed": "Terminé",
    
    // Admin Login
    "login.title": "Connexion Admin",
    "login.description": "Entrez votre code PIN à 4 chiffres pour accéder au tableau de bord admin",
    "login.pin": "Code PIN",
    "login.pinPlaceholder": "Entrez le code PIN à 4 chiffres",
    "login.login": "Connexion",
    "login.backHome": "Retour à l'Accueil",
    "login.success": "Connexion réussie!",
    "login.error": "PIN invalide. Veuillez réessayer.",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved === "fr" ? "fr" : "en") as Language;
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
