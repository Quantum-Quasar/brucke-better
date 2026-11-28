import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1304,
  "slug": "space-countries-and-quantities",
  "title": "Space, Countries & Quantities",
  "subtitle": "Place objects with sur/sous/devant/derrière, travel with à/en/au/aux, and measure with bare de",
  "phase": 3,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "sur",
    "sous",
    "devant",
    "derrière",
    "entre",
    "loin",
    "espagne",
    "italie",
    "canada",
    "japon",
    "etats_unis",
    "assez",
    "bouteille",
    "verre",
    "tasse",
    "kilo",
    "droite",
    "gauche",
    "jardin",
    "fleur"
  ],
  "table_word_ids": [
    "sur",
    "sous",
    "devant",
    "derrière",
    "entre",
    "loin",
    "bouteille",
    "verre",
    "kilo",
    "assez"
  ],
  "hook": {
    "title": "Where Things Sit, Where You Travel, and How Much You Want",
    "content": "Three everyday spatial rules click together in one lesson. First, place anything with sur (on — surface), sous (under — sub-), devant (in front of), derrière (behind), entre (between — inter-), and loin de (far from). Second, countries follow one easy rule: cities take à (à Paris), feminine or vowel-start countries take en (en France, en Espagne, en Italie), masculine countries take au (au Canada, au Japon), and plural countries take aux (aux États-Unis). Third, quantities and containers ALWAYS take bare de — never du or de la!",
    "footnotes": [
      {
        "marker": "1",
        "title": "How to guess a country's gender in one second",
        "content": "If a country name ends in -e (la France, l'Espagne, l'Italie), it's almost always feminine and takes en. If it doesn't end in -e (le Canada, le Japon), it's masculine and takes au. (Main exception: le Mexique → au Mexique.)",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Why quantities strip the article to bare de",
        "content": "Once you name a container or amount (beaucoup de, assez de, une bouteille de, un verre de, une tasse de, un kilo de), the quantity itself replaces du/de la/des — so you say une bouteille d'eau and un kilo de pommes.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Cities (à) | Fem/Vowel Countries (en) | Masc Countries (au) | Quantities (+ bare de)",
    "content": "Combine these with earlier direction words (à droite, à gauche, tout droit) and places (le jardin): Le jardin est derrière la maison, à gauche. And at a market or cafe, every measure uses bare de/d': Je voudrais une bouteille d'eau, une tasse de thé, et un kilo de pommes.",
    "linguist_note": "Notice that en works for BOTH 'in' and 'to' a country: J'habite en Italie (I live in Italy) AND Je vais en Italie (I'm going to Italy) — same for au Canada and aux États-Unis!",
    "trap_note": "Never say *beaucoup des fleurs or *un verre du vin — after any quantity or container word, strip the article straight down to bare de or d': beaucoup de fleurs, un verre de vin."
  },
  "exercises": [
    {
      "id": "fr1304_e1",
      "type": "matching_pairs",
      "prompt": "Match each spatial or country phrase to its French form:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "on the table",
          "german": "sur la table"
        },
        {
          "id": "p2",
          "english": "under the chair",
          "german": "sous la chaise"
        },
        {
          "id": "p3",
          "english": "behind the garden",
          "german": "derrière le jardin"
        },
        {
          "id": "p4",
          "english": "in / to Spain",
          "german": "en Espagne"
        },
        {
          "id": "p5",
          "english": "in / to Canada",
          "german": "au Canada"
        },
        {
          "id": "p6",
          "english": "in / to the United States",
          "german": "aux États-Unis"
        }
      ],
      "target_answer": "sur la table, sous la chaise, derrière le jardin, en Espagne, au Canada, aux États-Unis",
      "meaning": "Core spatial and geographical prepositions",
      "explanation": "Feminine/vowel countries take en; masculine countries take au; plural countries take aux."
    },
    {
      "id": "fr1304_e2",
      "type": "shift_select",
      "prompt": "How do you order 'a bottle of water and a glass of wine'?",
      "options": [
        "une bouteille d'eau et un verre de vin",
        "une bouteille de l'eau et un verre du vin",
        "une bouteille des eaux et un verre de le vin",
        "une bouteille à eau et un verre à vin"
      ],
      "target_answer": "une bouteille d'eau et un verre de vin",
      "meaning": "a bottle of water and a glass of wine",
      "explanation": "Containers always take bare de/d' (no article): une bouteille d'eau, un verre de vin."
    },
    {
      "id": "fr1304_e3",
      "type": "shift_select",
      "prompt": "Which sentence correctly says 'He travels to Japan and Italy'?",
      "options": [
        "Il voyage au Japon et en Italie.",
        "Il voyage en Japon et au Italie.",
        "Il voyage à Japon et à Italie.",
        "Il voyage aux Japon et en Italie."
      ],
      "target_answer": "Il voyage au Japon et en Italie.",
      "meaning": "He travels to Japan and Italy.",
      "explanation": "Le Japon is masculine (au Japon); l'Italie is feminine and vowel-initial (en Italie)."
    },
    {
      "id": "fr1304_e4",
      "type": "transcribe",
      "prompt": "Build this scene using space words and earlier vocabulary (jardin, fleurs):",
      "idea": "'There are enough flowers in front of the garden'",
      "cues": [
        "There are → Il y a",
        "enough flowers (bare de!) → assez de fleurs",
        "in front of the garden → devant le jardin"
      ],
      "idea_parts": [
        "There are → Il y a",
        "enough flowers → assez de fleurs",
        "in front of the garden → devant le jardin"
      ],
      "target_answer": "Il y a assez de fleurs devant le jardin",
      "meaning": "There are enough flowers in front of the garden",
      "word_bank": [
        "Il",
        "y",
        "a",
        "assez",
        "de",
        "fleurs",
        "devant",
        "le",
        "jardin",
        "des",
        "sous"
      ],
      "explanation": "Assez takes bare de (assez de fleurs), and devant means 'in front of'."
    },
    {
      "id": "fr1304_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "La banque est entre la poste et le café.",
      "replays": 3,
      "target_answer": "La banque est entre la poste et le café.",
      "meaning": "The bank is between the post office and the cafe.",
      "explanation": "Entre (like English inter-) places something neatly between two landmarks."
    }
  ],
  "twist": {
    "prompt": "Combine direction + space: say 'The bakery is on the left, not far from here'",
    "target_answer": "La boulangerie est à gauche pas loin d'ici",
    "word_bank": [
      "La",
      "boulangerie",
      "est",
      "à",
      "gauche",
      "pas",
      "loin",
      "d'ici",
      "droite",
      "sur"
    ],
    "explanation": "À gauche (on the left) + pas loin d'ici (not far from here) — everyday Parisian directions."
  },
  "summary": {
    "outcome": "Place objects with sur/sous/devant/derrière/entre, match countries with en/au/aux, and use bare de after quantities.",
    "use_example": {
      "german": "Il voyage au Japon et en Italie, et il prend une bouteille d'eau.",
      "english": "He travels to Japan and Italy, and takes a bottle of water."
    },
    "takeaway": "Countries follow gender (en/au/aux), and containers always strip the article down to bare de.",
    "curiosity_teaser": "Next up: make possessives agree with the thing owned."
  }
};

export default lesson;
