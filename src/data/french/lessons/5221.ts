import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5221,
  "slug": "if-clauses-and-reverse-verbs-plaire-manquer",
  "title": "If-Clauses & Reverse-Direction Verbs (Plaire & Manquer)",
  "subtitle": "Pair si + present/imparfait with future/conditional — and unlock plaire and manquer ('Tu me manques')",
  "phase": 5,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "plaire",
    "manquer",
    "bonheur",
    "adorable",
    "chance",
    "honneur"
  ],
  "table_word_ids": [
    "plaire",
    "manquer",
    "bonheur",
    "chance",
    "honneur"
  ],
  "hook": {
    "title": "Two Worlds of 'If' — and Why 'I Miss You' Flips Backward!",
    "content": "French 'if' (si) sentences follow two clean musical pairs: (1) Real future plan: Si + PRESENT → FUTURE (Si il fait beau, nous irons à la plage — note s'il contracts before il!). (2) Daydream / Would-world: Si + IMPARFAIT → CONDITIONAL (Si j'avais le temps, je voyagerais au Japon). And now meet the two most charming reverse-direction verbs in French: plaire (to please — the secret verb inside s'il vous plaît!) and manquer (to be missing to). So 'I like this film' is Ce film me plaît ('This film pleases me'), and 'I miss you' is Tu me manques ('You are missing to me')!",
    "footnotes": [
      {
        "marker": "1",
        "title": "Never put the conditional right after si!",
        "content": "Just like English says 'If I HAD time, I WOULD go' (never 'If I would have time'), French says Si j'AVAIS le temps, j'IRAIS — imparfait in the si-clause, conditional in the result!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "The ultimate payoff for s'il vous plaît",
        "content": "S'il vous plaît literally means 'if it pleases you' (si + il + vous + plaît from plaire). Now you can use plaire everywhere: Ça me plaît ! (I like it!), Paris nous plaît beaucoup!",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Si + Present → Future | Si + Imparfait → Conditional | Ce film me plaît | Tu me manques",
    "content": "With plaire and manquer, just flip who sits in the driver's seat: the thing/person you like or miss is the SUBJECT, and YOU are the indirect pronoun (me, te, lui, nous, vous, leur). So 'I miss Paris' is Paris me manque, 'You miss me' is Je te manque, and 'I really like these flowers' is Ces fleurs me plaisent beaucoup!",
    "linguist_note": "Notice si contracts ONLY before il/ils (s'il, s'ils) — never before elle! You always write si elle (never *s'elle).",
    "trap_note": "If you say *Je te manque when you mean 'I miss you', you actually just said 'You miss ME'! Flip it: Tu me manques = I miss you."
  },
  "exercises": [
    {
      "id": "fr5221_e1",
      "type": "matching_pairs",
      "prompt": "Match each if-clause or reverse-verb phrase to its true English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "I miss you (You are missing to me)",
          "german": "Tu me manques"
        },
        {
          "id": "p2",
          "english": "I really like this movie",
          "german": "Ce film me plaît beaucoup"
        },
        {
          "id": "p3",
          "english": "I miss Paris",
          "german": "Paris me manque"
        },
        {
          "id": "p4",
          "english": "If I had the time, I would go",
          "german": "Si j'avais le temps, j'irais"
        },
        {
          "id": "p5",
          "english": "If it's nice out, we'll go out",
          "german": "S'il fait beau, nous sortirons"
        }
      ],
      "target_answer": "Tu me manques, Ce film me plaît beaucoup, Paris me manque, Si j'avais le temps, j'irais, S'il fait beau, nous sortirons",
      "meaning": "If-clause tense pairing and reverse-direction verbs",
      "explanation": "Imparfait pairs with conditional; plaire and manquer put the liked/missed person or thing as subject."
    },
    {
      "id": "fr5221_e2",
      "type": "shift_select",
      "prompt": "How do you tell a friend 'I miss you a lot!'?",
      "options": [
        "Tu me manques beaucoup !",
        "Je te manque beaucoup !",
        "Je manque toi beaucoup !",
        "Tu manques moi beaucoup !"
      ],
      "target_answer": "Tu me manques beaucoup !",
      "meaning": "I miss you a lot!",
      "explanation": "Literally 'You are missing to me' — Tu is the subject, me is 'to me'."
    },
    {
      "id": "fr5221_e3",
      "type": "shift_select",
      "prompt": "Complete the daydream: 'Si nous ___ plus de chance, nous acheterions une maison.'",
      "options": [
        "avions",
        "aurions",
        "avons",
        "aurons"
      ],
      "target_answer": "avions",
      "meaning": "If we had more luck, we would buy a house.",
      "explanation": "Si + imparfait (avions) always pairs with conditional (achèterions) — never put conditional right after si!"
    },
    {
      "id": "fr5221_e4",
      "type": "transcribe",
      "prompt": "Build this reverse-verb compliment:",
      "idea": "'This adorable apartment really pleases me (I really like it)'",
      "cues": [
        "This adorable apartment → Cet appartement adorable",
        "really pleases me → me plaît beaucoup"
      ],
      "idea_parts": [
        "This adorable apartment → Cet appartement adorable",
        "really pleases me → me plaît beaucoup"
      ],
      "target_answer": "Cet appartement adorable me plaît beaucoup",
      "meaning": "I really like this adorable apartment",
      "word_bank": [
        "Cet",
        "appartement",
        "adorable",
        "me",
        "plaît",
        "beaucoup",
        "manque",
        "Ce"
      ],
      "explanation": "Appartement is the subject, me sits left of plaît: me plaît beaucoup."
    },
    {
      "id": "fr5221_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Si j'avais le temps, je visiterais l'Italie.",
      "replays": 3,
      "target_answer": "Si j'avais le temps, je visiterais l'Italie.",
      "meaning": "If I had the time, I would visit Italy.",
      "explanation": "Classic A2 si + imparfait → conditional structure."
    }
  ],
  "twist": {
    "prompt": "Recycle 'bonheur' and 'honneur': say 'If you come it will be a great honor and a happiness'",
    "target_answer": "Si tu viens ce sera un grand honneur et un bonheur",
    "word_bank": [
      "Si",
      "tu",
      "viens",
      "ce",
      "sera",
      "un",
      "grand",
      "honneur",
      "et",
      "un",
      "bonheur",
      "venais",
      "serait"
    ],
    "explanation": "Real future si-clause: Si + present (viens) → future (sera)!"
  },
  "summary": {
    "outcome": "Pair si-clauses accurately and flip subjects naturally with plaire and manquer.",
    "use_example": {
      "german": "Si j'avais le temps, je visiterais l'Italie — tu me manques beaucoup !",
      "english": "If I had the time, I would visit Italy — I miss you a lot!"
    },
    "takeaway": "Never put conditional right after si; with plaire and manquer, the liked or missed person is the subject.",
    "curiosity_teaser": "Continue the branch to erase the four classic A2 verb traps."
  }
};

export default lesson;
