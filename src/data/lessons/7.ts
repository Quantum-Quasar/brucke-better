import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 7,
  "slug": "d-to-t-shift",
  "title": "The Stop Shift (D → T)",
  "subtitle": "From day to Tag, door to Tür, drink to trinken, and dream to Traum",
  "phase": 1,
  "shift_categories": [
    "d_to_t"
  ],
  "word_ids": [
    "tag",
    "tür",
    "trinken",
    "garten",
    "tochter",
    "kalt",
    "gut",
    "wort",
    "traum",
    "tisch",
    "tief"
  ],
  "table_word_ids": [
    "tag",
    "tür",
    "trinken",
    "garten",
    "tochter",
    "kalt",
    "gut",
    "wort",
    "traum",
    "tisch",
    "tief",
    "tanz",
    "taube",
    "toll",
    "abends",
    "hochzeit",
    "not"
  ],
  "hook": {
    "title": "The Consonant Domino",
    "content": "What do day and drink have in common? Both start with d in English and t in German: Tag, trinken. Look for this clue in familiar pairs, but keep an eye out for words like Dampf (steam) that still start with D.",
    "footnotes": [
      {
        "marker": "1",
        "title": "Devoicing of Alveolar Stops",
        "content": "Voiced alveolar stop [d] hardened into voiceless alveolar stop [t] during the Second Germanic Sound Shift."
      }
    ]
  },
  "pattern": {
    "title": "Spotting d and t in familiar words",
    "content": "Day → Tag, door → Tür, drink → trinken, dream → Traum. You can spot the same pattern at the end of cold → kalt, good → gut and word → Wort. Try Guten Tag (good day) as a greeting. To describe a drink, say kaltes Wasser (cold water): without an article, kalt takes -es before the neuter noun Wasser here.\n\nA few earlier side-path words to listen for: der Rauch (smoke), der Knochen (bone), kauen (to chew) and recht haben (to be right).",
    "footnotes": [
      {
        "marker": "2",
        "title": "Dish ↔ Tisch",
        "content": "Both languages borrowed Latin discus. English softened the end into 'dish' and kept initial d; German hardened initial d to t and palatalized the sibilant into Tisch."
      }
    ]
  },
  "exercises": [
    {
      "id": "l7_e1",
      "type": "morpheme_tiles",
      "prompt": "Assemble the German verb for 'to drink' using the D → T shift (drink + en):",
      "tile_options": [
        "trink",
        "Gart",
        "en",
        "st",
        "drink"
      ],
      "target_answer": "trinken",
      "meaning": "to drink",
      "shift_hint": "D → T",
      "affirmation": "You hardened the d into t and hung the -en — drink is trinken now.",
      "explanation": "Initial D hardens to T: stem 'trink-' + infinitive ending '-en' = trinken."
    },
    {
      "id": "l7_e2",
      "type": "matching_pairs",
      "prompt": "Match each English D word with its hardened German T twin. Then recall earlier vocabulary in the short phrases:",
      "matching_pairs": [
        {
          "id": "dt1",
          "english": "day",
          "german": "Tag"
        },
        {
          "id": "dt2",
          "english": "door",
          "german": "Tür"
        },
        {
          "id": "dt3",
          "english": "daughter",
          "german": "Tochter"
        },
        {
          "id": "dt4",
          "english": "dream",
          "german": "Traum"
        },
        {
          "id": "recall1",
          "german": "der Rauch",
          "english": "the smoke"
        },
        {
          "id": "spaced1",
          "german": "die Milch",
          "english": "the milk"
        },
        {
          "id": "spaced1b",
          "german": "der Knochen",
          "english": "the bone"
        },
        {
          "id": "spaced2",
          "german": "Wir können kauen",
          "english": "We can chew"
        },
        {
          "id": "spaced3",
          "german": "recht haben",
          "english": "to be right"
        }
      ],
      "target_answer": "Tag, Tür, Tochter, Traum, der Rauch, die Milch, der Knochen, Wir können kauen, recht haben",
      "meaning": "day; door; daughter; dream; the smoke; the milk; the bone; We can chew; to be right",
      "shift_hint": "D → T",
      "explanation": "In these pairs, the d in day, door, daughter and dream corresponds to German t."
    },
    {
      "id": "l7_e3",
      "type": "shift_select",
      "prompt": "Find the odd connection in this four-pair review.",
      "options": [
        "book → Buch",
        "water → Wasser",
        "better → besser",
        "eat → essen"
      ],
      "target_answer": "book → Buch",
      "meaning": "Recognize a familiar German word by choosing between earlier connection patterns.",
      "explanation": "Water, better and eat use T → SS. Book → Buch uses K → CH."
    },
    {
      "id": "l7_e4",
      "type": "dictation",
      "prompt": "Write the sentence you hear. Catch the last consonant.",
      "spoken": "Das Wasser ist kalt",
      "replays": 3,
      "target_answer": "Das Wasser ist kalt",
      "meaning": "The water is cold",
      "cues": [
        "The sentence starts with the water. Capitalize the noun.",
        "The last word is the German partner of cold. It ends in t."
      ],
      "explanation": "Cold ends in d, but kalt ends in t. After ist, the adjective needs no extra ending."
    },
    {
      "id": "l7_e5",
      "type": "transcribe",
      "prompt": "You want to say:",
      "idea": "walking into a café at noon: 'Good day, I drink cold water'",
      "cues": [
        "Greet first with Guten Tag. Put a comma after the greeting.",
        "Who drinks? → ich trinke (drink → trink-)",
        "What? → kaltes Wasser: cold → kalt, with the -es ending of neuter Wasser"
      ],
      "target_answer": "Guten Tag, ich trinke kaltes Wasser",
      "meaning": "Good day! I drink cold water",
      "vocab_hints": [
        {
          "word": "Guten Tag",
          "translation": "good day",
          "note": "D → T shift in both words: good ↔ gut, day ↔ Tag"
        },
        {
          "word": "trinke",
          "translation": "drink (1st person)",
          "note": "D → T shift: drink ↔ trink"
        },
        {
          "word": "Wasser",
          "translation": "water",
          "note": "T → SS shift: water ↔ Wasser"
        }
      ],
      "word_bank": [
        "trinke",
        "Guten",
        "ich",
        "Wasser",
        "kaltes",
        "trinkst",
        "Tag"
      ],
      "explanation": "Greeting formula, then subject + verb in position 2 + object — a whole little scene, built from a thought."
    }
  ],
  "summary": {
    "outcome": "Use a few d/t cognates in a greeting and a simple present-tense sentence.",
    "use_example": {
      "german": "Guten Tag, ich trinke kaltes Wasser.",
      "english": "Good day, I drink cold water."
    },
    "takeaway": "The d in day and drink gives you a clue to Tag and trinken. Check each new word rather than changing every d.",
    "curiosity_teaser": "Next: the double-shift detectives — deep becomes tief and daughter becomes Tochter: two rules at once."
  },
  "twist": {
    "prompt": "This time two people are speaking. Say: We drink cold water.",
    "target_answer": "Wir trinken kaltes Wasser",
    "word_bank": [
      "trinke",
      "trinken",
      "kaltes",
      "Wasser",
      "Wir"
    ],
    "explanation": "With wir, use -en instead of the -e you used with ich. The object kaltes Wasser stays the same."
  }
};

export default lesson;
