import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 21,
  "slug": "compound-noun-engineering",
  "title": "Compound Noun Engineering",
  "subtitle": "Handschuh = hand-shoe. German builds words like Lego — and English does too.",
  "phase": 3,
  "shift_categories": [],
  "word_ids": [
    "haus",
    "wasser",
    "buch",
    "wort",
    "zeit",
    "mann",
    "frau",
    "kind",
    "zahnarzt",
    "hauptstadt",
    "glück",
    "mut",
    "wunsch",
    "schmecken"
  ],
  "table_word_ids": [
    "haus",
    "wasser",
    "buch",
    "mann",
    "frau",
    "kind",
    "wort",
    "zeit",
    "zahnarzt",
    "hauptstadt",
    "glück",
    "mut",
    "wunsch",
    "schmecken",
    "witwe",
    "raum"
  ],
  "hook": {
    "title": "The Lego Grammar",
    "content": "German has a reputation for impossible long words. It has actually just refused to forget how English words used to be built. Handschuh is hand-shoe (a glove). Zahnarzt is tooth-doctor (a dentist). Krankenhaus is sick-people-house (a hospital). English once built exactly the same way — and still does, half asleep: cup-board became cupboard, break-fast became breakfast. The difference: German writes its Lego without dropping pieces. When you meet a German monster word, you do not translate it. You take it apart.",
    "footnotes": [
      {
        "marker": "1",
        "title": "The Head Word Wears the Pants",
        "content": "The LAST piece of a compound runs the show — its gender, its plural, its meaning core. das Haus → das Krankenhaus (neuter). der Zug → der Aufzug (masculine). Learn the last piece and you own the whole word."
      }
    ]
  },
  "pattern": {
    "title": "Split, Read, Predict",
    "content": "Splitting: Handschuh = Hand + Schuh ('shoe'). A dentist combines Zahn ('tooth') and Arzt ('doctor'): only the first letter of Zahnarzt stays capitalized. Feuerzeug = Feuer + Zeug ('fire-stuff' — a lighter). Fernseher = fern + Seher ('far-seer' — a television). Staubsauger = Staub + Sauger ('dust-sucker' — a vacuum cleaner). Reading rule: split at the last plausible noun, then ask what a 'X-Y' would literally be. Gender rule: der Apfel + der Kuchen = der Apfelkuchen — the head (Kuchen) donates the article. Your own vocabulary compounds for free: Haus + Tür? Tür is taught — Haustür, the front door, literally house-door.",
    "footnotes": [],
    "trap_note": "Your mind will offer: “a compound's gender is a new thing to learn.” It is not. The LAST word is the head and it donates its gender to the whole compound: das Krankenhaus, because Haus is das. Never memorise a compound's article — read the tail.",
    "linguist_note": "English and German both inherited compounding from Proto-Germanic; English then wore its compounds smooth (lord ← hlāf-weard, 'loaf-ward' — the bread-keeper!). German's transparent writing system is the conservative option, not the strange one."
  },
  "exercises": [
    {
      "id": "l21_e1",
      "type": "shift_select",
      "prompt": "Choose the different connection before building longer words.",
      "options": [
        "plough → Pflug",
        "horse → Pferd",
        "eat → essen",
        "pipe → Pfeife"
      ],
      "target_answer": "eat → essen",
      "meaning": "Recognize a familiar German word by choosing between earlier connection patterns.",
      "explanation": "Pipe, plough and horse use P → PF. Eat → essen uses T → SS."
    },
    {
      "id": "l21_e2",
      "type": "dictation",
      "prompt": "Write the full sentence. Listen for two familiar nouns joined into one.",
      "spoken": "Das ist mein Handschuh",
      "replays": 2,
      "target_answer": "Das ist mein Handschuh",
      "meaning": "That's my glove",
      "cues": [
        "The last word literally means hand-shoe.",
        "Join Hand and Schuh without a space. Only the first letter gets a capital."
      ],
      "explanation": "Hand and Schuh form one noun, Handschuh. The last part, der Schuh, determines the gender: der Handschuh, mein Handschuh."
    },
    {
      "id": "l21_e3",
      "type": "matching_pairs",
      "prompt": "Match each transparent compound with its literal reading. Then recall earlier vocabulary in the short phrases:",
      "matching_pairs": [
        {
          "id": "cn1",
          "english": "tooth-doctor",
          "german": "der Zahnarzt"
        },
        {
          "id": "cn2",
          "english": "fire-stuff",
          "german": "das Feuerzeug"
        },
        {
          "id": "cn3",
          "english": "dust-sucker",
          "german": "der Staubsauger"
        },
        {
          "id": "cn4",
          "english": "far-seer",
          "german": "der Fernseher"
        },
        {
          "id": "cn5",
          "english": "head-city",
          "german": "die Hauptstadt"
        },
        {
          "id": "recall1",
          "german": "Wir können das Brot sehen und schmecken",
          "english": "We can see and taste the bread"
        },
        {
          "id": "recall2",
          "german": "die Postkarte im Rucksack",
          "english": "the postcard in the backpack"
        },
        {
          "id": "recall3",
          "german": "das Land ist nass",
          "english": "the land is wet"
        }
      ],
      "target_answer": "der Zahnarzt, das Feuerzeug, der Staubsauger, der Fernseher, die Hauptstadt, Wir können das Brot sehen und schmecken, die Postkarte im Rucksack, das Land ist nass",
      "meaning": "tooth-doctor; fire-stuff; dust-sucker; far-seer; head-city; We can see and taste the bread; the postcard in the backpack; the land is wet",
      "explanation": "German calqued the Greek/Latin science words from native parts — read the parts and the meaning is free. The head word donates the gender: Arzt → der, Stadt → die."
    },
    {
      "id": "l21_e4",
      "type": "morpheme_tiles",
      "prompt": "Build the dentist from Lego parts (tooth + doctor):",
      "tile_options": [
        "arzt",
        "Zahn",
        "schuh",
        "haus",
        "zeug"
      ],
      "target_answer": "Zahnarzt",
      "meaning": "dentist (tooth-doctor)",
      "explanation": "Zahn + Arzt = Zahnarzt. Same factory: Augenarzt (eye-doctor), Tierarzt (animal-doctor). And the compound feelings ride the same shelf: der Mut (mood's twin), der Wunsch, das Glück — luck, the one English borrowed back."
    },
    {
      "id": "l21_e5",
      "type": "transcribe",
      "prompt": "Put into German:",
      "idea": "you're introducing your neighbors to a friend: the man and the woman have a child",
      "cues": [
        "Flags first: der Mann, die Frau — then the plural verb joins them: haben ein Kind"
      ],
      "target_answer": "Der Mann und die Frau haben ein Kind",
      "meaning": "The man and the woman have a child",
      "word_bank": [
        "ein",
        "und",
        "Frau",
        "Kind",
        "haben",
        "die",
        "Der",
        "Mann",
        "hat"
      ],
      "explanation": "Two subjects, plural verb, ein Kind — the family trio with their flags: der, die, das."
    }
  ],
  "summary": {
    "outcome": "Split compounds, read them literally, and predict gender from the head noun.",
    "use_example": {
      "german": "Der Mann und die Frau haben ein Kind.",
      "english": "The man and the woman have a child."
    },
    "takeaway": "Compounds are Lego: split at the last noun, read literally, and let the head word donate the gender.",
    "curiosity_teaser": "Next: the 32 Calques Deep-Dive — the curated compound gallery from Kühlschrank to Backpfeife."
  },
  "twist": {
    "prompt": "Hearing check — negate the noun: they have a child becomes they have NO child. (kein, declined like ein.)",
    "target_answer": "Sie haben kein Kind",
    "word_bank": [
      "haben",
      "nicht",
      "Sie",
      "Kind",
      "kein"
    ],
    "explanation": "Kind is neuter, so kein stays bare: kein Kind. nicht is for verbs — the noun loses its 'one' instead. And the plural verb tells you Sie is 'they', not the formal 'you'."
  }
};

export default lesson;
