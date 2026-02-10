import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ChevronLeft, ChevronRight, Users, Utensils, AlertCircle, Heart, ShoppingCart, DollarSign, Apple, Wheat, Beef, Droplets, Info } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";

interface Person {
  id: string;
  type: 'adulte' | 'adolescent' | 'enfant';
  age: string;
  poids: string;
}

interface Preferences {
  numPeople: number;
  people: Person[];
  diet: string;
  allergies: string[];
  intolerances: string[];
  preferredProducts: string[];
}

const ALLERGIES_OPTIONS = [
  "Arachides",
  "Noix",
  "Lait",
  "Œufs",
  "Soja",
  "Blé",
  "Poisson",
  "Fruits de mer",
  "Sésame"
];

const INTOLERANCES_OPTIONS = [
  "Lactose",
  "Gluten",
  "Fructose",
  "Histamine",
  "Fodmap"
];

const DIET_OPTIONS = [
  { value: "omnivore", label: "Omnivore" },
  { value: "vegetarien", label: "Végétarien" },
  { value: "vegetalien", label: "Végétalien / Vegan" },
  { value: "pescetarien", label: "Pescétarien" },
  { value: "sans-gluten", label: "Sans gluten" },
  { value: "cetogene", label: "Cétogène" },
  { value: "paleo", label: "Paléo" }
];

// Mock data for grocery stores based on Canadian Food Guide
const generateGroceryList = (numPeople: number, diet: string) => {
  // Base portions per person per week according to Canadian Food Guide
  const basePortions = {
    vegetables: 7 * 5, // 5 portions per day
    fruits: 7 * 3, // 3 portions per day
    wholegrains: 7 * 3, // 3 portions per day
    proteins: 7 * 2 // 2 portions per day
  };

  // Adjust for number of people
  const portions = {
    vegetables: basePortions.vegetables * numPeople,
    fruits: basePortions.fruits * numPeople,
    wholegrains: basePortions.wholegrains * numPeople,
    proteins: basePortions.proteins * numPeople
  };

  // Items categorized by Canadian Food Guide
  const items = [
    // Légumes (50% de l'assiette selon Guide alimentaire canadien)
    { name: "Brocoli frais (3 têtes)", price: [5.97, 6.47, 5.47, 5.27], category: "vegetables" },
    { name: "Carottes (2kg)", price: [4.99, 5.49, 4.49, 4.29], category: "vegetables" },
    { name: "Épinards frais (paquet)", price: [3.99, 4.29, 3.79, 3.59], category: "vegetables" },
    { name: "Poivrons mélangés (3)", price: [5.49, 5.99, 4.99, 4.79], category: "vegetables" },
    { name: "Tomates (1kg)", price: [3.49, 3.79, 3.19, 2.99], category: "vegetables" },
    { name: "Laitue romaine", price: [2.99, 3.29, 2.79, 2.59], category: "vegetables" },
    { name: "Concombre (2)", price: [2.49, 2.79, 2.29, 2.09], category: "vegetables" },
    { name: "Chou-fleur", price: [4.49, 4.99, 4.29, 3.99], category: "vegetables" },
    
    // Fruits (selon Guide alimentaire canadien)
    { name: "Pommes (2kg)", price: [5.99, 6.49, 5.49, 5.29], category: "fruits" },
    { name: "Bananes (2kg)", price: [2.99, 3.29, 2.79, 2.59], category: "fruits" },
    { name: "Oranges (2kg)", price: [4.99, 5.49, 4.49, 4.29], category: "fruits" },
    { name: "Fraises (paquet)", price: [3.99, 4.49, 3.79, 3.59], category: "fruits" },
    { name: "Bleuets (paquet)", price: [4.49, 4.99, 4.29, 3.99], category: "fruits" },
    { name: "Raisins (1kg)", price: [5.49, 5.99, 5.29, 4.99], category: "fruits" },
    
    // Aliments à grains entiers (25% de l'assiette)
    { name: "Pain 100% grains entiers", price: [3.99, 4.29, 3.49, 3.29], category: "wholegrains" },
    { name: "Riz brun (2kg)", price: [8.99, 9.49, 7.99, 7.49], category: "wholegrains" },
    { name: "Quinoa (1kg)", price: [9.99, 10.49, 9.49, 8.99], category: "wholegrains" },
    { name: "Avoine (1kg)", price: [5.49, 5.99, 4.99, 4.79], category: "wholegrains" },
    { name: "Pâtes grains entiers (1kg)", price: [4.99, 5.49, 4.49, 4.29], category: "wholegrains" },
    
    // Aliments protéinés (25% de l'assiette)
    ...(diet !== "vegetalien" ? [
      { name: diet === "vegetarien" ? "Tofu ferme (400g)" : "Poulet (1.5kg)", 
        price: diet === "vegetarien" ? [3.99, 4.29, 3.79, 3.59] : [14.99, 15.99, 13.99, 13.49], 
        category: "proteins" },
      { name: diet === "vegetarien" ? "Fromage faible en gras (500g)" : "Saumon frais (500g)", 
        price: diet === "vegetarien" ? [7.99, 8.49, 7.49, 7.29] : [12.99, 13.99, 11.99, 11.49], 
        category: "proteins" },
    ] : []),
    { name: "Lentilles sèches (900g)", price: [3.99, 4.29, 3.79, 3.59], category: "proteins" },
    { name: "Pois chiches en conserve (3x540ml)", price: [4.99, 5.49, 4.49, 4.29], category: "proteins" },
    { name: "Tofu ferme (800g)", price: [5.99, 6.49, 5.49, 5.29], category: "proteins" },
    { name: "Beurre d'arachide naturel (1kg)", price: [7.99, 8.49, 7.49, 7.29], category: "proteins" },
    { name: "Œufs (2 douzaines)", price: [9.98, 10.58, 8.98, 8.58], category: "proteins" },
    { name: "Yogourt grec nature (1kg)", price: [6.99, 7.49, 6.49, 6.29], category: "proteins" },
    
    // Eau et boissons saines
    { name: "Lait écrémé ou 1% (4L)", price: [7.98, 8.58, 7.38, 7.18], category: "dairy" },
    { name: "Boisson de soya enrichie (2L)", price: [4.99, 5.49, 4.49, 4.29], category: "dairy" },
  ];

  const stores = ["IGA", "Metro", "Maxi", "Super C"];
  
  return stores.map((storeName, storeIndex) => {
    const storeItems = items.map(item => ({
      name: item.name,
      price: item.price[storeIndex],
      category: item.category
    }));
    
    const total = storeItems.reduce((sum, item) => sum + item.price, 0);
    const baseTotal = items.reduce((sum, item) => sum + item.price[0], 0);
    
    return {
      name: storeName,
      total: parseFloat(total.toFixed(2)),
      savings: parseFloat((baseTotal - total).toFixed(2)),
      items: storeItems,
      portions
    };
  });
};

