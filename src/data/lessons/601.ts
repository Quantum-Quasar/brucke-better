import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 601,
  "slug": "kitchen-and-book-set",
  "title": "Kitchen & Book Set",
  "subtitle": "Küche, Buch, Milch, suchen, sprechen — and the two ch sounds",
  "phase": 1,
  "shift_categories": [
    "k_to_ch"
  ],
  "word_ids": [
    "küche",
    "buch",
    "milch",
    "suchen",
    "sprechen",
    "kochen",
    "woche",
    "machen",
    "knochen",
    "riechen",
    "koch",
    "weich",
    "zunge",
    "süß"
  ],
  "table_word_ids": [
    "küche",
    "buch",
    "milch",
    "suchen",
    "sprechen",
    "kochen",
    "woche",
    "machen",
    "knochen",
    "riechen",
    "koch",
    "weich",
    "zunge",
    "süß",
    "welch",
    "mittwoch"
  ],
  "hook": {
    "title": "A kitchen full of ch sounds",
    "content": "Start with die Küche (kitchen). Now try der Koch (cook), das Buch (book) and die Milch (milk). You see ch four times, but you hear two different sounds. Compare the ch in Küche and Koch before you move on.",
    "footnotes": [
      {
        "interest": true,
        "marker": "1",
        "title": "Kirk and Kirche",
        "content": "Both English kirk (still the word for 'church' in Scotland) and German Kirche descend from Greek kyriakon ('the Lord's house'). Scottish English kept the k; German melted it to ch — the same word on two sides of one shift."
      }
    ]
  },
  "pattern": {
    "title": "The Household CH Set",
    "content": "Cook → kochen, kitchen → Küche, book → Buch, milk → Milch, week → Woche, seek → suchen, speak → sprechen, break → brechen. Compare suchen, with the rough ch after u, and sprechen, with the soft ch after e.\n\nDie Zunge (the tongue) takes up one position even though it has two words. Put findet (finds) next. Der Kuchen (the cake) changes to den Kuchen when it’s the object. Add süß (sweet) to describe the taste.",
    "footnotes": [],
    "linguist_note": "Buch and book both lengthened their vowel and lost the k in German only: book's k stayed because English never ran the shift; Buch's k became the Ach-Laut [x] after the back vowel u."
  },
  "exercises": [
    {
      "id": "l601_e1",
      "type": "matching_pairs",
      "prompt": "Match the household words through the K → CH lens. Then recall earlier vocabulary in the short phrases:",
      "matching_pairs": [
        {
          "id": "kb1",
          "english": "milk",
          "german": "Milch"
        },
        {
          "id": "kb2",
          "english": "book",
          "german": "Buch"
        },
        {
          "id": "kb3",
          "english": "to seek",
          "german": "suchen"
        },
        {
          "id": "kb4",
          "english": "to speak",
          "german": "sprechen"
        },
        {
          "id": "kb5",
          "english": "bone",
          "german": "Knochen"
        },
        {
          "id": "kb6",
          "english": "to smell",
          "german": "riechen"
        },
        {
          "id": "kb7",
          "english": "cook (the person)",
          "german": "Koch"
        },
        {
          "id": "recall1",
          "german": "Wir können brechen",
          "english": "We can break"
        },
        {
          "id": "recall2",
          "german": "Der Apfel ist weich und reif",
          "english": "The apple is soft and ripe"
        }
      ],
      "target_answer": "Milch, Buch, suchen, sprechen, Knochen, riechen, Koch, Wir können brechen, Der Apfel ist weich und reif",
      "meaning": "milk; book; to seek; to speak; bone; to smell; cook (the person); We can break; The apple is soft and ripe",
      "shift_hint": "K → CH",
      "explanation": "The k softened to ch in every one of these words — the cook's own title, Koch, wears the shift on its face."
    },
    {
      "id": "l601_e2",
      "type": "shift_select",
      "prompt": "Why does Buch have a rough ch and Milch a soft one?",
      "options": [
        "Buch is older than Milch",
        "Milch is a French loanword",
        "The two sounds are interchangeable",
        "The ch follows u in Buch, but l in Milch."
      ],
      "target_answer": "The ch follows u in Buch, but l in Milch.",
      "meaning": "The vowel compass of the German ch",
      "explanation": "a, o, u pull the tongue back (Buch, kochen, Woche); e, i, ä, ö, ü and l/r whisper forward (Milch, sprechen, Küche) — weich whispers too: k went soft, and the word for soft went with it."
    },
    {
      "id": "l601_e3",
      "type": "derive",
      "prompt": "Apply the shift: English 'week' → German:",
      "english_hint": "Start with W and use the rough ch after o.",
      "shift_hint": "K → CH",
      "target_answer": "Woche",
      "meaning": "die Woche — the week",
      "explanation": "week → Woche: k softened to ch after the back vowel o (with the usual vowel alignment)."
    },
    {
      "id": "l601_e4",
      "type": "reverse_cognate",
      "prompt": "Which English verb ending in k means suchen?",
      "target_answer": "seek",
      "meaning": "to seek or look for",
      "explanation": "Suchen means to seek or look for. Listen for the rough ch after u, where the English verb ends in k."
    },
    {
      "id": "l601_e5",
      "type": "transcribe",
      "prompt": "Say in German: \"The tongue finds the cake sweet\"",
      "target_answer": "Die Zunge findet den Kuchen süß",
      "meaning": "The tongue finds the cake sweet",
      "vocab_hints": [
        {
          "word": "den",
          "translation": "the (masculine object)",
          "note": "der Kuchen becomes den Kuchen when it is what's found — the him-case you will meet properly soon"
        }
      ],
      "word_bank": [
        "findet",
        "süß",
        "Zunge",
        "Kuchen",
        "Die",
        "Küche",
        "den",
        "dem",
        "du"
      ],
      "explanation": "Die Zunge fills position 1. Findet is the verb in position 2. The object is den Kuchen, with a rough ch after u.",
      "idea": "The tongue finds the cake sweet",
      "idea_parts": [
        "Who? The tongue",
        "Verb in position 2: finds",
        "What tastes sweet? The cake"
      ],
      "cues": [
        "Start with \"Die Zunge\" in position 1 and place the verb \"findet\" in position 2.",
        "Close the frame with \"süß\"."
      ]
    }
  ],
  "summary": {
    "outcome": "Use the household CH set in a real sentence and steer Ach- vs Ich-Laut by vowel.",
    "use_example": {
      "german": "Die Zunge findet den Kuchen süß.",
      "english": "The tongue finds the cake sweet."
    },
    "takeaway": "Compare Küche with Kuchen. Listen for the soft ch after ü and the rough ch after u.",
    "curiosity_teaser": "Next: K→CH discrimination — predict the ch-sound of unseen words and catch the k-impostors."
  },
  "twist": {
    "prompt": "Without looking back — rebuild the core sentence from Kitchen & Book Set (The tongue finds the cake sweet):",
    "target_answer": "Die Zunge findet den Kuchen süß",
    "word_bank": [
      "Zunge",
      "süß",
      "heute",
      "Die",
      "findet",
      "den",
      "Kuchen",
      "nicht"
    ],
    "explanation": "Re-assembling \"Die Zunge findet den Kuchen süß\" from scratch locks in the structural pattern of Kitchen & Book Set without relying on short-term echo."
  }
};

export default lesson;
