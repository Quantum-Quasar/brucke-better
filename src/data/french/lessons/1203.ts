import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1203,
  "slug": "venir-de-and-etre-en-train-de",
  "title": "Just Did & Right Now: Venir de & Être en train de",
  "subtitle": "Mirror the near future backward with venir de (just did) and freeze the moment with être en train de",
  "phase": 3,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "venir_de",
    "train_de",
    "préparer",
    "continuer",
    "entrer",
    "lire",
    "étudier",
    "invitation"
  ],
  "table_word_ids": [
    "venir_de",
    "train_de",
    "préparer",
    "continuer",
    "entrer",
    "lire",
    "étudier"
  ],
  "hook": {
    "title": "Three Moments Built with Zero New Verb Endings",
    "content": "You already know aller + infinitif for 'going to do' (Je vais préparer le dîner). Now flip the arrow backward: venir de + infinitif literally means 'I come from doing' — which is French for 'I just did!' (Je viens d'arriver). And to zoom in on right this second, say être en train de + infinitif — literally 'in the train/process of doing' (Je suis en train de préparer le café).",
    "footnotes": [
      {
        "marker": "1",
        "title": "Why you never need a separate '-ing' tense in French",
        "content": "Plain present (Je travaille) already covers both 'I work' and 'I am working'. Save être en train de for moments when you really want to emphasize 'right in the middle of it!'",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Watch de → d' before a vowel",
        "content": "Both frames end in de, so before a vowel or silent H it contracts cleanly: Je viens d'entrer, Je suis en train d'étudier.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Venir de (Just Did) | Être en train de (In the Middle of) | Aller (Going to)",
    "content": "All three time frames plug straight into ANY infinitive without conjugating the second verb! Just conjugate venir (je viens, tu viens, il vient, nous venons, vous venez, ils viennent) or être, drop in de/d', and attach the infinitive: Nous venons de préparer l'invitation (We just prepared the invitation).",
    "linguist_note": "You can even put venir de or être en train de into the imparfait later: Je venais d'arriver (I had just arrived), J'étais en train de dormir (I was right in the middle of sleeping).",
    "trap_note": "Don't forget the little de! Aller + infinitif takes NO preposition (Je vais manger), whereas venir de and être en train de ALWAYS need de/d' before the infinitive."
  },
  "exercises": [
    {
      "id": "fr1203_e1",
      "type": "matching_pairs",
      "prompt": "Match each three-moment frame to its meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "I just arrived",
          "german": "Je viens d'arriver"
        },
        {
          "id": "p2",
          "english": "I'm in the middle of cooking",
          "german": "Je suis en train de préparer"
        },
        {
          "id": "p3",
          "english": "I'm going to continue",
          "german": "Je vais continuer"
        },
        {
          "id": "p4",
          "english": "We just came in",
          "german": "Nous venons d'entrer"
        },
        {
          "id": "p5",
          "english": "She is reading right now",
          "german": "Elle est en train de lire"
        }
      ],
      "target_answer": "Je viens d'arriver, Je suis en train de préparer, Je vais continuer, Nous venons d'entrer, Elle est en train de lire",
      "meaning": "Recent past, ongoing present, and near future frames",
      "explanation": "Venir de = just did; être en train de = right in the middle of; aller = going to."
    },
    {
      "id": "fr1203_e2",
      "type": "shift_select",
      "prompt": "How do you say 'I just prepared the invitation'?",
      "options": [
        "Je viens de préparer l'invitation.",
        "Je vais de préparer l'invitation.",
        "Je viens préparer l'invitation.",
        "Je suis en train de préparer l'invitation."
      ],
      "target_answer": "Je viens de préparer l'invitation.",
      "meaning": "I just prepared the invitation.",
      "explanation": "Venir + de + infinitive expresses an action that just happened."
    },
    {
      "id": "fr1203_e3",
      "type": "transcribe",
      "prompt": "Build this sentence one block at a time:",
      "idea": "'We are in the middle of preparing dinner'",
      "cues": [
        "We are → Nous sommes",
        "in the middle of → en train de",
        "preparing dinner → préparer le dîner"
      ],
      "idea_parts": [
        "We are → Nous sommes",
        "in the middle of → en train de",
        "preparing dinner → préparer le dîner"
      ],
      "target_answer": "Nous sommes en train de préparer le dîner",
      "meaning": "We are in the middle of preparing dinner",
      "word_bank": [
        "Nous",
        "sommes",
        "en",
        "train",
        "de",
        "préparer",
        "le",
        "dîner",
        "venons",
        "allons"
      ],
      "explanation": "Être + en train de + infinitive freezes an action happening right this moment."
    },
    {
      "id": "fr1203_e4",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Il vient d'entrer dans le café.",
      "replays": 3,
      "target_answer": "Il vient d'entrer dans le café.",
      "meaning": "He just walked into the cafe.",
      "explanation": "De contracts to d' before entrer: Il vient d'entrer."
    },
    {
      "id": "fr1203_e5",
      "type": "shift_select",
      "prompt": "Your friend calls while you are literally studying. Which reply emphasizes 'right now, in the middle of it'?",
      "options": [
        "Je suis en train d'étudier.",
        "Je viens d'étudier.",
        "Je vais étudier.",
        "J'ai étudié."
      ],
      "target_answer": "Je suis en train d'étudier.",
      "meaning": "I am right in the middle of studying.",
      "explanation": "Être en train d'étudier zooms in on the exact moment in progress."
    }
  ],
  "twist": {
    "prompt": "Recycle 'entrer' and 'continuer' in one thought: say 'She just entered and she is going to continue'",
    "target_answer": "Elle vient d'entrer et elle va continuer",
    "word_bank": [
      "Elle",
      "vient",
      "d'entrer",
      "et",
      "elle",
      "va",
      "continuer",
      "de",
      "train"
    ],
    "explanation": "Recent past (vient d'entrer) + near future (va continuer) — neither second verb needs conjugation!"
  },
  "summary": {
    "outcome": "Express 'just did' with venir de and 'right in the middle of' with être en train de.",
    "use_example": {
      "german": "Je viens d'arriver et nous sommes en train de préparer le dîner.",
      "english": "I just arrived and we are in the middle of making dinner."
    },
    "takeaway": "Three time frames (venir de, être en train de, aller) plug into any infinitive with zero new endings.",
    "curiosity_teaser": "Next up: place objects and destinations with à, de, and chez."
  }
};

export default lesson;