export function Service() {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<Preferences>({
    numPeople: 1,
    people: [{ id: '1', type: 'adulte', age: '', poids: '' }],
    diet: '',
    allergies: [],
    intolerances: [],
    preferredProducts: []
  });

  const handleNumPeopleChange = (value: number) => {
    const newPeople = Array.from({ length: value }, (_, i) => 
      preferences.people[i] || {
        id: String(i + 1),
        type: 'adulte' as const,
        age: '',
        poids: ''
      }
    );
    setPreferences({ ...preferences, numPeople: value, people: newPeople });
  };

  const updatePerson = (id: string, field: keyof Person, value: string) => {
    setPreferences({
      ...preferences,
      people: preferences.people.map(p => 
        p.id === id ? { ...p, [field]: value } : p
      )
    });
  };

  const toggleAllergy = (allergy: string) => {
    setPreferences({
      ...preferences,
      allergies: preferences.allergies.includes(allergy)
        ? preferences.allergies.filter(a => a !== allergy)
        : [...preferences.allergies, allergy]
    });
  };

  const toggleIntolerance = (intolerance: string) => {
    setPreferences({
      ...preferences,
      intolerances: preferences.intolerances.includes(intolerance)
        ? preferences.intolerances.filter(i => i !== intolerance)
        : [...preferences.intolerances, intolerance]
    });
  };

  const nextStep = () => setStep(Math.min(step + 1, 5));
  const prevStep = () => setStep(Math.max(step - 1, 1));

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="numPeople">Nombre de personnes</Label>
              <Input
                id="numPeople"
                type="number"
                min="1"
                max="10"
                value={preferences.numPeople}
                onChange={(e) => handleNumPeopleChange(parseInt(e.target.value) || 1)}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="diet">Type de diète</Label>
              <Select value={preferences.diet} onValueChange={(value) => setPreferences({ ...preferences, diet: value })}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Sélectionnez votre diète" />
                </SelectTrigger>
                <SelectContent>
                  {DIET_OPTIONS.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Détails pour chaque personne</h3>
            {preferences.people.map((person, index) => (
              <Card key={person.id}>
                <CardHeader>
                  <CardTitle>Personne {index + 1}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Type</Label>
                    <Select 
                      value={person.type} 
                      onValueChange={(value: 'adulte' | 'adolescent' | 'enfant') => updatePerson(person.id, 'type', value)}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="adulte">Adulte</SelectItem>
                        <SelectItem value="adolescent">Adolescent</SelectItem>
                        <SelectItem value="enfant">Enfant</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Âge</Label>
                    <Input
                      type="number"
                      value={person.age}
                      onChange={(e) => updatePerson(person.id, 'age', e.target.value)}
                      placeholder="Âge en années"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label>Poids (kg)</Label>
                    <Input
                      type="number"
                      value={person.poids}
                      onChange={(e) => updatePerson(person.id, 'poids', e.target.value)}
                      placeholder="Poids en kg"
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Allergies</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {ALLERGIES_OPTIONS.map((allergy) => (
                  <div key={allergy} className="flex items-center space-x-2">
                    <Checkbox
                      id={`allergy-${allergy}`}
                      checked={preferences.allergies.includes(allergy)}
                      onCheckedChange={() => toggleAllergy(allergy)}
                    />
                    <label
                      htmlFor={`allergy-${allergy}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {allergy}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Intolérances</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {INTOLERANCES_OPTIONS.map((intolerance) => (
                  <div key={intolerance} className="flex items-center space-x-2">
                    <Checkbox
                      id={`intolerance-${intolerance}`}
                      checked={preferences.intolerances.includes(intolerance)}
                      onCheckedChange={() => toggleIntolerance(intolerance)}
                    />
                    <label
                      htmlFor={`intolerance-${intolerance}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {intolerance}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Produits en préférence (optionnel)</h3>
            <p className="text-gray-600">
              Ajoutez des produits spécifiques que vous préférez acheter.
            </p>
            <div className="space-y-3">
              {[0, 1, 2, 3, 4].map((index) => (
                <Input
                  key={index}
                  placeholder={`Produit ${index + 1}`}
                  value={preferences.preferredProducts[index] || ''}
                  onChange={(e) => {
                    const newProducts = [...preferences.preferredProducts];
                    newProducts[index] = e.target.value;
                    setPreferences({ ...preferences, preferredProducts: newProducts });
                  }}
                />
              ))}
            </div>
          </div>
        );

      case 5:
        const groceryStores = generateGroceryList(preferences.numPeople, preferences.diet);
        const portions = groceryStores[0].portions;
        
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Résultats de la comparaison
              </h3>
              <p className="text-gray-600">
                Voici les meilleurs prix pour votre liste d'épicerie hebdomadaire basée sur le Guide alimentaire canadien
              </p>
            </div>

            {/* Canadian Food Guide Breakdown */}
            <Card className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Info className="w-6 h-6 text-emerald-600" />
                  <div>
                    <CardTitle className="text-emerald-900">
                      Selon le Guide alimentaire canadien
                    </CardTitle>
                    <CardDescription className="text-emerald-700">
                      Cette liste respecte les recommandations pour {preferences.numPeople} {preferences.numPeople > 1 ? 'personnes' : 'personne'}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <Apple className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Légumes et fruits</h4>
                        <p className="text-sm text-gray-600">50% de vos repas</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-green-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      {portions.vegetables + portions.fruits} portions/semaine
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-amber-100 p-2 rounded-full">
                        <Wheat className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Grains entiers</h4>
                        <p className="text-sm text-gray-600">25% de vos repas</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-amber-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      {portions.wholegrains} portions/semaine
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-red-100 p-2 rounded-full">
                        <Beef className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Protéines</h4>
                        <p className="text-sm text-gray-600">25% de vos repas</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-red-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      {portions.proteins} portions/semaine
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Droplets className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Hydratation</h4>
                        <p className="text-sm text-gray-600">Boisson principale : eau</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-blue-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      Inclus lait/boissons végétales enrichies
                    </p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-emerald-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Points clés du Guide alimentaire</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Privilégier les aliments à grains entiers plutôt que les grains raffinés</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Choisir des protéines végétales plus souvent (légumineuses, noix, tofu)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Limiter les aliments hautement transformés</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Faire de l'eau votre boisson de choix</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {groceryStores.map((store, index) => (
                <Card key={store.name} className={index === 3 ? 'border-2 border-emerald-600' : ''}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{store.name}</CardTitle>
                      {index === 3 && (
                        <span className="bg-emerald-600 text-white text-xs px-2 py-1 rounded-full">
                          Meilleur prix
                        </span>
                      )}
                    </div>
                    <CardDescription>
                      {store.savings > 0 ? (
                        <span className="text-emerald-600 font-semibold">
                          Économie de {store.savings.toFixed(2)} $
                        </span>
                      ) : store.savings < 0 ? (
                        <span className="text-red-600 font-semibold">
                          +{Math.abs(store.savings).toFixed(2)} $ plus cher
                        </span>
                      ) : (
                        <span className="text-gray-600">Prix de référence</span>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-gray-900">
                          {store.total.toFixed(2)}
                        </span>
                        <span className="text-gray-600">$ / semaine</span>
                      </div>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {/* Group items by category */}
                      {['vegetables', 'fruits', 'wholegrains', 'proteins', 'dairy'].map(category => {
                        const categoryItems = store.items.filter(item => item.category === category);
                        if (categoryItems.length === 0) return null;
                        
                        const categoryNames: Record<string, string> = {
                          vegetables: '🥦 Légumes',
                          fruits: '🍎 Fruits',
                          wholegrains: '🌾 Grains entiers',
                          proteins: '🥚 Protéines',
                          dairy: '💧 Produits laitiers/substituts'
                        };
                        
                        return (
                          <div key={category} className="border-t pt-2 first:border-t-0 first:pt-0">
                            <p className="text-xs font-semibold text-gray-500 mb-1">
                              {categoryNames[category]}
                            </p>
                            {categoryItems.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-sm pl-2">
                                <span className="text-gray-700">{item.name}</span>
                                <span className="text-gray-900 font-medium">{item.price.toFixed(2)} $</span>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200">
              <div className="flex items-start gap-4">
                <DollarSign className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Économie potentielle annuelle
                  </h4>
                  <p className="text-gray-700">
                    En choisissant Super C, vous pourriez économiser jusqu'à{' '}
                    <span className="font-bold text-emerald-600">
                      {(groceryStores[3].savings * 52).toFixed(2)} $
                    </span> par année tout en respectant le Guide alimentaire canadien !
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20 bg-gray-50 min-h-[calc(100vh-4rem)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div key={s} className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        s === step
                          ? 'bg-emerald-600 text-white'
                          : s < step
                          ? 'bg-emerald-200 text-emerald-800'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {s}
                    </div>
                    <div className="text-xs mt-2 text-center text-gray-600">
                      {s === 1 && 'Configuration'}
                      {s === 2 && 'Personnes'}
                      {s === 3 && 'Restrictions'}
                      {s === 4 && 'Préférences'}
                      {s === 5 && 'Résultats'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full transition-all duration-300"
                  style={{ width: `${(step / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Step Content */}
            <div className="min-h-[400px]">
              {renderStep()}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <Button
                onClick={prevStep}
                disabled={step === 1}
                variant="outline"
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Précédent
              </Button>
              <Button
                onClick={nextStep}
                disabled={step === 5}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
              >
                {step === 4 ? 'Voir les résultats' : 'Suivant'}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}