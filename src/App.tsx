import { useState } from 'react'
import { MapPin, Calendar, Car, Utensils, Hotel, Waves, Mountain, Clock, Euro, Info, ExternalLink, Sun, Moon, Coffee, UtensilsCrossed, Wine } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface Activity {
  time: string
  title: string
  description: string
  duration: string
  cost?: string
  accessibility?: string
  icon: any
}

interface Restaurant {
  name: string
  cuisine: string
  specialty: string
  priceRange: string
  bookingLink?: string
  accessibility: string
}

interface DayPlan {
  day: number
  title: string
  theme: string
  activities: Activity[]
  restaurants: {
    lunch?: Restaurant
    dinner?: Restaurant
  }
  totalCost: string
}

function App() {
  const [selectedDay, setSelectedDay] = useState(1)

  const accommodations = [
    {
      name: "Hotel Cala Marina",
      type: "Boutique Hotel",
      description: "Charming boutique hotel with stunning sea views, rooftop terrace, and direct beach access. Modern rooms with traditional Sicilian touches.",
      priceRange: "€120-180/night",
      features: ["Sea view rooms", "Rooftop terrace", "Beach access", "Restaurant", "Free WiFi"],
      bookingLink: "https://www.booking.com/hotel/it/cala-marina-castellammare-del-golfo.html",
      accessibility: "Elevator available, wheelchair accessible rooms"
    },
    {
      name: "Al Madarig Resort",
      type: "Boutique Hotel",
      description: "Elegant resort with panoramic sea views, infinity pool, and spa facilities. Perfect for relaxation with a touch of luxury.",
      priceRange: "€150-220/night",
      features: ["Infinity pool", "Spa", "Sea view", "Fine dining", "Private parking"],
      bookingLink: "https://www.booking.com/hotel/it/al-madarig.html",
      accessibility: "Full wheelchair access, adapted bathrooms"
    },
    {
      name: "Airbnb - Casa Vista Mare",
      type: "Airbnb",
      description: "Beautiful apartment with private terrace overlooking the Gulf. Fully equipped kitchen, 2 bedrooms, authentic Sicilian decor.",
      priceRange: "€100-140/night",
      features: ["Private terrace", "Full kitchen", "Sea view", "2 bedrooms", "WiFi"],
      bookingLink: "https://www.airbnb.com/s/Castellammare-del-Golfo",
      accessibility: "Ground floor options available, contact host for details"
    }
  ]

  const transportation = {
    rentalCar: {
      recommended: "Europcar or Sicily by Car",
      cost: "€35-50/day",
      bookingLink: "https://www.rentalcars.com",
      tips: "Book automatic transmission in advance. International driving permit recommended. Parking in Castellammare is generally easy.",
      accessibility: "Request adapted vehicles in advance"
    },
    alternatives: [
      { option: "Local buses", cost: "€2-5/trip", note: "Limited schedule, not ideal for day trips" },
      { option: "Private driver", cost: "€150-200/day", note: "Best for accessibility needs" },
      { option: "Taxi", cost: "€30-50/trip", note: "Available but expensive for multiple trips" }
    ]
  }

  const itinerary: DayPlan[] = [
    {
      day: 1,
      title: "Arrival & Settling In",
      theme: "Relaxation & Orientation",
      activities: [
        {
          time: "10:00 AM",
          title: "Arrival at Palermo Airport",
          description: "Pick up rental car at airport. Drive time to Castellammare: 45 minutes via A29 motorway.",
          duration: "1 hour",
          icon: Car
        },
        {
          time: "12:00 PM",
          title: "Check-in & Lunch",
          description: "Check into accommodation, freshen up, and enjoy a light lunch at a nearby trattoria.",
          duration: "2 hours",
          icon: Hotel
        },
        {
          time: "3:00 PM",
          title: "Town Exploration",
          description: "Stroll through the historic center, visit the Norman Castle, walk along the harbor promenade. Stop for gelato at Gelateria Belli Freschi.",
          duration: "2-3 hours",
          cost: "€5-10",
          accessibility: "Mostly flat, some cobblestones",
          icon: MapPin
        },
        {
          time: "6:00 PM",
          title: "Sunset at the Harbor",
          description: "Watch the sunset from the harbor area, one of the most picturesque spots in town.",
          duration: "1 hour",
          icon: Sun
        }
      ],
      restaurants: {
        lunch: {
          name: "Trattoria del Porto",
          cuisine: "Sicilian",
          specialty: "Fresh pasta with sea urchin, grilled swordfish",
          priceRange: "€15-25",
          accessibility: "Street level, accessible"
        },
        dinner: {
          name: "Ristorante La Cambusa",
          cuisine: "Seafood",
          specialty: "Mixed seafood platter, local fish of the day",
          priceRange: "€25-40",
          bookingLink: "https://www.tripadvisor.com",
          accessibility: "Accessible entrance"
        }
      },
      totalCost: "€50-80 per person (excluding accommodation)"
    },
    {
      day: 2,
      title: "Scopello & Zingaro Nature Reserve",
      theme: "Nature & Swimming",
      activities: [
        {
          time: "8:30 AM",
          title: "Breakfast & Departure",
          description: "Early breakfast at hotel or local café. Depart for Scopello (15 min drive).",
          duration: "1 hour",
          icon: Coffee
        },
        {
          time: "9:30 AM",
          title: "Scopello Village",
          description: "Explore the charming village of Scopello, visit the famous Tonnara (tuna fishery), take photos of the iconic sea stacks.",
          duration: "1.5 hours",
          cost: "€5 (Tonnara entrance)",
          accessibility: "Village has steps, Tonnara partially accessible",
          icon: MapPin
        },
        {
          time: "11:00 AM",
          title: "Zingaro Nature Reserve",
          description: "Hike the coastal trail (easy route: 2km to Cala Tonnarella dell'Uzzo). Crystal-clear waters perfect for swimming. Bring water, snacks, and sun protection.",
          duration: "4-5 hours",
          cost: "€5 entrance",
          accessibility: "Trails are challenging, alternative: boat tour from Castellammare €30-40",
          icon: Mountain
        },
        {
          time: "4:00 PM",
          title: "Return & Rest",
          description: "Drive back to Castellammare, rest and freshen up at hotel.",
          duration: "1.5 hours",
          icon: Hotel
        }
      ],
      restaurants: {
        lunch: {
          name: "Packed picnic or Trattoria Scopello",
          cuisine: "Sicilian",
          specialty: "Panini, arancini, local cheese",
          priceRange: "€10-15",
          accessibility: "Outdoor seating available"
        },
        dinner: {
          name: "Ristorante Pesce Fresco",
          cuisine: "Seafood",
          specialty: "Grilled octopus, seafood couscous, fresh catch",
          priceRange: "€30-45",
          accessibility: "Accessible"
        }
      },
      totalCost: "€60-90 per person"
    },
    {
      day: 3,
      title: "Erice & Medieval Charm",
      theme: "Culture & History",
      activities: [
        {
          time: "9:00 AM",
          title: "Drive to Erice",
          description: "Scenic 45-minute drive to the medieval hilltop town of Erice. Park at lower parking area and take cable car up (€9 return) or drive to top.",
          duration: "1 hour",
          cost: "€9 cable car or free parking at top",
          accessibility: "Cable car is accessible, town has cobblestones",
          icon: Car
        },
        {
          time: "10:00 AM",
          title: "Explore Erice",
          description: "Wander medieval streets, visit Castello di Venere, enjoy panoramic views, sample famous almond pastries at Pasticceria Maria Grammatico.",
          duration: "3-4 hours",
          cost: "€5-10",
          accessibility: "Steep streets, some areas challenging",
          icon: MapPin
        },
        {
          time: "2:00 PM",
          title: "Lunch in Erice",
          description: "Enjoy traditional Sicilian cuisine with mountain views.",
          duration: "1.5 hours",
          icon: Utensils
        },
        {
          time: "4:00 PM",
          title: "Return to Castellammare",
          description: "Drive back, stop at viewpoints along the way for photos.",
          duration: "1 hour",
          icon: Car
        },
        {
          time: "6:00 PM",
          title: "Beach Time",
          description: "Relax at Playa Beach or Cala Petrolo for evening swim.",
          duration: "2 hours",
          icon: Waves
        }
      ],
      restaurants: {
        lunch: {
          name: "Ristorante Monte San Giuliano",
          cuisine: "Sicilian",
          specialty: "Busiate pasta with pesto Trapanese, rabbit stew",
          priceRange: "€20-30",
          accessibility: "Accessible entrance"
        },
        dinner: {
          name: "Osteria Lo Bianco",
          cuisine: "Traditional Sicilian",
          specialty: "Caponata, grilled fish, local wines",
          priceRange: "€25-35",
          accessibility: "Accessible"
        }
      },
      totalCost: "€60-85 per person"
    },
    {
      day: 4,
      title: "Beach Day & Relaxation",
      theme: "Sun, Sea & Leisure",
      activities: [
        {
          time: "9:00 AM",
          title: "Leisurely Breakfast",
          description: "Enjoy a slow breakfast at hotel or local café with cornetto and cappuccino.",
          duration: "1 hour",
          icon: Coffee
        },
        {
          time: "10:30 AM",
          title: "Guidaloca Beach",
          description: "Spend the morning at beautiful Guidaloca Beach (10 min drive). Clear waters, pebble beach, stunning scenery. Rent sunbeds €15/day.",
          duration: "3 hours",
          cost: "€15 sunbed rental (optional)",
          accessibility: "Beach access via steps, limited mobility may be challenging",
          icon: Waves
        },
        {
          time: "1:30 PM",
          title: "Beachside Lunch",
          description: "Lunch at beach restaurant or return to town.",
          duration: "1.5 hours",
          icon: Utensils
        },
        {
          time: "3:30 PM",
          title: "Spa or Pool Time",
          description: "Return to hotel for spa treatment or pool relaxation. Alternative: explore local shops and boutiques.",
          duration: "2-3 hours",
          cost: "€40-80 for spa treatments",
          accessibility: "Hotel facilities accessible",
          icon: Hotel
        },
        {
          time: "7:00 PM",
          title: "Aperitivo Hour",
          description: "Enjoy aperitivo at a harbor-side bar with local wine and snacks.",
          duration: "1 hour",
          cost: "€8-12",
          icon: Wine
        }
      ],
      restaurants: {
        lunch: {
          name: "Lido Guidaloca Beach Bar",
          cuisine: "Light fare",
          specialty: "Salads, panini, seafood pasta",
          priceRange: "€12-20",
          accessibility: "Accessible"
        },
        dinner: {
          name: "Ristorante Al Faro",
          cuisine: "Seafood",
          specialty: "Lobster pasta, mixed grill, tuna tartare",
          priceRange: "€35-50",
          bookingLink: "https://www.tripadvisor.com",
          accessibility: "Accessible"
        }
      },
      totalCost: "€70-130 per person"
    },
    {
      day: 5,
      title: "San Vito Lo Capo & Coastal Drive",
      theme: "Beaches & Scenic Routes",
      activities: [
        {
          time: "9:00 AM",
          title: "Departure to San Vito Lo Capo",
          description: "Scenic 40-minute coastal drive to one of Sicily's most beautiful beaches.",
          duration: "45 min",
          icon: Car
        },
        {
          time: "10:00 AM",
          title: "San Vito Lo Capo Beach",
          description: "Spend the day at this stunning white sand beach with turquoise waters. Rent beach equipment, swim, sunbathe. Very accessible beach.",
          duration: "4-5 hours",
          cost: "€20 sunbed/umbrella",
          accessibility: "Excellent - sandy beach, wheelchair accessible",
          icon: Waves
        },
        {
          time: "1:00 PM",
          title: "Lunch Break",
          description: "Enjoy lunch at beachfront restaurant, famous for couscous.",
          duration: "1.5 hours",
          icon: Utensils
        },
        {
          time: "4:00 PM",
          title: "Town Stroll",
          description: "Walk through San Vito's charming town center, visit local shops, gelato stop.",
          duration: "1 hour",
          cost: "€5-10",
          accessibility: "Flat, very accessible",
          icon: MapPin
        },
        {
          time: "5:30 PM",
          title: "Return Journey",
          description: "Drive back to Castellammare, stopping at viewpoints.",
          duration: "1 hour",
          icon: Car
        }
      ],
      restaurants: {
        lunch: {
          name: "Ristorante Syrah",
          cuisine: "Sicilian/Seafood",
          specialty: "Fish couscous (local specialty), grilled prawns",
          priceRange: "€20-35",
          accessibility: "Accessible"
        },
        dinner: {
          name: "Ristorante Mirko's",
          cuisine: "Seafood",
          specialty: "Raw seafood platter, spaghetti alle vongole",
          priceRange: "€30-45",
          accessibility: "Accessible"
        }
      },
      totalCost: "€75-110 per person"
    },
    {
      day: 6,
      title: "Local Experiences & Wine",
      theme: "Culture & Gastronomy",
      activities: [
        {
          time: "9:30 AM",
          title: "Local Market Visit",
          description: "Visit Castellammare's morning market (Tuesday/Friday best days). Buy local products, interact with vendors.",
          duration: "1.5 hours",
          cost: "€10-20 for souvenirs",
          accessibility: "Accessible",
          icon: MapPin
        },
        {
          time: "11:30 AM",
          title: "Cooking Class (Optional)",
          description: "Join a Sicilian cooking class to learn traditional recipes. Book in advance through local tour operators.",
          duration: "3-4 hours",
          cost: "€70-90",
          accessibility: "Most classes accessible, inquire when booking",
          icon: UtensilsCrossed
        },
        {
          time: "3:00 PM",
          title: "Wine Tasting",
          description: "Visit a local winery or enoteca for wine tasting. Try Nero d'Avola, Grillo, and other Sicilian wines.",
          duration: "2 hours",
          cost: "€25-40",
          accessibility: "Most wineries accessible",
          icon: Wine
        },
        {
          time: "6:00 PM",
          title: "Free Time",
          description: "Relax at hotel or explore town at leisure. Last-minute shopping for local products.",
          duration: "2 hours",
          icon: Hotel
        }
      ],
      restaurants: {
        lunch: {
          name: "Included in cooking class or Trattoria da Pina",
          cuisine: "Home cooking",
          specialty: "Traditional Sicilian dishes",
          priceRange: "€15-25",
          accessibility: "Accessible"
        },
        dinner: {
          name: "Ristorante Alfredo",
          cuisine: "Fine dining Sicilian",
          specialty: "Tasting menu, local specialties, wine pairings",
          priceRange: "€40-60",
          bookingLink: "https://www.tripadvisor.com",
          accessibility: "Accessible"
        }
      },
      totalCost: "€120-180 per person (with cooking class)"
    },
    {
      day: 7,
      title: "Departure Day",
      theme: "Final Moments",
      activities: [
        {
          time: "8:00 AM",
          title: "Breakfast & Packing",
          description: "Final breakfast with sea views, pack and check out.",
          duration: "1.5 hours",
          icon: Coffee
        },
        {
          time: "10:00 AM",
          title: "Last Beach Visit or Town Walk",
          description: "Depending on flight time, quick beach visit or final stroll through town. Buy last-minute souvenirs.",
          duration: "1-2 hours",
          cost: "€10-20",
          accessibility: "Flexible based on needs",
          icon: Waves
        },
        {
          time: "12:00 PM",
          title: "Departure to Airport",
          description: "Drive to Palermo Airport (45 min). Return rental car. Allow 2-3 hours before flight.",
          duration: "1 hour drive",
          icon: Car
        }
      ],
      restaurants: {
        lunch: {
          name: "Airport café or early lunch in town",
          cuisine: "Quick bite",
          specialty: "Arancini, panini",
          priceRange: "€10-15",
          accessibility: "Accessible"
        }
      },
      totalCost: "€20-40 per person"
    }
  ]

  const currentDay = itinerary[selectedDay - 1]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-amber-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-10 h-10" />
            <h1 className="text-5xl font-bold">Castellammare del Golfo</h1>
          </div>
          <p className="text-2xl mb-2">7-Day Sicily Itinerary</p>
          <p className="text-lg opacity-90">Your complete guide to exploring the jewel of Western Sicily</p>
        </div>
      </div>

      {/* Quick Info Banner */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto py-6 px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600">Duration</div>
                <div className="font-semibold">7 Days / 6 Nights</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Euro className="w-6 h-6 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600">Est. Budget</div>
                <div className="font-semibold">€500-800/person</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Car className="w-6 h-6 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600">Transport</div>
                <div className="font-semibold">Rental Car</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Waves className="w-6 h-6 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600">Best For</div>
                <div className="font-semibold">Beach & Culture</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-8 px-4">
        <Tabs defaultValue="itinerary" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="itinerary">Daily Itinerary</TabsTrigger>
            <TabsTrigger value="accommodation">Accommodation</TabsTrigger>
            <TabsTrigger value="transport">Transportation</TabsTrigger>
          </TabsList>

          {/* Daily Itinerary Tab */}
          <TabsContent value="itinerary">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Day Selector */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Select Day</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {itinerary.map((day) => (
                      <Button
                        key={day.day}
                        variant={selectedDay === day.day ? "default" : "outline"}
                        className="w-full justify-start"
                        onClick={() => setSelectedDay(day.day)}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Day {day.day}
                      </Button>
                    ))}
                  </CardContent>
                </Card>

                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle className="text-sm">Daily Cost</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">
                      {currentDay.totalCost}
                    </div>
                    <p className="text-xs text-gray-600 mt-1">Excluding accommodation</p>
                  </CardContent>
                </Card>
              </div>

              {/* Day Details */}
              <div className="lg:col-span-3 space-y-6">
                <Card className="border-2 border-blue-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl">Day {currentDay.day}: {currentDay.title}</CardTitle>
                        <CardDescription className="text-base mt-1">
                          <Badge variant="secondary">{currentDay.theme}</Badge>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-6">
                      {currentDay.activities.map((activity, idx) => (
                        <div key={idx} className="flex gap-4 pb-6 border-b last:border-b-0">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                              <activity.icon className="w-6 h-6 text-blue-600" />
                            </div>
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <Clock className="w-4 h-4 text-gray-500" />
                                  <span className="text-sm font-semibold text-gray-700">{activity.time}</span>
                                  <span className="text-sm text-gray-500">• {activity.duration}</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">{activity.title}</h3>
                              </div>
                              {activity.cost && (
                                <Badge variant="outline" className="ml-2">
                                  {activity.cost}
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-700 mb-2">{activity.description}</p>
                            {activity.accessibility && (
                              <Alert className="mt-2">
                                <Info className="h-4 w-4" />
                                <AlertDescription className="text-sm">
                                  <strong>Accessibility:</strong> {activity.accessibility}
                                </AlertDescription>
                              </Alert>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Restaurants */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentDay.restaurants.lunch && (
                    <Card>
                      <CardHeader className="bg-amber-50">
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Sun className="w-5 h-5 text-amber-600" />
                          Lunch Recommendation
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <h3 className="font-bold text-lg mb-2">{currentDay.restaurants.lunch.name}</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Utensils className="w-4 h-4 text-gray-500" />
                            <span>{currentDay.restaurants.lunch.cuisine}</span>
                          </div>
                          <div className="font-semibold text-gray-700">
                            Specialty: {currentDay.restaurants.lunch.specialty}
                          </div>
                          <div className="flex items-center gap-2">
                            <Euro className="w-4 h-4 text-gray-500" />
                            <span>{currentDay.restaurants.lunch.priceRange}</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-2">
                            ♿ {currentDay.restaurants.lunch.accessibility}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {currentDay.restaurants.dinner && (
                    <Card>
                      <CardHeader className="bg-indigo-50">
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Moon className="w-5 h-5 text-indigo-600" />
                          Dinner Recommendation
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <h3 className="font-bold text-lg mb-2">{currentDay.restaurants.dinner.name}</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Utensils className="w-4 h-4 text-gray-500" />
                            <span>{currentDay.restaurants.dinner.cuisine}</span>
                          </div>
                          <div className="font-semibold text-gray-700">
                            Specialty: {currentDay.restaurants.dinner.specialty}
                          </div>
                          <div className="flex items-center gap-2">
                            <Euro className="w-4 h-4 text-gray-500" />
                            <span>{currentDay.restaurants.dinner.priceRange}</span>
                          </div>
                          {currentDay.restaurants.dinner.bookingLink && (
                            <Button variant="link" className="p-0 h-auto" asChild>
                              <a href={currentDay.restaurants.dinner.bookingLink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-3 h-3 mr-1" />
                                Book Table
                              </a>
                            </Button>
                          )}
                          <div className="text-xs text-gray-600 mt-2">
                            ♿ {currentDay.restaurants.dinner.accessibility}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Accommodation Tab */}
          <TabsContent value="accommodation">
            <div className="space-y-6">
              <Alert>
                <Hotel className="h-4 w-4" />
                <AlertDescription>
                  All accommodations listed offer sea views and are located in or near Castellammare del Golfo. Book early for best rates, especially during peak season (June-September).
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accommodations.map((acc, idx) => (
                  <Card key={idx} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge>{acc.type}</Badge>
                        <Hotel className="w-5 h-5 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl">{acc.name}</CardTitle>
                      <CardDescription className="text-lg font-semibold text-blue-600">
                        {acc.priceRange}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 mb-4">{acc.description}</p>
                      <div className="space-y-2 mb-4">
                        <div className="font-semibold text-sm text-gray-700">Features:</div>
                        <div className="flex flex-wrap gap-2">
                          {acc.features.map((feature, fidx) => (
                            <Badge key={fidx} variant="secondary" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="text-xs text-gray-600 mb-4 p-2 bg-gray-50 rounded">
                        ♿ {acc.accessibility}
                      </div>
                      <Button className="w-full" asChild>
                        <a href={acc.bookingLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View & Book
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Booking Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Book at least 2-3 months in advance for summer travel (June-September)</li>
                    <li>• Request sea-view rooms specifically when booking</li>
                    <li>• Check cancellation policies - flexible options recommended</li>
                    <li>• Many hotels offer free parking - confirm when booking</li>
                    <li>• For accessibility needs, contact properties directly to confirm specific requirements</li>
                    <li>• Consider half-board (breakfast + dinner) at hotels for convenience</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Transportation Tab */}
          <TabsContent value="transport">
            <div className="space-y-6">
              <Card className="border-2 border-blue-200">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Car className="w-6 h-6 text-blue-600" />
                    Recommended: Rental Car
                  </CardTitle>
                  <CardDescription>Best option for exploring the region at your own pace</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-3">Rental Details</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-start gap-2">
                          <div className="font-semibold min-w-24">Companies:</div>
                          <div>{transportation.rentalCar.recommended}</div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="font-semibold min-w-24">Cost:</div>
                          <div>{transportation.rentalCar.cost}</div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="font-semibold min-w-24">Pickup:</div>
                          <div>Palermo Airport (Falcone-Borsellino)</div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="font-semibold min-w-24">Accessibility:</div>
                          <div>{transportation.rentalCar.accessibility}</div>
                        </div>
                      </div>
                      <Button className="w-full mt-4" asChild>
                        <a href={transportation.rentalCar.bookingLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Compare & Book
                        </a>
                      </Button>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-3">Important Tips</h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>{transportation.rentalCar.tips}</p>
                        <Alert className="mt-4">
                          <Info className="h-4 w-4" />
                          <AlertDescription className="text-xs">
                            <strong>Driving in Sicily:</strong> Roads are generally good. Watch for narrow streets in historic centers. ZTL (limited traffic zones) exist in some towns - avoid driving into these areas.
                          </AlertDescription>
                        </Alert>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Alternative Transportation Options</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transportation.alternatives.map((alt, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                        <Car className="w-5 h-5 text-gray-600 mt-1" />
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold">{alt.option}</h3>
                            <Badge variant="outline">{alt.cost}</Badge>
                          </div>
                          <p className="text-sm text-gray-600">{alt.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-amber-50 border-amber-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Getting to Castellammare del Golfo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm">
                    <div>
                      <h3 className="font-semibold mb-2">From Palermo Airport (PMO)</h3>
                      <ul className="space-y-1 ml-4">
                        <li>• Distance: 65 km (40 miles)</li>
                        <li>• Drive time: 45 minutes via A29 motorway</li>
                        <li>• Toll cost: Approximately €3-4</li>
                        <li>• Alternative: Private transfer €80-100</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">From Trapani Airport (TPS)</h3>
                      <ul className="space-y-1 ml-4">
                        <li>• Distance: 45 km (28 miles)</li>
                        <li>• Drive time: 35 minutes</li>
                        <li>• Smaller airport with limited international flights</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Summary Card */}
        <Card className="mt-8 bg-gradient-to-r from-blue-50 to-amber-50 border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="text-2xl">Trip Summary & Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3 text-lg">Estimated Total Cost (per person)</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>Accommodation (6 nights)</span>
                    <span className="font-semibold">€600-1,200</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>Rental Car (7 days)</span>
                    <span className="font-semibold">€245-350</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>Daily Activities & Meals</span>
                    <span className="font-semibold">€500-800</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>Fuel & Tolls</span>
                    <span className="font-semibold">€80-120</span>
                  </div>
                  <div className="flex justify-between p-3 bg-blue-600 text-white rounded font-bold text-base mt-2">
                    <span>TOTAL ESTIMATE</span>
                    <span>€1,425-2,470</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-lg">What's Included</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>7 days of detailed itineraries with timings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Accommodation options with sea views</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Restaurant recommendations for every meal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Day trips to Scopello, Zingaro, Erice, San Vito</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Beach time and cultural experiences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Accessibility information for all activities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Booking links and practical tips</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Transportation guidance and costs</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 p-6 bg-white rounded-lg border text-center text-sm text-gray-600">
          <p className="mb-2">
            <strong>Best Time to Visit:</strong> May-June and September-October for ideal weather and fewer crowds
          </p>
          <p>
            <strong>Note:</strong> Prices and availability subject to change. Book accommodations and car rental in advance. 
            Always verify accessibility features directly with providers if you have specific mobility requirements.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
