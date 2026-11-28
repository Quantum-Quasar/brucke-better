import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5231,
  "slug": "verb-glue-reported-speech-connectors",
  "title": "Verb Glue, Reported Speech & Discourse Connectors",
  "subtitle": "Link verbs with à vs. de, report thoughts with ce qui/ce que, and flow smoothly with donc, pourtant, and d'abord",
  "phase": 5,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "commencer",
    "aider",
    "décider",
    "oublier",
    "ce_qui",
    "ce_que",
    "donc",
    "pourtant",
    "par_contre",
    "d_abord",
    "ensuite",
    "enfin",
    "continuer",
    "réalité",
    "société",
    "différence"
  ],
  "table_word_ids": [
    "commencer",
    "aider",
    "décider",
    "oublier",
    "ce_qui",
    "ce_que",
    "donc",
    "pourtant",
    "par_contre",
    "d_abord"
  ],
  "hook": {
    "title": "The Glue That Turns Short Sentences into Real Paragraphs",
    "content": "You already know individual French sentences. What makes you sound truly A2/B1-ready is the glue between them! First, some verbs glue to the next infinitive with à (commencer à, aider à, continuer à) while others glue with de (décider de, finir de, oublier de). Second, to say 'what' in the middle of a sentence, mirror qui vs. que: ce qui + VERB (Je sais ce qui se passe) vs. ce que + SUBJECT (Je comprends ce que tu dis). Third, link ideas like a storyteller: d'abord (first) → ensuite (next) → enfin (finally), plus donc (so), pourtant (yet), and par contre (on the other hand).",
    "footnotes": [
      {
        "marker": "1",
        "title": "Why you never drop que in French reported speech",
        "content": "English happily drops 'that' ('I think he is right'). French NEVER drops que: Je crois qu'il a raison, Il dit que c'est prêt, Elle demande si tu viens (si = 'whether/if').",
        "interest": true
      },
      {
        "marker": "2",
        "title": "One clean rule for ce qui vs. ce que",
        "content": "Look at the very next word! Verb next? → ce qui (ce qui est important). Subject next? → ce que (ce que je veux).",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "À-glue (commencer à, aider à) | De-glue (décider de, oublier de) | Ce qui + Verb / Ce que + Subject",
    "content": "String a whole logical argument together cleanly: D'abord, j'ai décidé de continuer ; ensuite, mon ami m'a aidé à comprendre ce qui était difficile ; enfin, j'ai réussi — donc je suis très heureux !",
    "linguist_note": "Avant de + infinitive means 'before doing': Avant de partir, n'oublie pas ton passeport !",
    "trap_note": "Don't translate 'I understand what you say' as *Je comprends que tu dis — always add ce: Je comprends CE QUE tu dis!"
  },
  "exercises": [
    {
      "id": "fr5231_e1",
      "type": "matching_pairs",
      "prompt": "Match each connector or glue phrase to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "to start to (+ verb)",
          "german": "commencer à"
        },
        {
          "id": "p2",
          "english": "to decide to (+ verb)",
          "german": "décider de"
        },
        {
          "id": "p3",
          "english": "what (followed by a verb)",
          "german": "ce qui"
        },
        {
          "id": "p4",
          "english": "what (followed by a subject)",
          "german": "ce que"
        },
        {
          "id": "p5",
          "english": "yet / however",
          "german": "pourtant"
        },
        {
          "id": "p6",
          "english": "on the other hand",
          "german": "par contre"
        }
      ],
      "target_answer": "commencer à, décider de, ce qui, ce que, pourtant, par contre",
      "meaning": "Verb prepositions, relative 'what', and discourse connectors",
      "explanation": "These small linking blocks turn simple clauses into smooth, natural French."
    },
    {
      "id": "fr5231_e2",
      "type": "shift_select",
      "prompt": "Choose between 'ce qui' and 'ce que': 'Je ne sais pas ___ se passe.' (I don't know what is happening.)",
      "options": [
        "ce qui",
        "ce que",
        "qui",
        "que"
      ],
      "target_answer": "ce qui",
      "meaning": "I don't know what is happening.",
      "explanation": "The next word is the verb phrase 'se passe', so use ce qui!"
    },
    {
      "id": "fr5231_e3",
      "type": "shift_select",
      "prompt": "Which sentence correctly uses à vs. de verb glue?",
      "options": [
        "J'ai commencé à lire et j'ai décidé de continuer.",
        "J'ai commencé de lire et j'ai décidé à continuer.",
        "J'ai commencé lire et j'ai décidé continuer.",
        "J'ai commencé pour lire et j'ai décidé à continuer."
      ],
      "target_answer": "J'ai commencé à lire et j'ai décidé de continuer.",
      "meaning": "I started to read and I decided to continue.",
      "explanation": "Commencer glues with à; décider glues with de."
    },
    {
      "id": "fr5231_e4",
      "type": "transcribe",
      "prompt": "Build this smooth two-part thought:",
      "idea": "'I understand what you say so I am going to help'",
      "cues": [
        "I understand → Je comprends",
        "what you say → ce que tu dis",
        "so I'm going to help → donc je vais aider"
      ],
      "idea_parts": [
        "I understand → Je comprends",
        "what you say → ce que tu dis",
        "so I'm going to help → donc je vais aider"
      ],
      "target_answer": "Je comprends ce que tu dis donc je vais aider",
      "meaning": "I understand what you say, so I'm going to help",
      "word_bank": [
        "Je",
        "comprends",
        "ce",
        "que",
        "tu",
        "dis",
        "donc",
        "je",
        "vais",
        "aider",
        "qui",
        "pourtant"
      ],
      "explanation": "Tu is a subject → ce que tu dis, linked cleanly to the result with donc."
    },
    {
      "id": "fr5231_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "D'abord nous parlons, ensuite nous décidons, enfin nous agissons.",
      "replays": 3,
      "target_answer": "D'abord nous parlons, ensuite nous décidons, enfin nous agissons.",
      "meaning": "First we talk, next we decide, finally we act.",
      "explanation": "The classic three-step story spine: d'abord → ensuite → enfin."
    }
  ],
  "twist": {
    "prompt": "Weigh pros and cons with 'par contre' and 'réalité': say 'The hotel is pretty on the other hand in reality it is far'",
    "target_answer": "L'hôtel est joli par contre en réalité il est loin",
    "word_bank": [
      "L'hôtel",
      "est",
      "joli",
      "par",
      "contre",
      "en",
      "réalité",
      "il",
      "est",
      "loin",
      "donc",
      "pourtant"
    ],
    "explanation": "Par contre introduces a friendly spoken contrast — recycled with joli, réalité, and loin!"
  },
  "summary": {
    "outcome": "Link infinitives with à vs. de, pick ce qui vs. ce que, and organize ideas with discourse connectors.",
    "use_example": {
      "german": "D'abord j'ai décidé de continuer, ensuite j'ai compris ce que tu disais.",
      "english": "First I decided to continue, then I understood what you were saying."
    },
    "takeaway": "Ce qui sits before a verb, ce que before a subject — and d'abord/ensuite/enfin structure any story.",
    "curiosity_teaser": "Continue to the final branch lesson for everyday spoken French and Norman sound twins."
  }
};

export default lesson;
