// Rome Itinerary Data
const itineraryData = {
    title: "Rome Leisurely Sightseeing Adventure",
    intro: "Hey traveler! Get ready for an unforgettable 5-day escape to the Eternal City in early May, where spring blooms make every street feel magical. With your hotel near the iconic Spanish Steps, you're perfectly positioned for easy, relaxed exploration—no rush, just pure Roman vibes. Expect mild weather (highs around 22-25°C/72-77°F, cool evenings), so light layers and comfy shoes are your best friends. Pro tip: Start mornings slow with a cappuccino al banco, and always toss a coin in the Trevi Fountain to ensure your return!",
    
    days: [
        {
            id: "day-1",
            number: 1,
            title: "Arrival & Heart of Rome – Iconic Fountains and Piazzas",
            description: "Ease into Rome with nearby gems and charming strolls. Perfect for shaking off jet lag at a leisurely pace.",
            destinations: [
                {
                    id: "spanish-steps",
                    name: "Spanish Steps & Piazza di Spagna",
                    steps: [
                        {
                            id: "day-1-spanish-steps-morning",
                            icon: "🌅",
                            time: "Morning",
                            content: "Wake up and step right out to the stunning Spanish Steps (just minutes from your hotel). Climb or simply people-watch from the base—fewer crowds early! Admire the boat-shaped fountain and blooming azaleas in May."
                        },
                        {
                            id: "day-1-spanish-steps-afternoon",
                            icon: "☀️",
                            time: "Afternoon",
                            content: "Stroll Via dei Condotti for window shopping (luxury vibes without buying). Grab a gelato nearby and relax in the piazza."
                        },
                        {
                            id: "day-1-spanish-steps-evening",
                            icon: "🌆",
                            time: "Evening",
                            content: "Wander to the Trevi Fountain (10-15 min walk). Watch the sunset glow on the baroque masterpiece—magical!"
                        },
                        {
                            id: "day-1-spanish-steps-night",
                            icon: "🌙",
                            time: "Night",
                            content: "Dinner in the area—try classic Roman pasta like cacio e pepe at a cozy trattoria. End with a passeggiata (leisurely evening walk) back to your hotel."
                        }
                    ]
                },
                {
                    id: "food-day-1",
                    name: "Food Recommendations",
                    steps: [
                        {
                            id: "day-1-food-1",
                            icon: "🥐",
                            time: "Breakfast",
                            content: "Cornetto and cappuccino at a local bar (~€3-5)"
                        },
                        {
                            id: "day-1-food-2",
                            icon: "🥪",
                            time: "Lunch",
                            content: "Light panini or supplì from a street spot"
                        },
                        {
                            id: "day-1-food-3",
                            icon: "🍝",
                            time: "Dinner",
                            content: "Trattoria near Spanish Steps – expect €20-35 per person"
                        }
                    ]
                }
            ]
        },
        {
            id: "day-2",
            number: 2,
            title: "Ancient Rome – Colosseum, Forum & Palatine Hill",
            description: "Dive into history without overdoing it—book skip-the-line tickets for a relaxed visit.",
            destinations: [
                {
                    id: "colosseum",
                    name: "Colosseum",
                    steps: [
                        {
                            id: "day-2-colosseum-morning",
                            icon: "🌅",
                            time: "Morning",
                            content: "Head to the Colosseum (metro or 20-30 min walk). Arrive early to beat crowds. Marvel at the massive arena—imagine gladiators!"
                        },
                        {
                            id: "day-2-colosseum-afternoon",
                            icon: "☀️",
                            time: "Afternoon",
                            content: "Explore the Roman Forum and Palatine Hill (included ticket). Wander ancient ruins, temples, and views—take breaks on benches."
                        },
                        {
                            id: "day-2-colosseum-evening",
                            icon: "🌆",
                            time: "Evening",
                            content: "Walk back via Via dei Fori Imperiali for illuminated views."
                        },
                        {
                            id: "day-2-colosseum-night",
                            icon: "🌙",
                            time: "Night",
                            content: "Relaxed dinner in Monti neighborhood—trendy yet chill vibes."
                        }
                    ],
                    tips: [
                        "👟 Wear comfy shoes—lots of uneven stones!",
                        "💧 Bring water; May can feel warm in the sun."
                    ]
                },
                {
                    id: "food-day-2",
                    name: "Food Recommendations",
                    steps: [
                        {
                            id: "day-2-food-1",
                            icon: "🧺",
                            time: "Lunch",
                            content: "Picnic lunch in the Forum area with market goodies"
                        },
                        {
                            id: "day-2-food-2",
                            icon: "🍕",
                            time: "Dinner",
                            content: "Pizza or amatriciana pasta (~€15-30)"
                        }
                    ]
                }
            ]
        },
        {
            id: "day-3",
            number: 3,
            title: "Vatican City – Art, Basilica & Riverside Views",
            description: "A full but relaxed day across the Tiber—early start helps avoid lines.",
            destinations: [
                {
                    id: "vatican",
                    name: "Vatican Museums & Sistine Chapel",
                    steps: [
                        {
                            id: "day-3-vatican-morning",
                            icon: "🌅",
                            time: "Morning",
                            content: "Metro to Ottaviano. Enter Vatican Museums early. Take your time with masterpieces—don't rush the Sistine Chapel!"
                        },
                        {
                            id: "day-3-vatican-afternoon",
                            icon: "☀️",
                            time: "Afternoon",
                            content: "St. Peter's Basilica (free entry, possible security lines). Climb the dome if energy allows for epic views (extra fee)."
                        },
                        {
                            id: "day-3-vatican-evening",
                            icon: "🌆",
                            time: "Evening",
                            content: "Stroll along the Tiber River or visit Castel Sant'Angelo for sunset panoramas."
                        },
                        {
                            id: "day-3-vatican-night",
                            icon: "🌙",
                            time: "Night",
                            content: "Dinner back near your hotel—light meal after a big day."
                        }
                    ],
                    tips: [
                        "🎫 Book timed entry tickets in advance.",
                        "👗 Modest dress required (shoulders/knees covered)."
                    ]
                },
                {
                    id: "food-day-3",
                    name: "Food Recommendations",
                    steps: [
                        {
                            id: "day-3-food-1",
                            icon: "🥗",
                            time: "Lunch",
                            content: "Quick Vatican-area lunch: panini or salad"
                        },
                        {
                            id: "day-3-food-2",
                            icon: "🍹",
                            time: "Evening",
                            content: "Evening aperitivo with spritz and snacks"
                        }
                    ]
                }
            ]
        },
        {
            id: "day-4",
            number: 4,
            title: "Centro Storico – Pantheon, Navona & Charming Streets",
            description: "Your hotel's central location shines here—mostly flat walking.",
            destinations: [
                {
                    id: "pantheon",
                    name: "Pantheon",
                    steps: [
                        {
                            id: "day-4-pantheon-morning",
                            icon: "🌅",
                            time: "Morning",
                            content: "Walk to the Pantheon (15-20 min). Enter the ancient temple (small entry fee)—wow at the oculus and Raphael's tomb!"
                        },
                        {
                            id: "day-4-pantheon-afternoon",
                            icon: "☀️",
                            time: "Afternoon",
                            content: "Piazza Navona with Bernini's Fountain of the Four Rivers. Artists, street performers, gelato breaks."
                        },
                        {
                            id: "day-4-pantheon-evening",
                            icon: "🌆",
                            time: "Evening",
                            content: "More wandering—perhaps Campo de' Fiori for market vibes (if open)."
                        },
                        {
                            id: "day-4-pantheon-night",
                            icon: "🌙",
                            time: "Night",
                            content: "Romantic dinner in the historic center."
                        }
                    ],
                    tips: [
                        "⏰ Pantheon often less crowded mid-morning."
                    ]
                },
                {
                    id: "food-day-4",
                    name: "Food Recommendations",
                    steps: [
                        {
                            id: "day-4-food-1",
                            icon: "🍨",
                            time: "Snack",
                            content: "Gelato at Giolitti or similar near Pantheon"
                        },
                        {
                            id: "day-4-food-2",
                            icon: "🍲",
                            time: "Dinner",
                            content: "Risotto or osso buco at a classic spot (~€25-40)"
                        }
                    ]
                }
            ]
        },
        {
            id: "day-5",
            number: 5,
            title: "Trastevere & Villa Borghese – Bohemian Charm & Green Escape",
            description: "Wind down with Rome's prettiest neighborhood and a park.",
            destinations: [
                {
                    id: "trastevere",
                    name: "Trastevere",
                    steps: [
                        {
                            id: "day-5-trastevere-morning",
                            icon: "🌅",
                            time: "Morning",
                            content: "Cross the river to Trastevere. Wander cobblestone streets, ivy-covered buildings—pure magic in May sunshine."
                        },
                        {
                            id: "day-5-trastevere-afternoon",
                            icon: "☀️",
                            time: "Afternoon",
                            content: "Head to Villa Borghese gardens (short bus/taxi). Rent bikes or stroll—picnic, people-watch, enjoy views from Pincio Terrace back toward your hotel area."
                        },
                        {
                            id: "day-5-trastevere-evening",
                            icon: "🌆",
                            time: "Evening",
                            content: "Sunset from the Pincio overlooking Piazza del Popolo."
                        },
                        {
                            id: "day-5-trastevere-night",
                            icon: "🌙",
                            time: "Night",
                            content: "Farewell dinner in Trastevere—lively yet relaxed atmosphere."
                        }
                    ],
                    tips: [
                        "🚶 Walk everywhere possible—Rome reveals its best secrets on foot!",
                        "🚌 Use ATAC app for buses/metro; a 7-day pass is convenient (~€24).",
                        "💧 Stay hydrated and take siesta breaks—May afternoons can warm up.",
                        "🎫 Book major tickets (Colosseum, Vatican) ahead to skip lines.",
                        "🧣 Dress modestly for churches; carry a light scarf.",
                        "💰 Toss that Trevi coin on Day 1—legend says you'll return!"
                    ]
                },
                {
                    id: "food-day-5",
                    name: "Food Recommendations",
                    steps: [
                        {
                            id: "day-5-food-1",
                            icon: "🍳",
                            time: "Brunch",
                            content: "Trastevere brunch: Roman artichokes or supplì"
                        },
                        {
                            id: "day-5-food-2",
                            icon: "🍝",
                            time: "Dinner",
                            content: "Authentic cucina romana—carbonara or saltimbocca (~€20-35)"
                        }
                    ]
                }
            ]
        }
    ],
    
    costBreakdown: [
        "🏨 Accommodation: Already covered (near Spanish Steps)",
        "🚇 Transport: €20-40 total (public transport pass + occasional taxi)",
        "🏛️ Attractions: €60-100 (Colosseum/Forum ~€18-25, Vatican ~€20-30, Pantheon ~€5, others free)",
        "🍽️ Food & Drinks: €40-80 per day (breakfast €5, lunch €10-15, dinner €20-40, gelato/apero €5-10)",
        "🎁 Miscellaneous (gelato, water, small souvenirs): €10-20 per day",
        "💶 Total estimated per person (excluding hotel): €150-300 for 5 days (leisurely mid-range)"
    ],
    
    outro: "Buon viaggio—Rome awaits! 🇮🇹"
};

