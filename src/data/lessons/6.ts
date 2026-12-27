import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 6,
  "slug": "k-to-ch-shift",
  "title": "The Velar Shift (K → CH)",
  "subtitle": "From make to machen, cook to kochen, and book to Buch",
  "phase": 1,
  "shift_categories": [
    "k_to_ch"
  ],
  "word_ids": [
    "machen",
    "kochen",
    "brechen",
    "sprechen",
    "suchen",
    "buch",
    "milch",
    "woche",
    "küche"
  ],
  "table_word_ids": [
    "machen",
    "kochen",
    "brechen",
    "sprechen",
    "suchen",
    "buch",
    "milch",
    "woche",
    "küche",
    "hals",
    "neun",
    "lamm",
    "handtuch",
    "frosch",
    "braut",
    "lügen"
  ],
  "hook": {
    "title": "The Ghost in the Throat",
    "content": "During the High German Consonant Shift, ancient Germanic voiceless stop 'k' softened into a breathy fricative written as 'ch'. While English kept the hard stop across the North Sea, German speakers moved the sound into the throat, turning make into machen and cook into kochen.",
    "footnotes": [
      {
        "marker": "1",
        "title": "Velar Spirantization",
        "content": "Post-vocalic voiceless velar stop [k] relaxed into voiceless velar/palatal fricatives [x] and [ç]. One letter, two sounds, decided by the vowel before it."
      }
    ]
  },
  "pattern": {
    "title": "Ach-Laut vs. Ich-Laut: The Vowel Compass",
    "content": "Listen to the sound before ch. After a, o or u, say a rough ch like the one in Scottish loch: machen, kochen, Buch. After e, i, ä, ö, ü or a consonant like l, use a softer sound: sprechen, brechen, Milch, Küche. Two kitchen words: die Küche (the kitchen) and das Salz (the salt).\n\nMachen can mean make or do. For du, replace -en with -st: du machst (you do), du kochst (you cook). To ask what, put Was first, the verb second and du after it: Was kochst du? Add the place last. Learn in der Küche (in the kitchen) as one chunk.",
    "footnotes": [
      {
        "marker": "2",
        "title": "Palatal vs. Velar",
        "content": "Ach-Laut [x] follows back vowels; Ich-Laut [ç] follows front vowels and liquid consonants."
      },
      {
        "marker": "3",
        "title": "Say What You Read",
        "content": "The same vowel letter can sound different: the i in finden is short, but ie in die is long. Read the letters together. For a cluster like schl- in schlafen, start slowly, then speed up."
      }
    ],
    "trap_note": "Your mind will offer one sound for every ch. Compare Buch with Küche: the u gives you the rough sound, ü the soft one."
  },
  "exercises": [
    {
      "id": "l6_e1",
      "type": "morpheme_tiles",
      "prompt": "Assemble the German verb for 'to cook' using the K → CH shift (cook + en):",
      "tile_options": [
        "cook",
        "st",
        "koch",
        "en",
        "mach"
      ],
      "target_answer": "kochen",
      "meaning": "to cook",
      "shift_hint": "K → CH",
      "affirmation": "You melted the k into ch and hung the -en — cook is kochen, audible in your throat now.",
      "explanation": "Stem 'koch-' (medial K shifted to CH after back vowel 'o') + infinitive suffix '-en' = kochen."
    },
    {
      "id": "l6_e2",
      "type": "matching_pairs",
      "prompt": "Match the English K words to their German CH cognates. Then recall earlier vocabulary in the short phrases:",
      "matching_pairs": [
        {
          "id": "k1",
          "english": "seek",
          "german": "suchen"
        },
        {
          "id": "k2",
          "english": "speak",
          "german": "sprechen"
        },
        {
          "id": "k3",
          "english": "book",
          "german": "Buch"
        },
        {
          "id": "k4",
          "english": "milk",
          "german": "Milch"
        },
        {
          "id": "recall1",
          "german": "das Salz",
          "english": "the salt"
        }
      ],
      "target_answer": "suchen, sprechen, Buch, Milch, das Salz",
      "meaning": "seek; speak; book; milk; the salt",
      "shift_hint": "K → CH",
      "explanation": "Medial and final English K regularly shifts to German CH ([x] after back vowels, [ç] after front vowels and consonants)."
    },
    {
      "id": "l6_e3",
      "type": "shift_select",
      "prompt": "One of these familiar pairs works differently. Which one?",
      "options": [
        "sleep → schlafen",
        "water → Wasser",
        "hope → hoffen",
        "help → helfen"
      ],
      "target_answer": "water → Wasser",
      "meaning": "Recognize a familiar German word by choosing between earlier connection patterns.",
      "explanation": "Hope, help and sleep use P → F/FF. Water → Wasser uses T → SS."
    },
    {
      "id": "l6_e4",
      "type": "dictation",
      "prompt": "Write the whole question. Listen for the rough sound after a.",
      "spoken": "Was können wir machen",
      "replays": 3,
      "target_answer": "Was können wir machen",
      "meaning": "What can we do?",
      "cues": [
        "The question starts with Was, then the word for can.",
        "Wir means we. Write ch where make has a k."
      ],
      "explanation": "The rough sound in machen is written ch. Here machen means do. Können comes right after Was and machen comes last."
    },
    {
      "id": "l6_e5",
      "type": "transcribe",
      "prompt": "How would you say:",
      "idea": "you walk in on a friend cooking and ask what they're doing in the kitchen",
      "cues": [
        "Ask with was: W-word first, verb in position 2 — was machst du",
        "make → mach- (K → CH) + the thou-ending: machst",
        "The kitchen carries the same shift: in der Küche"
      ],
      "target_answer": "Was machst du in der Küche",
      "meaning": "What are you doing in the kitchen?",
      "vocab_hints": [
        {
          "word": "Was",
          "translation": "what",
          "note": "T → S shift: what ↔ was"
        },
        {
          "word": "machst",
          "translation": "do / make (2nd person)",
          "note": "K → CH shift: make ↔ mach + Shakespearean -st"
        },
        {
          "word": "Küche",
          "translation": "kitchen",
          "note": "K → CH shift: kitchen ↔ Küche"
        }
      ],
      "word_bank": [
        "du",
        "der",
        "machst",
        "in",
        "kochst",
        "Was",
        "Küche"
      ],
      "explanation": "Question order: W-word, verb in position 2, subject, then the place — the frame you just built, from a thought.",
      "diagnosis": {
        "slip": "put du before the verb in a question starting with Was",
        "cue": "What takes the first spot. Put the verb with its -st ending next."
      }
    }
  ],
  "summary": {
    "outcome": "Recognize common k and ch cognates and ask a simple question about an activity.",
    "use_example": {
      "german": "Was machst du in der Küche?",
      "english": "What are you doing in the kitchen?"
    },
    "takeaway": "Listen for a rough ch in Buch and a soft one in Küche. To ask what someone does, use Was + verb + du.",
    "curiosity_teaser": "Next: the kitchen & book set — Küche, Buch, Milch, suchen: rough and soft ch sounds side by side."
  },
  "twist": {
    "prompt": "Same question, sharper nose: what are you COOKING in the kitchen? (Same shift, different root.)",
    "target_answer": "Was kochst du in der Küche",
    "word_bank": [
      "Küche",
      "kochst",
      "der",
      "in",
      "Was",
      "machst",
      "du"
    ],
    "explanation": "machen → kochen, the same K → CH receipt: machst → kochst. The question frame doesn't move — only the root changes."
  }
};

export default lesson;
