import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Star, ThumbsUp } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";

interface Review {
  id: string;
  name: string;
  initials: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
  location: string;
}

const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Marie Tremblay',
    initials: 'MT',
    rating: 5,
    date: '5 février 2026',
    comment: "NutriGuide a complètement transformé ma façon de faire l'épicerie ! J'économise en moyenne 50$ par semaine et je mange mieux. L'interface est simple et les suggestions sont toujours pertinentes.",
    helpful: 24,
    location: 'Montréal, QC'
  },
  {
    id: '2',
    name: 'Jean-François Gagnon',
    initials: 'JG',
    rating: 5,
    date: '2 février 2026',
    comment: "En tant que père de 3 enfants, ce service est une bouée de sauvetage. La gestion des allergies alimentaires est excellente et les comparaisons de prix sont précises. Je recommande fortement !",
    helpful: 18,
    location: 'Québec, QC'
  },
  {
    id: '3',
    name: 'Sophie Leblanc',
    initials: 'SL',
    rating: 4,
    date: '30 janvier 2026',
    comment: "Très bon service ! Les économies sont réelles et appréciables. Seul petit bémol : j'aimerais voir plus d'épiceries locales dans les comparaisons. Mais dans l'ensemble, je suis très satisfaite.",
    helpful: 12,
    location: 'Laval, QC'
  },
  {
    id: '4',
    name: 'Marc Dumont',
    initials: 'MD',
    rating: 5,
    date: '28 janvier 2026',
    comment: "Excellent outil pour suivre un régime végétarien tout en respectant mon budget. Les suggestions de recettes sont un plus appréciable. Bravo à l'équipe !",
    helpful: 15,
    location: 'Sherbrooke, QC'
  },
  {
    id: '5',
    name: 'Isabelle Roy',
    initials: 'IR',
    rating: 5,
    date: '25 janvier 2026',
    comment: "Je suis nutritionniste et je recommande NutriGuide à mes clients. C'est un excellent moyen de bien manger sans se ruiner. Les fonctionnalités d'analyse nutritionnelle sont très utiles.",
    helpful: 31,
    location: 'Gatineau, QC'
  },
  {
    id: '6',
    name: 'Patrick Fortin',
    initials: 'PF',
    rating: 4,
    date: '22 janvier 2026',
    comment: "Super service ! J'apprécie particulièrement la comparaison en temps réel. Quelques bugs mineurs sur l'application mobile, mais rien de majeur. Les économies valent vraiment le coup.",
    helpful: 9,
    location: 'Trois-Rivières, QC'
  }
];

export function Reviews() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [reviews, setReviews] = useState(REVIEWS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: String(reviews.length + 1),
      name: formData.name,
      initials: formData.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      rating: formData.rating,
      date: 'Aujourd\'hui',
      comment: formData.comment,
      helpful: 0,
      location: 'Québec, QC'
    };
    setReviews([newReview, ...reviews]);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', rating: 5, comment: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleHelpful = (id: string) => {
    setReviews(reviews.map(review => 
      review.id === id 
        ? { ...review, helpful: review.helpful + 1 }
        : review
    ));
  };

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => 
    reviews.filter(r => r.rating === rating).length
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Avis de nos clients
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez ce que nos utilisateurs pensent de NutriGuide
            </p>
          </div>

          {/* Rating Overview */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-center md:text-left">
                <div className="text-6xl font-bold text-gray-900 mb-2">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 ${
                        star <= Math.round(averageRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-600">
                  Basé sur {reviews.length} avis
                </p>
              </div>

              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((rating, index) => (
                  <div key={rating} className="flex items-center gap-4">
                    <div className="flex items-center gap-1 w-24">
                      <span className="text-sm text-gray-700">{rating}</span>
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    </div>
                    <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-yellow-400 h-full"
                        style={{ width: `${(ratingCounts[index] / reviews.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">
                      {ratingCounts[index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Tous les avis
              </h2>
              
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback className="bg-emerald-100 text-emerald-700">
                            {review.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{review.name}</CardTitle>
                          <CardDescription>{review.location}</CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{review.comment}</p>
                    <button
                      onClick={() => handleHelpful(review.id)}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      Utile ({review.helpful})
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Review Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Laissez votre avis
                </h2>

                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center">
                    <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Star className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Merci pour votre avis !
                    </h3>
                    <p className="text-sm text-gray-700">
                      Votre avis a été publié avec succès.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                    <div>
                      <Label htmlFor="review-name">Nom</Label>
                      <Input
                        id="review-name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="review-email">Email</Label>
                      <Input
                        id="review-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label>Note</Label>
                      <div className="flex gap-2 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setFormData({ ...formData, rating: star })}
                            className="focus:outline-none"
                          >
                            <Star
                              className={`w-8 h-8 cursor-pointer transition-colors ${
                                star <= formData.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300 hover:text-yellow-400'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="review-comment">Votre avis</Label>
                      <Textarea
                        id="review-comment"
                        value={formData.comment}
                        onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                        required
                        rows={5}
                        className="mt-2"
                        placeholder="Partagez votre expérience avec NutriGuide..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700"
                    >
                      Publier l'avis
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
