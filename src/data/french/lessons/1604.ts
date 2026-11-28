import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1604,
  "slug": "parts-of-day-clock-frequency",
  "title": "Parts of the Day, Clock & Frequency",
  "subtitle": "Tick vs. stretch (jour/journée, matin/matinée), midi & minuit, and everyday rhythm words",
  "phase": 4,
  "shift_categories": [
    "e",
    "doublet"
  ],
  "word_ids": [
    "matinée",
    "journée",
    "soirée",
    "année",
    "midi",
    "minuit",
    "tôt",
    "toujours",
    "souvent",
    "parfois",
    "hiver",
    "chaleur",
    "préparer",
    "participer"
  ],
  "table_word_ids": [
    "matinée",
    "journée",
    "soirée",
    "année",
    "midi",
    "minuit",
    "tôt",
    "toujours",
    "souvent",
    "parfois"
  ],
  "hook": {
    "title": "Counting Ticks vs. Living Through the Stretch",
    "content": "Why does French have BOTH un jour and une journée, un an and une année, un matin and une matinée, un soir and une soirée? Think of a clock vs. a movie: the short masculine word counts ticks (trois jours, vingt ans, ce matin), while the feminine -ée word feels the whole stretch of time you live through (toute la journée, bonne soirée, bonne année!).",
    "footnotes": [
      {
        "marker": "1",
        "title": "You already speak -ée in English!",
        "content": "English borrowed matinée (a daytime show) and soirée (an evening gathering) straight from French — both feel like an experience, not a number on a calendar.",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Midi, minuit, et quart, et demie",
        "content": "Never say douze heures for noon or zéro heure for midnight — say à midi and à minuit. Add et quart (:15), et demie (:30), or moins le quart (:45) to tell time like a local.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Short = Count (3 jours) | -ée = Whole Stretch (toute la journée) | Frequency Sits After the Verb",
    "content": "Use le matin / le soir for habits ('in the mornings / evenings'), and place frequency adverbs — toujours (always), souvent (often), parfois (sometimes) — right after the conjugated verb: Je me lève toujours tôt, même en hiver! (I always get up early, even in winter!)",
    "linguist_note": "Tôt (early) is the exact root hiding inside bientôt (soon — literally 'well-early').",
    "trap_note": "Say 'Bonjour' when arriving (a quick tick of greeting), and 'Bonne journée !' when leaving (wishing someone a great whole stretch of day ahead!)."
  },
  "exercises": [
    {
      "id": "fr1604_e1",
      "type": "matching_pairs",
      "prompt": "Match each time or rhythm expression to its meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "Have a great day! (stretch)",
          "german": "Bonne journée !"
        },
        {
          "id": "p2",
          "english": "at noon",
          "german": "à midi"
        },
        {
          "id": "p3",
          "english": "at midnight",
          "german": "à minuit"
        },
        {
          "id": "p4",
          "english": "early",
          "german": "tôt"
        },
        {
          "id": "p5",
          "english": "always / still",
          "german": "toujours"
        },
        {
          "id": "p6",
          "english": "often",
          "german": "souvent"
        }
      ],
      "target_answer": "Bonne journée !, à midi, à minuit, tôt, toujours, souvent",
      "meaning": "Time stretches, clock anchors, and frequency adverbs",
      "explanation": "-ée words express duration; midi/minuit anchor the clock; toujours/souvent set your routine."
    },
    {
      "id": "fr1604_e2",
      "type": "shift_select",
      "prompt": "Which sentence correctly uses 'jour' vs. 'journée'?",
      "options": [
        "J'ai travaillé toute la journée pendant trois jours.",
        "J'ai travaillé tout le jour pendant trois journées.",
        "J'ai travaillé toute la jour pendant trois journées.",
        "J'ai travaillé tout le journée pendant trois jours."
      ],
      "target_answer": "J'ai travaillé toute la journée pendant trois jours.",
      "meaning": "I worked all day long for three days.",
      "explanation": "Toute la journée = the whole stretch of the day; trois jours = counting three ticks."
    },
    {
      "id": "fr1604_e3",
      "type": "shift_select",
      "prompt": "Where does 'souvent' (often) sit in 'We often participate in the morning'?",
      "options": [
        "Nous participons souvent le matin.",
        "Nous souvent participons le matin.",
        "Souvent nous participons à le matin.",
        "Nous participons le souvent matin."
      ],
      "target_answer": "Nous participons souvent le matin.",
      "meaning": "We often participate in the mornings.",
      "explanation": "Frequency adverbs (toujours, souvent) sit right after the conjugated verb."
    },
    {
      "id": "fr1604_e4",
      "type": "transcribe",
      "prompt": "Build this everyday habit sentence:",
      "idea": "'Usually I prepare lunch at noon'",
      "cues": [
        "Always → Toujours? No, let's use 'I always prepare lunch at noon': Je prépare toujours",
        "lunch → le déjeuner",
        "at noon → à midi"
      ],
      "idea_parts": [
        "I always prepare → Je prépare toujours",
        "lunch → le déjeuner",
        "at noon → à midi"
      ],
      "target_answer": "Je prépare toujours le déjeuner à midi",
      "meaning": "I always prepare lunch at noon",
      "word_bank": [
        "Je",
        "prépare",
        "toujours",
        "le",
        "déjeuner",
        "à",
        "midi",
        "minuit",
        "parfois"
      ],
      "explanation": "Toujours sits right after prépare, and 'at noon' is always à midi."
    },
    {
      "id": "fr1604_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Parfois, il fait très froid en hiver.",
      "replays": 3,
      "target_answer": "Parfois, il fait très froid en hiver.",
      "meaning": "Sometimes it is very cold in winter.",
      "explanation": "Parfois can open a sentence cleanly, and hiver takes en hiver."
    }
  ],
  "twist": {
    "prompt": "Wish someone a great evening after a warm day: build 'We spent a lovely evening without heat'",
    "target_answer": "Nous avons passé une belle soirée sans chaleur",
    "word_bank": [
      "Nous",
      "avons",
      "passé",
      "une",
      "belle",
      "soirée",
      "sans",
      "chaleur",
      "soir",
      "hiver"
    ],
    "explanation": "Soirée captures the whole evening experience (feminine → une belle soirée)."
  },
  "summary": {
    "outcome": "Distinguish tick vs. stretch (jour/journée, matin/matinée), tell time with midi/minuit, and place frequency adverbs.",
    "use_example": {
      "german": "Je prépare toujours le déjeuner à midi et je passe une belle soirée.",
      "english": "I always make lunch at noon and spend a lovely evening."
    },
    "takeaway": "Short masculine words count ticks; -ée feminine words feel the whole stretch of time.",
    "curiosity_teaser": "Next up: unlock the everyday past tense with -é."
  }
};

export default lesson;
