import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect } from "react";

export default function SubmissionSuccess() {
  const { t } = useLanguage();

  useEffect(() => {
    // Confetti effect or celebration animation could be added here
    const timer = setTimeout(() => {
      // Auto redirect after 5 seconds
      window.location.href = "/";
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl text-center">
        <CardHeader className="space-y-6 pb-8">
          <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <CardTitle className="text-4xl md:text-5xl font-bold text-green-600">
            Congratulations!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pb-8">
          <div className="space-y-4">
            <p className="text-xl md:text-2xl font-semibold text-gray-800">
              Your submission has been received successfully!
            </p>
            <p className="text-lg text-gray-600">
              Thank you for choosing Divalaser Software Solutions. Our team will review your request and get back to you shortly with a custom quote for your business website.
            </p>
            <p className="text-md text-gray-500">
              You will be redirected to the home page in a few seconds...
            </p>
          </div>
          
          <div className="pt-6">
            <Link href="/">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                Return to Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
