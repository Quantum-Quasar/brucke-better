import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1404,
  "slug": "pointing-and-owning-celui-le-mien",
  "title": "Pointing & Owning: Celui-ci & Le Mien",
  "subtitle": "Stop repeating nouns by pointing with celui/celle/ceux and claiming with le mien/le tien/le sien",
  "phase": 3,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "celui",
    "celle",
    "ceux",
    "mien",
    "tien",
    "sien",
    "couleur",
    "jaune",
    "vert",
    "collection",
    "qualité"
  ],
  "table_word_ids": [
    "celui",
    "celle",
    "ceux",
    "mien",
    "tien",
    "sien"
  ],
  "hook": {
    "title": "How to Say 'This One' and 'Mine' Without Repeating the Noun",
    "content": "In a shop or conversation, you don't want to repeat the same noun three times. French gives you two effortless shortcuts: to say 'this one / that one', use celui (masc.), celle (fem.), ceux (m. pl.), or celles (f. pl.) — and tack on -ci (here) or -là (there). To say 'mine / yours / his / hers', just match the gender of the THING owned: le mien / la mienne, le tien / la tienne, le sien / la sienne.",
    "footnotes": [
      {
        "marker": "1",
        "title": "The same rule as mon/ma/mes!",
        "content": "Just like mon/ma agrees with the object (not the owner), le mien / la mienne agrees with the object: a man still says la mienne for his car (la voiture), and a woman still says le mien for her book (le livre).",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Plural owners are even easier",
        "content": "For 'ours / yours / theirs', just put le/la/les in front of nôtre, vôtre, leur: le nôtre, la vôtre, les leurs!",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Celui-ci / Celle-là (This/That One) | Le mien / La mienne (Mine)",
    "content": "You can also follow celui/celle directly with de or qui/que instead of -ci/-là: celui de Marie (Marie's one), celle qui est jaune (the yellow one). Watch how cleanly early words like la couleur, jaune, vert, and la collection work here: Tu préfères quelle couleur ? — Celle-ci, la jaune !",
    "linguist_note": "Notice -ci comes from ici (here) and -là is literally 'there'. So celui-ci = 'this one here', celui-là = 'that one there'.",
    "trap_note": "Never leave celui/celle all by itself! It always needs a tail: -ci, -là, de + noun, or qui/que."
  },
  "exercises": [
    {
      "id": "fr1404_e1",
      "type": "matching_pairs",
      "prompt": "Match each pointing or owning pronoun to its meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "this one (masc.)",
          "german": "celui-ci"
        },
        {
          "id": "p2",
          "english": "that one (fem.)",
          "german": "celle-là"
        },
        {
          "id": "p3",
          "english": "the ones / those (m. pl.)",
          "german": "ceux-là"
        },
        {
          "id": "p4",
          "english": "mine (masc. object)",
          "german": "le mien"
        },
        {
          "id": "p5",
          "english": "yours (fem. object, informal)",
          "german": "la tienne"
        },
        {
          "id": "p6",
          "english": "his / hers (masc. object)",
          "german": "le sien"
        }
      ],
      "target_answer": "celui-ci, celle-là, ceux-là, le mien, la tienne, le sien",
      "meaning": "Demonstrative and possessive pronouns",
      "explanation": "Both sets agree with the gender and number of the noun they replace."
    },
    {
      "id": "fr1404_e2",
      "type": "shift_select",
      "prompt": "You're looking at two jackets (la veste, feminine). How do you say 'I prefer that one'?",
      "options": [
        "Je préfère celle-là.",
        "Je préfère celui-là.",
        "Je préfère ceux-là.",
        "Je préfère celle."
      ],
      "target_answer": "Je préfère celle-là.",
      "meaning": "I prefer that one.",
      "explanation": "Veste is feminine singular → celle, plus -là for 'that one'."
    },
    {
      "id": "fr1404_e3",
      "type": "shift_select",
      "prompt": "You're talking about 'ma collection' (feminine). How do you say 'It's mine, not yours'?",
      "options": [
        "C'est la mienne, pas la tienne.",
        "C'est le mien, pas le tien.",
        "C'est ma mienne, pas ta tienne.",
        "C'est la mien, pas la tien."
      ],
      "target_answer": "C'est la mienne, pas la tienne.",
      "meaning": "It's mine, not yours.",
      "explanation": "Collection is feminine, so use la mienne and la tienne."
    },
    {
      "id": "fr1404_e4",
      "type": "transcribe",
      "prompt": "Build this quick shop choice:",
      "idea": "'I prefer this one, the green one'",
      "cues": [
        "I prefer → Je préfère",
        "this one (masc.) → celui-ci,",
        "the green one → le vert"
      ],
      "idea_parts": [
        "I prefer → Je préfère",
        "this one → celui-ci,",
        "the green one → le vert"
      ],
      "target_answer": "Je préfère celui-ci le vert",
      "meaning": "I prefer this one, the green one",
      "word_bank": [
        "Je",
        "préfère",
        "celui-ci",
        "le",
        "vert",
        "celle-ci",
        "jaune"
      ],
      "explanation": "Celui-ci points to a masculine item right in front of you."
    },
    {
      "id": "fr1404_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Voici mon billet, où est le tien ?",
      "replays": 3,
      "target_answer": "Voici mon billet, où est le tien ?",
      "meaning": "Here is my ticket, where is yours?",
      "explanation": "Billet is masculine, so 'yours' is le tien."
    }
  ],
  "twist": {
    "prompt": "Combine pointing + quality: say 'This one has a better quality' (referring to la lampe, feminine — using 'celle-ci')",
    "target_answer": "Celle-ci a une meilleure qualité",
    "word_bank": [
      "Celle-ci",
      "a",
      "une",
      "meilleure",
      "qualité",
      "Celui-ci",
      "couleur"
    ],
    "explanation": "Celle-ci replaces the feminine noun cleanly, and meilleure agrees with la qualité."
  },
  "summary": {
    "outcome": "Replace repeated nouns with celui-ci/celle-là and claim ownership with le mien/la tienne/le sien.",
    "use_example": {
      "german": "Je préfère celle-ci ; c'est la mienne, pas la tienne.",
      "english": "I prefer this one; it's mine, not yours."
    },
    "takeaway": "Both demonstrative and possessive pronouns match the gender and number of the object.",
    "curiosity_teaser": "Next up: count smoothly with French numbers."
  }
};

export default lesson;
