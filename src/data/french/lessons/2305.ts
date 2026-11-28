import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 2305,
  "slug": "imperative-commands-and-pronouns",
  "title": "The Imperative: Commands & Pronouns Bouncing Right",
  "subtitle": "Drop the subject to give commands — and watch pronouns bounce right with a hyphen (or snap left after ne)",
  "phase": 5,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "sois",
    "aie",
    "sache",
    "droite",
    "gauche",
    "tout_droit",
    "erreur",
    "chance"
  ],
  "table_word_ids": [
    "sois",
    "aie",
    "sache",
    "droite",
    "gauche"
  ],
  "hook": {
    "title": "Drop the Subject — You Already Know 95% of Commands",
    "content": "Want to tell someone 'Speak!', 'Let's go!', or 'Turn right!'? Just take the normal tu, nous, or vous present form and drop the pronoun: Parle ! Allons-y ! Tournez à droite ! There are only two tiny spelling quirks: (1) on tu commands of -er verbs (and aller), drop the silent final -s (Parle ! Va !); (2) just three verbs use short irregular stems: être (sois / soyons / soyez), avoir (aie / ayons / ayez), and savoir (sache / sachons / sachez).",
    "footnotes": [
      {
        "marker": "1",
        "title": "The bounce-right vs. snap-left rule",
        "content": "In a positive command, pronouns bounce to the RIGHT with a hyphen, and me/te become stronger moi/toi: Donne-moi ! Lève-toi ! Allons-y ! The instant you make it negative, they snap right back LEFT: Ne t'inquiète pas ! Ne le fais pas !",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Everyday phrases you already know",
        "content": "Excusez-moi, Pardonnez-moi, Dépêche-toi (Hurry up!), and N'aie pas peur (Don't be afraid!) are all imperatives!",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Positive: Verb-pronoun (Donne-moi, Lève-toi) | Negative: Ne + pronoun + verb + pas",
    "content": "Use imperatives for directions (Allez tout droit, puis tournez à gauche !), warm encouragement (Sois patient ! N'aie pas peur !), and everyday requests (Parle-moi ! Regarde-le !). Notice how clean the rhythm is: no new tense to learn — just drop the subject and watch where the pronoun stands.",
    "linguist_note": "If a tu -er command is followed by en or y, the dropped -s comes back briefly just to make pronunciation smooth: Vas-y ! (Go ahead!), Manges-en ! (Eat some!).",
    "trap_note": "Never write *Parles! (drop the -s on tu -er commands → Parle!) and never put moi in a negative command (*Ne donne-moi pas → Ne me donne pas!)."
  },
  "exercises": [
    {
      "id": "fr2305_e1",
      "type": "matching_pairs",
      "prompt": "Match each French command to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "Give it to me! (tu)",
          "german": "Donne-le-moi !"
        },
        {
          "id": "p2",
          "english": "Don't be afraid! (tu)",
          "german": "N'aie pas peur !"
        },
        {
          "id": "p3",
          "english": "Be calm! (vous)",
          "german": "Soyez calme !"
        },
        {
          "id": "p4",
          "english": "Let's go!",
          "german": "Allons-y !"
        },
        {
          "id": "p5",
          "english": "Don't worry! (tu)",
          "german": "Ne t'inquiète pas !"
        }
      ],
      "target_answer": "Donne-le-moi !, N'aie pas peur !, Soyez calme !, Allons-y !, Ne t'inquiète pas !",
      "meaning": "Positive and negative imperative commands",
      "explanation": "Pronouns bounce right with a hyphen in positive commands and snap left in negative commands."
    },
    {
      "id": "fr2305_e2",
      "type": "shift_select",
      "prompt": "How do you tell a close friend (tu) 'Speak to me!'?",
      "options": [
        "Parle-moi !",
        "Parles-moi !",
        "Me parle !",
        "Parle-me !"
      ],
      "target_answer": "Parle-moi !",
      "meaning": "Speak to me!",
      "explanation": "Drop the -s on tu -er commands (Parle) and bounce me to the right as -moi."
    },
    {
      "id": "fr2305_e3",
      "type": "shift_select",
      "prompt": "Now flip 'Lève-toi !' (Get up!) into the negative 'Don't get up!':",
      "options": [
        "Ne te lève pas !",
        "Ne lève-toi pas !",
        "Ne toi lève pas !",
        "Lève-toi pas !"
      ],
      "target_answer": "Ne te lève pas !",
      "meaning": "Don't get up!",
      "explanation": "In a negative command, the pronoun snaps back to the left of the verb as te: Ne te lève pas !"
    },
    {
      "id": "fr2305_e4",
      "type": "transcribe",
      "prompt": "Give polite directions using our early direction words:",
      "idea": "'Go straight ahead, then turn right'",
      "cues": [
        "Go straight ahead → Allez tout droit,",
        "then → puis",
        "turn right → tournez à droite"
      ],
      "idea_parts": [
        "Go straight ahead → Allez tout droit,",
        "then → puis",
        "turn right → tournez à droite"
      ],
      "target_answer": "Allez tout droit puis tournez à droite",
      "meaning": "Go straight ahead, then turn right",
      "word_bank": [
        "Allez",
        "tout",
        "droit",
        "puis",
        "tournez",
        "à",
        "droite",
        "gauche",
        "Sois"
      ],
      "explanation": "Drop vous from Vous allez / Vous tournez and you have crisp, polite directions."
    },
    {
      "id": "fr2305_e5",
      "type": "dictation",
      "prompt": "Listen and type the French encouragement:",
      "spoken": "Sois patient et n'aie pas peur !",
      "replays": 3,
      "target_answer": "Sois patient et n'aie pas peur !",
      "meaning": "Be patient and don't be afraid!",
      "explanation": "Uses two of the three irregular imperative stems: sois (être) and aie (avoir)."
    }
  ],
  "twist": {
    "prompt": "Give friendly advice recycling 'erreur' and 'chance': say 'Don't be afraid of mistakes, try your luck!' (Build: 'Be positive and don't forget your chance')",
    "target_answer": "Sois positif et n'oublie pas ta chance",
    "word_bank": [
      "Sois",
      "positif",
      "et",
      "n'oublie",
      "pas",
      "ta",
      "chance",
      "erreur",
      "Aie"
    ],
    "explanation": "Irregular imperative Sois + negative -er imperative n'oublie pas (no -s!)."
  },
  "summary": {
    "outcome": "Give positive and negative commands and place pronouns right with a hyphen or left after ne.",
    "use_example": {
      "german": "Donne-le-moi, sois patient, et ne t'inquiète pas !",
      "english": "Give it to me, be patient, and don't worry!"
    },
    "takeaway": "Drop the subject (and -s on tu -er); pronouns bounce right in positive commands and snap left in negative ones.",
    "curiosity_teaser": "Next up: talk about daily routines with reflexive verbs."
  }
};

export default lesson;
