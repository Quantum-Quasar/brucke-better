import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5192,
  "slug": "around-the-home-and-rooms",
  "title": "Around the Home & Rooms",
  "subtitle": "Describe apartments, rooms, furniture, rent, and tidying up — with real-life French floor numbering",
  "phase": 3,
  "shift_categories": [
    "doublet",
    "e"
  ],
  "word_ids": [
    "pièce",
    "cuisine",
    "salon",
    "salle_de_bain",
    "fenêtre",
    "balcon",
    "étage",
    "loyer",
    "louer",
    "lit",
    "chaise",
    "canapé",
    "frigo",
    "lampe",
    "ranger",
    "joli",
    "vieux",
    "vert",
    "jaune"
  ],
  "table_word_ids": [
    "pièce",
    "cuisine",
    "salon",
    "salle_de_bain",
    "fenêtre",
    "balcon",
    "étage",
    "loyer",
    "canapé",
    "ranger"
  ],
  "hook": {
    "title": "Walk Through a French Apartment Using Words You Already Recognize",
    "content": "Half of a French home is already sitting inside your English: la cuisine (kitchen), le salon (living room), le balcon (balcony), la chaise (chaise longue), la lampe (lamp), le frigo (fridge), and ranger (to tidy/arrange). Even la fenêtre (window) hides an old S inside its ê hat — the same root as English 'defenestrate'!",
    "footnotes": [
      {
        "marker": "1",
        "title": "Watch the French floor count (l'étage)!",
        "content": "In France, the street-level ground floor is le rez-de-chaussée. One flight of stairs up is le premier étage (1st floor) — what Americans call the 2nd floor!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "What un trois-pièces actually means",
        "content": "In French apartment listings, une pièce counts living rooms and bedrooms — NOT the kitchen or bathroom. So un trois-pièces usually means 1 salon + 2 chambres, plus cuisine and salle de bain.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Rooms (la cuisine, le salon, la salle de bain) | Renting (louer, le loyer) | Tidying (ranger)",
    "content": "Describe any home by pairing rooms with colors and adjectives you already own: C'est un joli appartement au deuxième étage, avec un petit balcon, une cuisine pratique, un vieux canapé vert et une lampe jaune.",
    "linguist_note": "When you conjugate ranger with nous, keep the soft G sound by inserting a silent E: nous rangeons (just like nous mangeons).",
    "trap_note": "Don't confuse louer (to rent — works for both landlord and tenant) with le loyer (the monthly rent you pay)."
  },
  "exercises": [
    {
      "id": "fr5192_e1",
      "type": "matching_pairs",
      "prompt": "Match each home word to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "living room",
          "german": "le salon"
        },
        {
          "id": "p2",
          "english": "bathroom",
          "german": "la salle de bain"
        },
        {
          "id": "p3",
          "english": "window",
          "german": "la fenêtre"
        },
        {
          "id": "p4",
          "english": "monthly rent",
          "german": "le loyer"
        },
        {
          "id": "p5",
          "english": "sofa / couch",
          "german": "le canapé"
        },
        {
          "id": "p6",
          "english": "to tidy up",
          "german": "ranger"
        }
      ],
      "target_answer": "le salon, la salle de bain, la fenêtre, le loyer, le canapé, ranger",
      "meaning": "Core apartment, room, and furniture vocabulary",
      "explanation": "Transparent French-English links cover most of the home."
    },
    {
      "id": "fr5192_e2",
      "type": "shift_select",
      "prompt": "If a Paris listing says 'Appartement de 2 pièces au 1er étage', what are you getting?",
      "options": [
        "A living room + 1 bedroom (plus kitchen/bath), one flight up from ground level",
        "Two total rooms including the bathroom, on the street-level ground floor",
        "Two separate apartments on the top floor",
        "A studio with two balconies on the ground floor"
      ],
      "target_answer": "A living room + 1 bedroom (plus kitchen/bath), one flight up from ground level",
      "meaning": "French real estate conventions",
      "explanation": "Pièces counts main rooms (salon + bedrooms), and 1er étage is one flight above le rez-de-chaussée."
    },
    {
      "id": "fr5192_e3",
      "type": "shift_select",
      "prompt": "How do you say 'The milk is in the fridge in the kitchen'?",
      "options": [
        "Le lait est dans le frigo dans la cuisine.",
        "Le lait est sur le frigo dans le cuisine.",
        "La lait est dans la frigo dans la cuisine.",
        "Le lait est dans le salon dans la cuisine."
      ],
      "target_answer": "Le lait est dans le frigo dans la cuisine.",
      "meaning": "The milk is in the fridge in the kitchen.",
      "explanation": "Le lait, le frigo (masculine), and la cuisine (feminine)."
    },
    {
      "id": "fr5192_e4",
      "type": "transcribe",
      "prompt": "Build this apartment description:",
      "idea": "'We want to rent a pretty apartment with a balcony'",
      "cues": [
        "We want to rent → Nous voulons louer",
        "a pretty apartment → un joli appartement",
        "with a balcony → avec un balcon"
      ],
      "idea_parts": [
        "We want to rent → Nous voulons louer",
        "a pretty apartment → un joli appartement",
        "with a balcony → avec un balcon"
      ],
      "target_answer": "Nous voulons louer un joli appartement avec un balcon",
      "meaning": "We want to rent a pretty apartment with a balcony",
      "word_bank": [
        "Nous",
        "voulons",
        "louer",
        "un",
        "joli",
        "appartement",
        "avec",
        "un",
        "balcon",
        "loyer",
        "étage"
      ],
      "explanation": "Louer is the verb 'to rent'; le loyer is the noun 'rent'."
    },
    {
      "id": "fr5192_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Je dois ranger le salon avant midi.",
      "replays": 3,
      "target_answer": "Je dois ranger le salon avant midi.",
      "meaning": "I have to tidy the living room before noon.",
      "explanation": "Combines je dois + ranger + le salon + avant midi."
    }
  ],
  "twist": {
    "prompt": "Recycle 'vieux', 'vert', and 'jaune': say 'There is an old green sofa and a yellow lamp'",
    "target_answer": "Il y a un vieux canapé vert et une lampe jaune",
    "word_bank": [
      "Il",
      "y",
      "a",
      "un",
      "vieux",
      "canapé",
      "vert",
      "et",
      "une",
      "lampe",
      "jaune",
      "lit",
      "chaise"
    ],
    "explanation": "Vieux sits before the noun (BAGS), while colors (vert, jaune) sit after the noun!"
  },
  "summary": {
    "outcome": "Describe apartments, rooms, floors, furniture, rent, and tidying up.",
    "use_example": {
      "german": "Nous voulons louer un joli appartement avec un balcon au deuxième étage.",
      "english": "We want to rent a pretty apartment with a balcony on the third floor."
    },
    "takeaway": "French counts main rooms as pièces and starts l'étage one flight above the ground floor.",
    "curiosity_teaser": "Jump back to the main spine or explore markets and shops next."
  }
};

export default lesson;
