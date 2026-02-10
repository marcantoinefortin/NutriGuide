import { Link } from "react-router";
import { ShoppingCart, DollarSign, Users, Heart, TrendingDown, Sparkles } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              NutriGuide
            </h1>
            <p className="text-2xl md:text-3xl text-emerald-600 mb-8">
              Bien manger n'a jamais été aussi simple.
            </p>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Comparez automatiquement les prix de toutes les épiceries et trouvez les meilleures offres 
              adaptées à vos besoins nutritionnels et votre budget.
            </p>
            <div className="flex gap-4 justify-center">
              <Link 
                to="/service" 
                className="bg-emerald-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-emerald-700 transition-colors"
              >
                Commencer gratuitement
              </Link>
              <Link 
                to="/forfaits" 
                className="bg-white text-emerald-600 border-2 border-emerald-600 px-8 py-4 rounded-lg text-lg hover:bg-emerald-50 transition-colors"
              >
                Voir les forfaits
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Pourquoi choisir NutriGuide ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <TrendingDown className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Économisez jusqu'à 40%
              </h3>
              <p className="text-gray-600">
                Notre algorithme compare automatiquement les prix de toutes les épiceries pour vous faire économiser sur chaque achat.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Adapté à vos besoins
              </h3>
              <p className="text-gray-600">
                Configurez vos préférences alimentaires, allergies et intolérances pour des recommandations personnalisées.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Simple et rapide
              </h3>
              <p className="text-gray-600">
                En quelques clics, obtenez votre liste d'épicerie optimisée avec les meilleurs prix du marché.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Comment ça fonctionne ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Configurez vos préférences
              </h3>
              <p className="text-gray-600">
                Indiquez le nombre de personnes, les diètes et les allergies.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Sélectionnez vos produits
              </h3>
              <p className="text-gray-600">
                Choisissez vos produits préférés ou laissez-nous vous suggérer.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Comparez les prix
              </h3>
              <p className="text-gray-600">
                Notre système analyse les prix de toutes les épiceries en temps réel.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Économisez !
              </h3>
              <p className="text-gray-600">
                Recevez votre liste optimisée et faites vos courses au meilleur prix.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Prêt à économiser sur vos courses ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Rejoignez des milliers de familles qui économisent chaque semaine avec NutriGuide.
          </p>
          <Link 
            to="/service" 
            className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-emerald-700 transition-colors"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
