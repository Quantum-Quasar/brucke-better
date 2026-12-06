import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1105,
  "slug": "describing-people-and-personality",
  "title": "Describing People & Personality",
  "subtitle": "Avoir owns hair and eyes, être owns character — plus the beau/bel and nouveau/nouvel vowel bridge",
  "phase": 3,
  "shift_categories": [
    "doublet",
    "eur"
  ],
  "word_ids": [
    "cheveux",
    "yeux",
    "blond",
    "brun",
    "long",
    "court",
    "sympa",
    "drôle",
    "timide",
    "calme",
    "triste",
    "heureux",
    "nouvel",
    "vieux",
    "joli",
    "adorable",
    "vert",
    "bonheur"
  ],
  "table_word_ids": [
    "cheveux",
    "yeux",
    "blond",
    "brun",
    "sympa",
    "drôle",
    "timide",
    "heureux"
  ],
  "hook": {
    "title": "Avoir for Features, Être for Who You Are",
    "content": "To describe someone in French, split the picture in two: you HAVE your hair and eyes (Elle a les cheveux longs et les yeux verts — always with les!), and you ARE your personality (Il est sympa, drôle et calme). Notice how easy the character words are: drôle (droll/funny), timide (timid/shy), calme (calm), and heureux (happy — built on the exact same root as le bonheur!).",
    "footnotes": [
      {
        "marker": "1",
        "title": "Why sympa does not mean 'sympathetic'",
        "content": "Sympa (short for sympathique) is the #1 French compliment for a person — it means warm, friendly, and nice to be around.",
        "interest": true
      },
      {
        "marker": "2",
        "title": "The vowel-bridge trick: beau → bel, nouveau → nouvel, vieux → vieil",
        "content": "Before a masculine noun starting with a vowel or silent H, French smooths out the vowel clash with an L: un bel hôtel, un nouvel ami, un vieil arbre.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Avoir + les cheveux / les yeux + Adjective | Être + Personality",
    "content": "Because les cheveux and les yeux are masculine plural, their adjectives take -s: les cheveux blonds, les cheveux courts, les yeux verts. Meanwhile, adjectives ending in -e (drôle, timide, calme, triste, adorable) stay identical for masculine and feminine, while heureux flips to heureuse and long adds -ue (longue).",
    "linguist_note": "In French, you can say Elle est blonde (with être) OR Elle a les cheveux blonds (with avoir) — both are completely natural.",
    "trap_note": "Never drop the article: *Elle a cheveux longs is wrong. For a specific feature, use les: Elle a les cheveux longs, les yeux verts. Des also occurs with avoir for hair and eyes: Elle a des cheveux longs, des yeux verts."
  },
  "exercises": [
    {
      "id": "fr1105_e1",
      "type": "matching_pairs",
      "prompt": "Match each French description to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "green eyes",
          "german": "les yeux verts"
        },
        {
          "id": "p2",
          "english": "short hair",
          "german": "les cheveux courts"
        },
        {
          "id": "p3",
          "english": "nice / friendly",
          "german": "sympa"
        },
        {
          "id": "p4",
          "english": "funny",
          "german": "drôle"
        },
        {
          "id": "p5",
          "english": "happy (masc.)",
          "german": "heureux"
        },
        {
          "id": "p6",
          "english": "shy / timid",
          "german": "timide"
        }
      ],
      "target_answer": "les yeux verts, les cheveux courts, sympa, drôle, heureux, timide",
      "meaning": "Core appearance and personality vocabulary",
      "explanation": "Avoir + les cheveux/les yeux describes features; être + adjective describes character."
    },
    {
      "id": "fr1105_e2",
      "type": "shift_select",
      "prompt": "How do you say 'She has long dark hair' in French?",
      "options": [
        "Elle a les cheveux longs et bruns.",
        "Elle est les cheveux longs et bruns.",
        "Elle a des cheveux long et brun.",
        "Elle a la cheveu longue et brune."
      ],
      "target_answer": "Elle a les cheveux longs et bruns.",
      "meaning": "She has long dark hair.",
      "explanation": "Use avoir + les cheveux (masculine plural), so both longs and bruns take -s."
    },
    {
      "id": "fr1105_e3",
      "type": "shift_select",
      "prompt": "Which form of 'nouveau' fits smoothly before 'ami' (masculine, starts with a vowel)?",
      "options": [
        "un nouvel ami",
        "un nouveau ami",
        "un nouvelle ami",
        "un nouveaux ami"
      ],
      "target_answer": "un nouvel ami",
      "meaning": "a new friend",
      "explanation": "Before a masculine vowel sound, nouveau becomes nouvel (just like beau → bel and vieux → vieil)."
    },
    {
      "id": "fr1105_e4",
      "type": "transcribe",
      "prompt": "Build this description of a friend:",
      "idea": "'My new friend is very nice and funny'",
      "cues": [
        "My new friend → Mon nouvel ami",
        "is very nice → est très sympa",
        "and funny → et drôle"
      ],
      "idea_parts": [
        "My new friend → Mon nouvel ami",
        "is very nice → est très sympa",
        "and funny → et drôle"
      ],
      "target_answer": "Mon nouvel ami est très sympa et drôle",
      "meaning": "My new friend is very nice and funny",
      "word_bank": [
        "Mon",
        "nouvel",
        "ami",
        "est",
        "très",
        "sympa",
        "et",
        "drôle",
        "nouveau",
        "triste"
      ],
      "explanation": "Nouvel bridges the vowel before ami, and sympa + drôle describe personality with être."
    },
    {
      "id": "fr1105_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Ma sœur est calme et heureuse.",
      "replays": 3,
      "target_answer": "Ma sœur est calme et heureuse.",
      "meaning": "My sister is calm and happy.",
      "explanation": "Calme already ends in -e, while heureux becomes heureuse for ma sœur."
    }
  ],
  "twist": {
    "prompt": "Recycle 'joli' and 'vert' from earlier topics: say 'This pretty cat has green eyes'",
    "target_answer": "Ce joli chat a les yeux verts",
    "word_bank": [
      "Ce",
      "joli",
      "chat",
      "a",
      "les",
      "yeux",
      "verts",
      "est",
      "cheveux"
    ],
    "explanation": "Joli sits before the noun (BAGS), and avoir + les yeux verts describes eye color."
  },
  "summary": {
    "outcome": "Describe hair and eyes with avoir, character with être, and smooth vowels with bel/nouvel/vieil.",
    "use_example": {
      "german": "Mon nouvel ami a les yeux verts et il est très sympa.",
      "english": "My new friend has green eyes and he is very nice."
    },
    "takeaway": "Avoir owns features (les cheveux, les yeux); être owns personality.",
    "curiosity_teaser": "Next up: talk about plans with the near future."
  }
};

export default lesson;
