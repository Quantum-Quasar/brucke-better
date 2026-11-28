import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 2103,
  "slug": "superlatives-and-bon-bien-split",
  "title": "Superlatives & The Bon/Bien — Meilleur/Mieux Split",
  "subtitle": "Say 'the most' and 'the best in the city' — and lock in meilleur vs. mieux for good",
  "phase": 5,
  "shift_categories": [
    "eur",
    "doublet"
  ],
  "word_ids": [
    "meilleur",
    "mieux",
    "pire",
    "qualité",
    "différence",
    "joli",
    "vieux",
    "chaleur"
  ],
  "table_word_ids": [
    "meilleur",
    "mieux",
    "pire",
    "qualité",
    "différence"
  ],
  "hook": {
    "title": "Just Put le / la / les in Front — and Use de for 'In'!",
    "content": "You already know plus grand (bigger) and moins cher (less expensive). To turn any comparison into a superlative ('the biggest', 'the least expensive'), simply place le, la, or les in front: le plus grand, la moins chère! And here is one tiny rule that instantly makes you sound native: 'the best café IN Paris' is ALWAYS le meilleur café DE Paris — French uses de, never dans, after a superlative!",
    "footnotes": [
      {
        "marker": "1",
        "title": "Why you never say *plus bon or *plus bien",
        "content": "Just as English refuses 'more good' and uses 'better', French splits it into two: bon (good thing) → meilleur (better thing); bien (done well) → mieux (done better). That single split solves one of the top A2 mistakes!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Aimer bien vs. Aimer",
        "content": "Counter-intuitively, adding bien softens aimer! J'aime Marie = 'I love Marie', while J'aime bien Marie = 'I really like Marie (as a friend)'.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Bon → Meilleur → Le meilleur de | Bien → Mieux → Le mieux | Mauvais → Pire → Le pire",
    "content": "Check what you're describing: if it's a NOUN (la qualité, le café, le restaurant), use bon / meilleur(e)(s) (la meilleure qualité). If it's a VERB/ACTION (parler, dormir, chanter), use bien / mieux (Tu parles mieux français). Notice the clean difference: C'est une grande différence !",
    "linguist_note": "If the adjective sits AFTER the noun, repeat le/la/les: la ville la plus romantique du monde (literally 'the city the most romantic of the world').",
    "trap_note": "Never say *le plus bon (use le meilleur), never say *le plus bien (use le mieux), and never use dans after a superlative (use de: le plus vieux pont de Paris)."
  },
  "exercises": [
    {
      "id": "fr2103_e1",
      "type": "matching_pairs",
      "prompt": "Match each English superlative or comparison to its French twin:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "the best coffee in Paris",
          "german": "le meilleur café de Paris"
        },
        {
          "id": "p2",
          "english": "she speaks better",
          "german": "elle parle mieux"
        },
        {
          "id": "p3",
          "english": "the worst movie of the year",
          "german": "le pire film de l'année"
        },
        {
          "id": "p4",
          "english": "the prettiest flower",
          "german": "la plus jolie fleur"
        },
        {
          "id": "p5",
          "english": "the oldest bridge",
          "german": "le plus vieux pont"
        }
      ],
      "target_answer": "le meilleur café de Paris, elle parle mieux, le pire film de l'année, la plus jolie fleur, le plus vieux pont",
      "meaning": "Superlatives and irregular comparatives",
      "explanation": "Meilleur upgrades nouns (bon); mieux upgrades actions (bien); superlatives take de for 'in'."
    },
    {
      "id": "fr2103_e2",
      "type": "shift_select",
      "prompt": "Which sentence correctly says 'You sing better than me'?",
      "options": [
        "Tu chantes mieux que moi.",
        "Tu chantes meilleur que moi.",
        "Tu chantes plus bien que moi.",
        "Tu chantes le meilleur que moi."
      ],
      "target_answer": "Tu chantes mieux que moi.",
      "meaning": "You sing better than me.",
      "explanation": "Singing is an action (verb), so use the adverb mieux — never meilleur or *plus bien."
    },
    {
      "id": "fr2103_e3",
      "type": "shift_select",
      "prompt": "How do you say 'This is the best bakery in the neighborhood'?",
      "options": [
        "C'est la meilleure boulangerie du quartier.",
        "C'est la plus bonne boulangerie dans le quartier.",
        "C'est le meilleur boulangerie du quartier.",
        "C'est la mieux boulangerie du quartier."
      ],
      "target_answer": "C'est la meilleure boulangerie du quartier.",
      "meaning": "This is the best bakery in the neighborhood.",
      "explanation": "Boulangerie is feminine → la meilleure, and 'in the neighborhood' becomes du quartier (de + le)."
    },
    {
      "id": "fr2103_e4",
      "type": "transcribe",
      "prompt": "Build this sentence recycling 'qualité' and 'différence':",
      "idea": "'The difference is the better quality'",
      "cues": [
        "The difference → La différence,",
        "is → c'est",
        "the best quality → la meilleure qualité"
      ],
      "idea_parts": [
        "The difference → La différence,",
        "is → c'est",
        "the best quality → la meilleure qualité"
      ],
      "target_answer": "La différence c'est la meilleure qualité",
      "meaning": "The difference is the best quality",
      "word_bank": [
        "La",
        "différence",
        "c'est",
        "la",
        "meilleure",
        "qualité",
        "mieux",
        "pire"
      ],
      "explanation": "Qualité is feminine, so meilleur takes -e: la meilleure qualité."
    },
    {
      "id": "fr2103_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "C'est le plus joli jardin de la ville.",
      "replays": 3,
      "target_answer": "C'est le plus joli jardin de la ville.",
      "meaning": "It's the prettiest garden in the city.",
      "explanation": "Le plus joli + de la ville — superlatives always use de for 'in'."
    }
  ],
  "twist": {
    "prompt": "Combine 'mieux' and 'chaleur': say 'I sleep better without heat'",
    "target_answer": "Je dors mieux sans chaleur",
    "word_bank": [
      "Je",
      "dors",
      "mieux",
      "sans",
      "chaleur",
      "meilleur",
      "pire"
    ],
    "explanation": "Dors is a verb, so 'better' is mieux — recycled with sans chaleur!"
  },
  "summary": {
    "outcome": "Form superlatives with le/la/les + de and keep bon/meilleur separate from bien/mieux.",
    "use_example": {
      "german": "C'est le meilleur café de Paris et tu parles mieux français.",
      "english": "It's the best coffee in Paris and you speak French better."
    },
    "takeaway": "Meilleur upgrades nouns, mieux upgrades actions, and superlatives always use de for 'in'.",
    "curiosity_teaser": "Next up: replace phrases effortlessly with en and y."
  }
};

export default lesson;
