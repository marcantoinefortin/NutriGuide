import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Mail, Phone, MessageCircle, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

const FAQ_ITEMS = [
  {
    question: "Comment fonctionne la comparaison des prix ?",
    answer: "Notre système analyse en temps réel les prix de toutes les grandes chaînes d'épiceries du Québec. Nous comparons les produits équivalents et vous présentons les meilleures options en fonction de vos préférences alimentaires et de votre budget."
  },
  {
    question: "À quelle fréquence les prix sont-ils mis à jour ?",
    answer: "Les prix sont mis à jour quotidiennement pour vous garantir les informations les plus précises. Certaines promotions sont mises à jour en temps réel."
  },
  {
    question: "Puis-je annuler mon abonnement à tout moment ?",
    answer: "Oui, absolument ! Vous pouvez annuler votre abonnement à tout moment sans frais ni pénalité. Votre accès restera actif jusqu'à la fin de votre période de facturation."
  },
  {
    question: "Quelles épiceries sont incluses dans la comparaison ?",
    answer: "Nous comparons les prix de IGA, Metro, Maxi, Super C, Provigo, Walmart et plusieurs autres épiceries. Notre réseau s'étend à travers tout le Québec."
  },
  {
    question: "Comment gérez-vous les allergies et intolérances ?",
    answer: "Vous pouvez configurer vos allergies et intolérances dans votre profil. Notre système filtrera automatiquement tous les produits qui contiennent ces allergènes et ne vous proposera que des alternatives sûres."
  },
  {
    question: "Puis-je partager mon compte avec ma famille ?",
    answer: "Oui ! Le forfait Famille permet de créer plusieurs profils pour chaque membre de votre famille, chacun avec ses propres préférences alimentaires."
  },
  {
    question: "Les économies affichées sont-elles réelles ?",
    answer: "Absolument ! Nous calculons les économies en comparant le panier total chez chaque épicerie. Les montants affichés représentent les économies réelles que vous réaliseriez en choisissant l'option la moins chère."
  },
  {
    question: "Puis-je imprimer ma liste d'épicerie ?",
    answer: "Oui, vous pouvez imprimer votre liste d'épicerie ou l'exporter en PDF. Vous pouvez également la recevoir par email ou l'ajouter à votre application de notes préférée."
  }
];

export function Support() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Centre d'assistance
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous sommes là pour vous aider. Consultez notre FAQ ou contactez-nous directement.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle>Email</CardTitle>
                <CardDescription>Réponse sous 24h</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-600 font-semibold">contact@nutriguide.ca</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle>Téléphone</CardTitle>
                <CardDescription>Lun-Ven 9h-17h</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-600 font-semibold">1-800-NUTRI-01</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle>Chat en direct</CardTitle>
                <CardDescription>Disponible maintenant</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Démarrer le chat
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <HelpCircle className="w-8 h-8 text-emerald-600" />
              <h2 className="text-3xl font-bold text-gray-900">
                Questions fréquentes
              </h2>
            </div>

            <div className="space-y-4">
              {FAQ_ITEMS.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-4">
                      {item.question}
                    </span>
                    {expandedFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFAQ === index && (
                    <div className="px-6 pb-6 text-gray-700">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Envoyez-nous un message
            </h2>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Message envoyé !
                </h3>
                <p className="text-gray-700">
                  Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-8 space-y-6">
                <div>
                  <Label htmlFor="name">Nom complet</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Adresse email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Sujet</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                >
                  Envoyer le message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
