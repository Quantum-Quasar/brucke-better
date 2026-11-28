import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 2003,
  "slug": "time-boxes-depuis-pendant-pour-dans-en",
  "title": "Time Boxes: Depuis, Pendant, Pour, Dans & En",
  "subtitle": "Never confuse English 'for' or 'in' again with five crystal-clear French time lenses",
  "phase": 4,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "pendant",
    "jusqu_a",
    "expérience",
    "réalité",
    "continuer",
    "participer"
  ],
  "table_word_ids": [
    "pendant",
    "jusqu_a",
    "expérience",
    "réalité",
    "continuer"
  ],
  "hook": {
    "title": "Five Time Words English Squishes into 'For' and 'In'",
    "content": "English overloads 'for' and 'in' — French gives each idea its own sharp tool. (1) depuis = started in the past and STILL going right now (J'habite ici depuis trois ans). (2) pendant = a closed block of time, start to finish (J'ai dormi pendant huit heures). (3) pour = a planned future stay (Je pars à Lyon pour deux jours). (4) dans = a countdown until something starts (Le train part dans dix minutes). (5) en = how fast you finish a task (J'ai lu ce livre en deux jours). Plus jusqu'à = up until a deadline!",
    "footnotes": [
      {
        "marker": "1",
        "title": "The dans vs. en shortcut",
        "content": "Ask yourself: am I counting down to the start (dans dix minutes = 10 minutes from now), or timing how long the job takes (en dix minutes = completed in 10 minutes flat)?",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Why pendant loves passé composé",
        "content": "If an experience is finished ('I lived in Paris for two years'), it's a closed box — use pendant (J'ai habité à Paris pendant deux ans), never depuis!",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Depuis (Still Going) | Pendant (Closed Block) | Pour (Planned Future) | Dans (Countdown) | En (Speed)",
    "content": "Test every time phrase against those five pictures and you'll nail it every time. Example: En réalité, je travaille sur ce projet depuis lundi, je vais continuer jusqu'à vendredi, et je peux le finir en deux heures.",
    "linguist_note": "Jusqu'à contracts with le to jusqu'au (jusqu'au mois prochain = until next month).",
    "trap_note": "Never use pour for past durations! 'I studied for three hours' is ALWAYS J'ai étudié pendant trois heures — save pour for future plans like Je viens pour une semaine."
  },
  "exercises": [
    {
      "id": "fr2003_e1",
      "type": "matching_pairs",
      "prompt": "Match each French time box to its exact meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "for 2 years (and still now)",
          "german": "depuis deux ans"
        },
        {
          "id": "p2",
          "english": "for 2 hours (finished block)",
          "german": "pendant deux heures"
        },
        {
          "id": "p3",
          "english": "for 3 days (planned future stay)",
          "german": "pour trois jours"
        },
        {
          "id": "p4",
          "english": "in 10 minutes (countdown)",
          "german": "dans dix minutes"
        },
        {
          "id": "p5",
          "english": "in 20 minutes (completion speed)",
          "german": "en vingt minutes"
        },
        {
          "id": "p6",
          "english": "until tomorrow",
          "german": "jusqu'à demain"
        }
      ],
      "target_answer": "depuis deux ans, pendant deux heures, pour trois jours, dans dix minutes, en vingt minutes, jusqu'à demain",
      "meaning": "Six essential French time prepositions",
      "explanation": "Each preposition maps to one clean visual timeline."
    },
    {
      "id": "fr2003_e2",
      "type": "shift_select",
      "prompt": "You want to say 'The train leaves in five minutes' (countdown). Which preposition?",
      "options": [
        "Le train part dans cinq minutes.",
        "Le train part en cinq minutes.",
        "Le train part pendant cinq minutes.",
        "Le train part depuis cinq minutes."
      ],
      "target_answer": "Le train part dans cinq minutes.",
      "meaning": "The train leaves in five minutes.",
      "explanation": "Dans counts down from now until the event starts."
    },
    {
      "id": "fr2003_e3",
      "type": "shift_select",
      "prompt": "How do you say 'I finished the project in two days' (how fast you did it)?",
      "options": [
        "J'ai fini le projet en deux jours.",
        "J'ai fini le projet dans deux jours.",
        "J'ai fini le projet depuis deux jours.",
        "J'ai fini le projet pour deux jours."
      ],
      "target_answer": "J'ai fini le projet en deux jours.",
      "meaning": "I finished the project in two days.",
      "explanation": "En measures how quickly an entire task was completed."
    },
    {
      "id": "fr2003_e4",
      "type": "transcribe",
      "prompt": "Build this sentence recycling 'participer' and 'jusqu'à':",
      "idea": "'We are going to participate until noon'",
      "cues": [
        "We are going to participate → Nous allons participer",
        "until noon → jusqu'à midi"
      ],
      "idea_parts": [
        "We are going to participate → Nous allons participer",
        "until noon → jusqu'à midi"
      ],
      "target_answer": "Nous allons participer jusqu'à midi",
      "meaning": "We are going to participate until noon",
      "word_bank": [
        "Nous",
        "allons",
        "participer",
        "jusqu'à",
        "midi",
        "pendant",
        "depuis"
      ],
      "explanation": "Jusqu'à marks the clear stopping point (midi)."
    },
    {
      "id": "fr2003_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "J'ai travaillé pendant trois heures aujourd'hui.",
      "replays": 3,
      "target_answer": "J'ai travaillé pendant trois heures aujourd'hui.",
      "meaning": "I worked for three hours today.",
      "explanation": "A finished block of three hours takes pendant."
    }
  ],
  "twist": {
    "prompt": "Recycle 'réalité' and 'continuer': say 'In reality, I have been continuing for two months'",
    "target_answer": "En réalité je continue depuis deux mois",
    "word_bank": [
      "En",
      "réalité",
      "je",
      "continue",
      "depuis",
      "deux",
      "mois",
      "pendant",
      "expérience"
    ],
    "explanation": "Ongoing action started 2 months ago and still true now → present tense + depuis."
  },
  "summary": {
    "outcome": "Choose accurately among depuis, pendant, pour, dans, en, and jusqu'à.",
    "use_example": {
      "german": "J'habite ici depuis deux ans et le train part dans dix minutes.",
      "english": "I've lived here for two years and the train leaves in ten minutes."
    },
    "takeaway": "Each English 'for' or 'in' maps to one clean French timeline.",
    "curiosity_teaser": "Next up: compare anything with plus, moins, and aussi."
  }
};

export default lesson;
