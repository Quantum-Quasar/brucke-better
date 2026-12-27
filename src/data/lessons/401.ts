import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 401,
  "slug": "donner-bad-and-du",
  "title": "Donner, Bad & Du",
  "subtitle": "thunder-day, bath towns, and the thou you already speak",
  "phase": 1,
  "shift_categories": [
    "th_to_d"
  ],
  "word_ids": [
    "donner",
    "bad",
    "du",
    "danken",
    "denken",
    "bruder",
    "drei",
    "mund",
    "kleid",
    "monat",
    "darm",
    "pfirsich",
    "pflanze"
  ],
  "table_word_ids": [
    "donner",
    "bad",
    "du",
    "danken",
    "denken",
    "mund",
    "kleid",
    "monat",
    "bruder",
    "drei",
    "darm",
    "pfirsich",
    "pflanze",
    "noch",
    "kostenlos",
    "diebstahl"
  ],
  "hook": {
    "title": "Thor Kept His Day, Lost His Name",
    "content": "English named Thursday after the thunder god Thor — Thor's day. German named the same day after the god's weapon: Donner (thunder) + Tag (day) = Donnerstag. Two languages, one god, one shift: his English name kept the TH his German audience hardened into D. And the D's keep coming: Bad (bath) gave Germany its spa towns — Baden-Baden literally says 'bath-bath'. Du is thou — same word, same ancient -st verb ending (thou hast ↔ du hast).",
    "footnotes": [
      {
        "marker": "1",
        "title": "The Reindeer Spell It Out",
        "interest": true,
        "content": "Santa's reindeer 'Donner and Blitzen' are simply Thunder and Lightning — the German words, kept alive in English pop culture since the 1823 poem. Donnerstag means Thunder-day; Blitzen means lightning."
      }
    ]
  },
  "pattern": {
    "title": "Culture Words Through the D-Lens",
    "content": "The TH → D shift is not just body parts and function words — it runs through culture. Thunder → Donner, bath → Bad (the verb is baden, 'to bathe'; final -d is pronounced [t]: Bad sounds like 'baht'), thou → du with thee → dich/dir. And the think/thank pair shines again: danken (to thank) is just 'a good thought' spoken aloud — ich danke dir, I thank thee. Three, drei, counts itself.\n\nTo say that you have a brother, start with du hast. A brother is ein Bruder, but as the object of haben the masculine article changes to einen: einen Bruder.",
    "footnotes": [],
    "linguist_note": "German weekday names are a cultural fossil map: Donnerstag (Thunder's day) kept Thor's element where English kept Thor's name. Mittwoch replaced Woden with 'mid-week' — the one weekday that broke the god-name pattern entirely."
  },
  "exercises": [
    {
      "id": "l401_e1",
      "type": "matching_pairs",
      "prompt": "Match the words through the TH → D lens — the culture set, plus three everyday arrivals. Then recall earlier vocabulary in the short phrases:",
      "matching_pairs": [
        {
          "id": "db1",
          "english": "thunder",
          "german": "Donner"
        },
        {
          "id": "db2",
          "english": "bath",
          "german": "Bad"
        },
        {
          "id": "db3",
          "english": "thou",
          "german": "du"
        },
        {
          "id": "db4",
          "english": "to thank",
          "german": "danken"
        },
        {
          "id": "db5",
          "english": "mouth",
          "german": "Mund"
        },
        {
          "id": "db6",
          "english": "month",
          "german": "Monat"
        },
        {
          "id": "db7",
          "english": "gut / intestine",
          "german": "Darm"
        },
        {
          "id": "recall1",
          "german": "der Pflug",
          "english": "the plough"
        },
        {
          "id": "recall2",
          "german": "eine Pfeife",
          "english": "a pipe"
        },
        {
          "id": "recall3",
          "german": "scharf und stumpf",
          "english": "sharp and blunt"
        },
        {
          "id": "recall4",
          "german": "greifen und treffen",
          "english": "to grasp and to meet"
        },
        {
          "id": "spaced1",
          "german": "Wir können einsteigen",
          "english": "We can get in"
        }
      ],
      "target_answer": "Donner, Bad, du, danken, Mund, Monat, Darm, der Pflug, eine Pfeife, scharf und stumpf, greifen und treffen, Wir können einsteigen",
      "meaning": "thunder; bath; thou; to thank; mouth; month; gut / intestine; the plough; a pipe; sharp and blunt; to grasp and to meet; We can get in",
      "shift_hint": "TH → D",
      "explanation": "Every German d here answers to an English th — including the god of thunder himself. Darm is the old tharm: English moved to 'gut', German kept the hardened th."
    },
    {
      "id": "l401_e2",
      "type": "reverse_cognate",
      "prompt": "Donnerstag hides two shifted words — which English weekday is its twin?",
      "target_answer": "Thursday",
      "meaning": "Thursday (Thor's day ↔ Thunder-day)",
      "explanation": "English kept the god (Thor), German kept his weapon (Donner). Same day, same god, one shift."
    },
    {
      "id": "l401_e3",
      "type": "shift_select",
      "prompt": "German 'Bad' is written with a final -d but sounds like 'baht'. Why?",
      "options": [
        "The word is French",
        "German devoices final consonants: written -d is pronounced [t]",
        "It is a spelling mistake in German",
        "The d is silent"
      ],
      "target_answer": "German devoices final consonants: written -d is pronounced [t]",
      "meaning": "Final devoicing: Bad = [baːt]",
      "explanation": "Final d hardens to [t] in speech — the same habit that keeps gut and kalt crisp at the end, just as PF- keeps Pfirsich and Pflanze crisp at the start."
    },
    {
      "id": "l401_e4",
      "type": "derive",
      "prompt": "Complete with the du-form of haben: 'Du _____ einen Bruder' (you have):",
      "english_hint": "haben → du + the ancient -st",
      "target_answer": "hast",
      "meaning": "Du hast = you have (thou hast)",
      "explanation": "du hast keeps the same -st ending Early Modern English wrote as -est in 'thou hast'."
    },
    {
      "id": "l401_e5",
      "type": "transcribe",
      "prompt": "You want to say:",
      "idea": "Someone just helped you. Thank your friend directly: I thank you.",
      "cues": [
        "Who thanks? → ich danke (thank with TH → D)",
        "German thanks TO a person: danke + dir",
        "dir is the 'to thee' form of du — the thanks travel TO someone"
      ],
      "target_answer": "Ich danke dir",
      "meaning": "I thank you.",
      "vocab_hints": [
        {
          "word": "dir",
          "translation": "to thee (you, informal)",
          "note": "danken takes the dative: you thank someone (jemandem danken) — dir is the dative 'to thee' form of du"
        }
      ],
      "word_bank": [
        "Ich",
        "danke",
        "dich",
        "dir",
        "dank"
      ],
      "explanation": "ich danke dir — German thanks TO a person, the same dative logic as archaic English 'I give it thee'."
    }
  ],
  "summary": {
    "outcome": "Recognize common th/d pairs and thank a friend in German.",
    "use_example": {
      "german": "Ich danke dir.",
      "english": "I thank you."
    },
    "takeaway": "German culture words carry the shift: Donner = thunder, Bad = bath, du = thou — and final -d sounds like [t].",
    "curiosity_teaser": "Next: cross-shift drills — separate the true TH→D words from the D→T impostors."
  },
  "twist": {
    "prompt": "Without looking back — rebuild the core sentence from Donner, Bad & Du (I thank thee / I thank you):",
    "target_answer": "Ich danke dir",
    "word_bank": [
      "nicht",
      "Ich",
      "dir",
      "heute",
      "danke"
    ],
    "explanation": "Re-assembling \"Ich danke dir\" from scratch locks in the structural pattern of Donner, Bad & Du without relying on short-term echo."
  }
};

export default lesson;
