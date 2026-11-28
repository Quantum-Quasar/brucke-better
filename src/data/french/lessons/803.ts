import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 803,
  "slug": "four-free-suffixes-ique-ie-eux-if",
  "title": "Four Free Suffixes: -ique, -ie, -eux & -if",
  "subtitle": "Convert hundreds of English -ic, -y, -ous, and -ive words into French on sight",
  "phase": 2,
  "shift_categories": [
    "eur",
    "doublet"
  ],
  "word_ids": [
    "pratique",
    "logique",
    "classique",
    "romantique",
    "énergie",
    "économie",
    "pharmacie",
    "boulangerie",
    "curieux",
    "délicieux",
    "sérieux",
    "dangereux",
    "actif",
    "sportif",
    "créatif",
    "positif",
    "qualité",
    "société",
    "expérience",
    "différence"
  ],
  "table_word_ids": [
    "pratique",
    "logique",
    "énergie",
    "pharmacie",
    "curieux",
    "délicieux",
    "actif",
    "créatif"
  ],
  "hook": {
    "title": "Four More Keys to the English Vault",
    "content": "You already unlocked -ion, -ation, -ité, -ance, and -eur. Here are four more endings you already own in English that convert cleanly into French: -ic/-ical becomes -ique (pratique, logique), -y becomes feminine -ie (l'énergie, la pharmacie), -ous becomes -eux/-euse (curieux, délicieux), and -ive becomes -if/-ive (actif, créatif).",
    "footnotes": [
      {
        "marker": "1",
        "title": "Why -ique is a learner's best friend",
        "content": "Because -ique already ends in a silent E, it never changes between masculine and feminine: un film romantique, une ville romantique.",
        "interest": true
      },
      {
        "marker": "2",
        "title": "The F ↔ V and X ↔ Z dance",
        "content": "Say F and V out loud — your teeth and lips sit in the exact same spot, V just adds voice! That's why masculine actif flips cleanly to feminine active, and silent-X curieux wakes up as Z in curieuse.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "-ic → -ique | -y → -ie (la) | -ous → -eux/-euse | -ive → -if/-ive",
    "content": "Whenever you reach for an English word ending in -ic, -y, -ous, or -ive, test the French swap before looking anything up! Notice how -ie nouns (l'énergie, l'économie, la pharmacie, la boulangerie) are reliably feminine — just like la qualité, la société, and la différence.",
    "linguist_note": "The shop ending -erie (la boulangerie, la pâtisserie, la librairie) is a special cousin of -ie — every single neighborhood shop in -erie is feminine.",
    "trap_note": "Remember that pratique means 'practical / convenient' (not 'practice'), and sérieux often means 'reliable / conscientious' when describing a person."
  },
  "exercises": [
    {
      "id": "fr803_e1",
      "type": "matching_pairs",
      "prompt": "Match each English word to its French suffix twin:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "practical / convenient",
          "german": "pratique"
        },
        {
          "id": "p2",
          "english": "energy (fem.)",
          "german": "l'énergie"
        },
        {
          "id": "p3",
          "english": "delicious",
          "german": "délicieux"
        },
        {
          "id": "p4",
          "english": "creative (masc.)",
          "german": "créatif"
        },
        {
          "id": "p5",
          "english": "pharmacy (fem.)",
          "german": "la pharmacie"
        },
        {
          "id": "p6",
          "english": "dangerous",
          "german": "dangereux"
        }
      ],
      "target_answer": "pratique, l'énergie, délicieux, créatif, la pharmacie, dangereux",
      "meaning": "Four productive English-to-French suffix bridges",
      "explanation": "-ic→-ique, -y→-ie, -ous→-eux, -ive→-if unlock hundreds of everyday words."
    },
    {
      "id": "fr803_e2",
      "type": "shift_select",
      "prompt": "How does 'curieux' (curious) change when describing 'une expérience' (feminine)?",
      "options": [
        "une expérience curieuse",
        "une expérience curieuxe",
        "une expérience curieuf",
        "une expérience curieue"
      ],
      "target_answer": "une expérience curieuse",
      "meaning": "a curious experience",
      "explanation": "Every -eux adjective switches to -euse in the feminine (curieux → curieuse, sérieux → sérieuse)."
    },
    {
      "id": "fr803_e3",
      "type": "shift_select",
      "prompt": "Pick the correct feminine form of 'actif' for 'une société' (a society / company):",
      "options": [
        "une société active",
        "une société actife",
        "une société actieuse",
        "une société actif"
      ],
      "target_answer": "une société active",
      "meaning": "an active society / company",
      "explanation": "Masculine -if becomes feminine -ive — matching the English spelling!"
    },
    {
      "id": "fr803_e4",
      "type": "transcribe",
      "prompt": "Build this sentence using our -ique and -ie bridges:",
      "idea": "'This bakery is very convenient and delicious'",
      "cues": [
        "This bakery → Cette boulangerie",
        "is very convenient → est très pratique",
        "and delicious (fem.) → et délicieuse"
      ],
      "idea_parts": [
        "This bakery → Cette boulangerie",
        "is very convenient → est très pratique",
        "and delicious → et délicieuse"
      ],
      "target_answer": "Cette boulangerie est très pratique et délicieuse",
      "meaning": "This bakery is very convenient and delicious",
      "word_bank": [
        "Cette",
        "boulangerie",
        "est",
        "très",
        "pratique",
        "et",
        "délicieuse",
        "délicieux",
        "pharmacie"
      ],
      "explanation": "Boulangerie is feminine, so délicieux becomes délicieuse, while pratique stays the same."
    },
    {
      "id": "fr803_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "C'est une idée logique et positive.",
      "replays": 3,
      "target_answer": "C'est une idée logique et positive.",
      "meaning": "It's a logical and positive idea.",
      "explanation": "Idée is feminine: logique stays unchanged, and positif flips to positive."
    }
  ],
  "twist": {
    "prompt": "Recycle an early Topic 6 word (la qualité) with our new bridges: 'This classical music has a great quality'",
    "target_answer": "Cette musique classique a une grande qualité",
    "word_bank": [
      "Cette",
      "musique",
      "classique",
      "a",
      "une",
      "grande",
      "qualité",
      "logique",
      "société"
    ],
    "explanation": "Musique, classique, and qualité all line up cleanly in the feminine."
  },
  "summary": {
    "outcome": "Convert English -ic, -y, -ous, and -ive words into French -ique, -ie, -eux, and -if on sight.",
    "use_example": {
      "german": "Cette boulangerie est très pratique et délicieuse.",
      "english": "This bakery is very convenient and delicious."
    },
    "takeaway": "Four suffix bridges multiply your French vocabulary without rote memorization.",
    "curiosity_teaser": "Next up: navigate politeness with vous and tu."
  }
};

export default lesson;