// Rome Locations for Map
const romeLocations = [
    {
        id: "spanish-steps",
        name: "Spanish Steps & Piazza di Spagna",
        lat: 41.9055,
        lng: 12.4823,
        dayId: "day-1"
    },
    {
        id: "trevi-fountain",
        name: "Trevi Fountain",
        lat: 41.9009,
        lng: 12.4833,
        dayId: "day-1"
    },
    {
        id: "colosseum",
        name: "Colosseum",
        lat: 41.8902,
        lng: 12.4922,
        dayId: "day-2"
    },
    {
        id: "roman-forum",
        name: "Roman Forum & Palatine Hill",
        lat: 41.8925,
        lng: 12.4853,
        dayId: "day-2"
    },
    {
        id: "vatican",
        name: "Vatican Museums & Sistine Chapel",
        lat: 41.9065,
        lng: 12.4534,
        dayId: "day-3"
    },
    {
        id: "st-peters",
        name: "St. Peter's Basilica",
        lat: 41.9023,
        lng: 12.4544,
        dayId: "day-3"
    },
    {
        id: "castel-sant-angelo",
        name: "Castel Sant'Angelo",
        lat: 41.9031,
        lng: 12.4663,
        dayId: "day-3"
    },
    {
        id: "pantheon",
        name: "Pantheon",
        lat: 41.8986,
        lng: 12.4769,
        dayId: "day-4"
    },
    {
        id: "piazza-navona",
        name: "Piazza Navona",
        lat: 41.8991,
        lng: 12.4731,
        dayId: "day-4"
    },
    {
        id: "campo-de-fiori",
        name: "Campo de' Fiori",
        lat: 41.8955,
        lng: 12.4705,
        dayId: "day-4"
    },
    {
        id: "trastevere",
        name: "Trastevere",
        lat: 41.8894,
        lng: 12.4698,
        dayId: "day-5"
    },
    {
        id: "villa-borghese",
        name: "Villa Borghese Gardens",
        lat: 41.9108,
        lng: 12.4844,
        dayId: "day-5"
    },
    {
        id: "pincio-terrace",
        name: "Pincio Terrace",
        lat: 41.9128,
        lng: 12.4770,
        dayId: "day-5"
    }
];

// Time colors for step items
const timeColors = {
    'Morning': 'morning',
    'Afternoon': 'afternoon',
    'Evening': 'evening',
    'Night': 'night',
    'Breakfast': 'morning',
    'Lunch': 'afternoon',
    'Dinner': 'night',
    'Snack': 'afternoon',
    'Brunch': 'morning'
};
