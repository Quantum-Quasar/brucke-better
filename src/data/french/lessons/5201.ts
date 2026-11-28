import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5201,
  "slug": "at-the-market-bakery-and-shops",
  "title": "At the Market, Bakery & Shops",
  "subtitle": "Shop for groceries, name the three daily meals, and pay by card or cash like a regular",
  "phase": 4,
  "shift_categories": [
    "doublet",
    "e"
  ],
  "word_ids": [
    "marché",
    "supermarché",
    "boulangerie",
    "banque",
    "poste",
    "fruit",
    "légume",
    "pomme",
    "tomate",
    "viande",
    "poulet",
    "œuf",
    "beurre",
    "lait",
    "sucre",
    "sel",
    "repas",
    "petit_déjeuner",
    "déjeuner",
    "dîner",
    "carte_bancaire",
    "espèces",
    "préparer",
    "qualité",
    "désirer"
  ],
  "table_word_ids": [
    "marché",
    "boulangerie",
    "légume",
    "poulet",
    "œuf",
    "beurre",
    "petit_déjeuner",
    "déjeuner",
    "dîner",
    "carte_bancaire"
  ],
  "hook": {
    "title": "From the Morning Market to the Checkout Counter",
    "content": "At a French neighborhood market (le marché), every food item clicks into place: les fruits, les légumes (any vegetable!), les pommes, les tomates, le poulet (poultry), les œufs, le beurre, le lait, le sucre, le sel. And the three meals tell a tiny story: déjeuner literally means 'to un-fast' (breakfast) — when it drifted to noon (lunch), morning became le petit-déjeuner (little un-fasting), and evening stayed le dîner!",
    "footnotes": [
      {
        "marker": "1",
        "title": "The vanishing F of œuf!",
        "content": "Say un œuf (one egg) and you pronounce the F clearly (/œf/). Make it plural — des œufs — and BOTH the F and the S vanish into a smooth /ø/!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Checkout magic words",
        "content": "The cashier will ask 'Vous réglez comment ?' or 'Par carte ou en espèces ?' (By card or in cash?). Reply 'Par carte bancaire, s'il vous plaît' or 'En espèces'.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Partitive (du beurre, de la viande, des légumes) | Negative (pas de viande) | Payment (par carte / en espèces)",
    "content": "Put your quantity and partitive rules to work at the market: J'achète du poulet, des tomates, six œufs et un kilo de pommes, mais je ne mange pas de viande rouge. And remember the polite shopkeeper question recycling an early Topic 1 verb: Vous désirez ? (What would you like?)",
    "linguist_note": "Notice la poste (feminine) is the post office, while le poste (masculine) is a job position or TV/radio set.",
    "trap_note": "Un légume means ANY vegetable (carrots, zucchini, broccoli), not just beans and lentils!"
  },
  "exercises": [
    {
      "id": "fr5201_e1",
      "type": "matching_pairs",
      "prompt": "Match each market or meal word to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "vegetable",
          "german": "un légume"
        },
        {
          "id": "p2",
          "english": "breakfast",
          "german": "le petit-déjeuner"
        },
        {
          "id": "p3",
          "english": "chicken",
          "german": "le poulet"
        },
        {
          "id": "p4",
          "english": "in cash",
          "german": "en espèces"
        },
        {
          "id": "p5",
          "english": "bank card",
          "german": "la carte bancaire"
        },
        {
          "id": "p6",
          "english": "meal",
          "german": "le repas"
        }
      ],
      "target_answer": "un légume, le petit-déjeuner, le poulet, en espèces, la carte bancaire, le repas",
      "meaning": "Everyday food, meals, and shopping vocabulary",
      "explanation": "These high-frequency nouns cover markets, bakeries, supermarkets, and cafes."
    },
    {
      "id": "fr5201_e2",
      "type": "shift_select",
      "prompt": "How do you ask politely 'Can I pay by bank card?'",
      "options": [
        "Je peux payer par carte bancaire ?",
        "Je peux payer en carte bancaire ?",
        "Je dois payer avec espèces ?",
        "Je peux payer sur carte bancaire ?"
      ],
      "target_answer": "Je peux payer par carte bancaire ?",
      "meaning": "Can I pay by bank card?",
      "explanation": "French pairs par with carte (par carte bancaire) and en with espèces (en espèces)."
    },
    {
      "id": "fr5201_e3",
      "type": "shift_select",
      "prompt": "How do you say 'I don't eat meat, I buy vegetables and eggs'?",
      "options": [
        "Je ne mange pas de viande, j'achète des légumes et des œufs.",
        "Je ne mange pas de la viande, j'achète de légumes et des œufs.",
        "Je ne mange pas du viande, j'achète des légumes et un œufs.",
        "Je mange ne pas de viande, j'achète les légumes et œufs."
      ],
      "target_answer": "Je ne mange pas de viande, j'achète des légumes et des œufs.",
      "meaning": "I don't eat meat, I buy vegetables and eggs.",
      "explanation": "After ne...pas, de la viande strips down to bare de viande; plural 'some' is des."
    },
    {
      "id": "fr5201_e4",
      "type": "transcribe",
      "prompt": "Build this bakery/cafe order:",
      "idea": "'I would like a coffee without sugar and a little milk'",
      "cues": [
        "I would like → Je voudrais",
        "a coffee without sugar → un café sans sucre",
        "and a little milk → et un peu de lait"
      ],
      "idea_parts": [
        "I would like → Je voudrais",
        "a coffee without sugar → un café sans sucre",
        "and a little milk → et un peu de lait"
      ],
      "target_answer": "Je voudrais un café sans sucre et un peu de lait",
      "meaning": "I would like a coffee without sugar and a little milk",
      "word_bank": [
        "Je",
        "voudrais",
        "un",
        "café",
        "sans",
        "sucre",
        "et",
        "un",
        "peu",
        "de",
        "lait",
        "du",
        "sel"
      ],
      "explanation": "Un peu takes bare de (un peu de lait), and sans drops the article completely."
    },
    {
      "id": "fr5201_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Je prépare un bon repas avec des tomates fraîches.",
      "replays": 3,
      "target_answer": "Je prépare un bon repas avec des tomates fraîches.",
      "meaning": "I'm making a good meal with fresh tomatoes.",
      "explanation": "Combines préparer + un bon repas + des tomates."
    }
  ],
  "twist": {
    "prompt": "Recycle 'qualité' and 'marché': say 'The fruits at the market have a very good quality'",
    "target_answer": "Les fruits du marché ont une très bonne qualité",
    "word_bank": [
      "Les",
      "fruits",
      "du",
      "marché",
      "ont",
      "une",
      "très",
      "bonne",
      "qualité",
      "de",
      "supermarché"
    ],
    "explanation": "De + le marché contracts to du marché, and qualité takes feminine bonne."
  },
  "summary": {
    "outcome": "Shop at markets and bakeries, name the three meals, and pay by card or cash.",
    "use_example": {
      "german": "J'achète des légumes frais au marché et je paie par carte bancaire.",
      "english": "I buy fresh vegetables at the market and pay by bank card."
    },
    "takeaway": "Use par carte bancaire or en espèces at checkout, and drop articles after ne...pas.",
    "curiosity_teaser": "Continue the branch to handle airports, hotels, and appointments."
  }
};

export default lesson;
