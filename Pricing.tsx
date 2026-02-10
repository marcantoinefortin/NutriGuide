import { Link } from "react-router";
import { Check } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export function Pricing() {
  const plans = [
    {
      name: "Gratuit",
      price: "0",
      description: "Pour découvrir NutriGuide",
      features: [
        "Comparaison de base des prix",
        "3 listes par mois",
        "Accès aux épiceries principales",
        "Support par email"
      ],
      buttonText: "Commencer gratuitement",
      buttonVariant: "outline" as const
    },
    {
      name: "Famille",
      price: "9.99",
      description: "Pour les familles économes",
      features: [
        "Comparaison illimitée des prix",
        "Listes d'épicerie illimitées",
        "Toutes les épiceries incluses",
        "Gestion des allergies et intolérances",
        "Plans de repas hebdomadaires",
        "Support prioritaire",
        "Notifications des promotions"
      ],
      buttonText: "Choisir Famille",
      buttonVariant: "primary" as const,
      popular: true
    },
    {
      name: "Premium",
      price: "19.99",
      description: "Pour les gourmets organisés",
      features: [
        "Tout du forfait Famille",
        "Suggestions de recettes personnalisées",
        "Analyse nutritionnelle complète",
        "Livraison à domicile intégrée",
        "Planification mensuelle des repas",
        "Conseils nutritionnels personnalisés",
        "Support 24/7",
        "Accès anticipé aux nouvelles fonctionnalités"
      ],
      buttonText: "Choisir Premium",
      buttonVariant: "outline" as const
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Nos forfaits
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choisissez le forfait qui correspond à vos besoins et commencez à économiser dès aujourd'hui.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-xl p-8 border-2 ${
                  plan.popular ? 'border-emerald-600 shadow-xl scale-105' : 'border-gray-200 shadow-sm'
                } relative`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Plus populaire
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">$ / mois</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/service"
                  className={`w-full block text-center py-3 rounded-lg font-semibold transition-colors ${
                    plan.buttonVariant === 'primary'
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-white text-emerald-600 border-2 border-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-600 mb-4">
              Tous les forfaits incluent une période d'essai de 14 jours sans engagement.
            </p>
            <Link to="/assistance" className="text-emerald-600 hover:text-emerald-700 font-semibold">
              Des questions ? Contactez notre équipe →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
