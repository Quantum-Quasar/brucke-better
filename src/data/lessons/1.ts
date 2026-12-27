import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1,
  "slug": "germanic-core",
  "title": "The Germanic Core",
  "subtitle": "Hundreds of German words you already know without realizing it",
  "phase": 1,
  "shift_categories": [],
  "word_ids": [
    "lernen",
    "finden",
    "kommen",
    "gehen",
    "singen",
    "schwimmen",
    "bringen",
    "arm",
    "hand",
    "finger"
  ],
  "table_word_ids": [
    "lernen",
    "finden",
    "kommen",
    "gehen",
    "singen",
    "schwimmen",
    "bringen",
    "arm",
    "hand",
    "finger",
    "decke",
    "nächste",
    "schmal",
    "buche",
    "zeitschrift",
    "gesundheit"
  ],
  "hook": {
    "title": "You Don't Start from Zero",
    "content": "You already know a little German: Hand means \"hand,\" and Finger means \"finger.\" Say them aloud.\n\nNow try lernen — \"to learn.\" Build it from lern + en, then use it in a sentence. The familiar words are your starting point; the history can wait.",
    "footnotes": [
      {
        "marker": "1",
        "title": "Proto-Germanic Roots",
        "content": "Spoken roughly 500 BC to 500 AD across southern Scandinavia and northern Germany before expanding westward into the British Isles."
      }
    ]
  },
  "pattern": {
    "title": "From lernen to ich lerne",
    "content": "Most German dictionary verbs end in -en: lernen (to learn), finden (to find), singen (to sing). To say what you do, start with ich (I). Put the verb second and swap -en for -e: ich singe (I sing), ich lerne (I learn).\n\nWhat do you learn? Deutsch (German). Add mit (with) before a name. Brücke is the name of this app; it means bridge.",
    "footnotes": [
      {
        "marker": "2",
        "title": "The Living English -en Suffix",
        "content": "English still uses -en to turn words into verbs: bright → brighten, short → shorten, deep → deepen, wide → widen."
      }
    ],
    "linguist_note": "Old English also possessed the infinitive suffix -an (e.g. singan, findan), which was gradually leveled to -en in Middle English and completely dropped during the Early Modern English period."
  },
  "exercises": [
    {
      "id": "l1_e1",
      "type": "morpheme_tiles",
      "prompt": "Assemble the German infinitive for 'to learn' (learn + en):",
      "tile_options": [
        "st",
        "lern",
        "en",
        "komm"
      ],
      "target_answer": "lernen",
      "meaning": "to learn",
      "explanation": "Stem 'lern-' + infinitive ending '-en' = lernen."
    },
    {
      "id": "l1_e2",
      "type": "matching_pairs",
      "prompt": "Match the English words with the German verbs and body parts:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "come",
          "german": "kommen"
        },
        {
          "id": "p2",
          "english": "find",
          "german": "finden"
        },
        {
          "id": "p3",
          "english": "sing",
          "german": "singen"
        },
        {
          "id": "p4",
          "english": "swim",
          "german": "schwimmen"
        },
        {
          "id": "p5",
          "english": "arm",
          "german": "Arm"
        },
        {
          "id": "p6",
          "english": "finger",
          "german": "Finger"
        }
      ],
      "target_answer": "kommen, finden, singen, schwimmen, Arm, Finger",
      "meaning": "to come, to find, to sing, to swim, arm, finger",
      "explanation": "The four verbs end in -en. Arm and Finger are nouns, so they start with capital letters."
    },
    {
      "id": "l1_e3",
      "type": "derive",
      "prompt": "Apply the -en rule: English 'to bring' → German verb:",
      "english_hint": "bring + en",
      "target_answer": "bringen",
      "meaning": "to bring",
      "explanation": "Stem 'bring-' + infinitive ending '-en' = bringen."
    },
    {
      "id": "l1_e4",
      "type": "dictation",
      "prompt": "Listen and type the two German words you hear.",
      "spoken": "Ich singe",
      "replays": 3,
      "target_answer": "Ich singe",
      "meaning": "I sing",
      "cues": [
        "Start with the word for I: Ich.",
        "Listen for the soft vowel at the end. Replace the -en of singen with -e."
      ],
      "explanation": "Singen means to sing. With ich, use singe: Ich singe. You can make the same change with lernen."
    },
    {
      "id": "l1_e5",
      "type": "syntax_builder",
      "prompt": "Assemble: 'I learn German with Brücke'",
      "target_answer": "Ich lerne Deutsch mit Brücke",
      "meaning": "I learn German with Brücke",
      "vocab_hints": [
        {
          "word": "mit",
          "translation": "with",
          "note": "Put mit before the name."
        },
        {
          "word": "Brücke",
          "translation": "the app's name (literally: bridge)"
        },
        {
          "word": "Deutsch",
          "translation": "German",
          "note": "same word as 'Dutch' in 'Pennsylvania Dutch' (German settlers in America who spoke Deutsch)"
        }
      ],
      "word_bank": [
        "lerne",
        "das",
        "mit",
        "heute",
        "Deutsch",
        "Ich",
        "Brücke"
      ],
      "explanation": "Ich comes first, then the verb: lernen loses -en and takes -e. Deutsch names the language, and mit introduces the app.",
      "diagnosis": {
        "slip": "kept the dictionary ending after ich",
        "cue": "After ich, try the same ending as in ich singe."
      }
    }
  ],
  "summary": {
    "outcome": "Recognize familiar German infinitives and use one in a simple sentence.",
    "use_example": {
      "german": "Ich lerne Deutsch mit Brücke.",
      "english": "I learn German with Brücke."
    },
    "takeaway": "Most German verbs end in -en. Strip it to find the stem, then add -e for ich: lern- + -e = ich lerne.",
    "curiosity_teaser": "Next up: the Hidden Twins — Arm, Hand, Finger, Haus, Brot: the zero-shift words you already own, waiting to be recognized."
  },
  "twist": {
    "prompt": "Without looking back — rebuild the core sentence from The Germanic Core (I learn German with Brücke):",
    "target_answer": "Ich lerne Deutsch mit Brücke",
    "word_bank": [
      "lerne",
      "Ich",
      "heute",
      "nicht",
      "mit",
      "Brücke",
      "Deutsch"
    ],
    "explanation": "Re-assembling \"Ich lerne Deutsch mit Brücke\" from scratch locks in the structural pattern of The Germanic Core without relying on short-term echo."
  }
};

export default lesson;
