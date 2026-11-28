import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 404,
  "slug": "negation-beyond-pas",
  "title": "Negation Beyond Pas: Personne, Aucun & Ni...Ni",
  "subtitle": "Swap pas for nobody, not a single one, or neither...nor inside the same ne... sandwich",
  "phase": 1,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "personne",
    "quelqu_un",
    "aucun",
    "ni",
    "invitation",
    "erreur",
    "chance",
    "café"
  ],
  "table_word_ids": [
    "personne",
    "quelqu_un",
    "aucun",
    "ni",
    "erreur",
    "invitation"
  ],
  "hook": {
    "title": "One Sandwich, Four Different Fillings",
    "content": "You already know the ne...pas sandwich wraps around the verb. The secret is that pas is only the default second slice of bread! Whenever you want to say 'nobody', 'not a single one', or 'neither...nor', you simply swap pas out for personne, aucun(e), or ni...ni — never stack pas on top of them.",
    "footnotes": [
      {
        "marker": "1",
        "title": "Why personne means both 'person' and 'nobody'",
        "content": "Originally, personne just meant 'a person' (la personne). Inside a ne... sandwich, 'I do not see a person' naturally turned into 'I see nobody' — so on its own in a short answer ('Qui est là ? — Personne !'), it now means 'Nobody!'",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Drop the article after ni...ni",
        "content": "In French, ne...ni...ni sweeps away un, une, du, de la, and des: you say Je ne bois ni café ni thé (literally 'neither coffee nor tea'), clean and bare.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Quelqu'un → Ne...personne | Un → Ne...aucun(e) | Et → Ne...ni...ni",
    "content": "Pair every positive word with its negative twin: quelqu'un (someone) flips to ne...personne (nobody); un/une flips to ne...aucun / aucune (not a single — always singular!); and et/ou flips to ne...ni...ni. Notice how early friends like une invitation, une erreur, and la chance slide straight into these frames: Je n'ai aucune erreur (I don't have a single mistake).",
    "linguist_note": "Personne can even stand at the front as the subject: Personne n'est ici (Nobody is here). Keep the ne right before the verb and leave pas out completely.",
    "trap_note": "Never say *Je ne vois pas personne or *Je n'ai pas aucune erreur. Personne, aucun, and ni already carry the full negative charge — adding pas would be a double negative."
  },
  "exercises": [
    {
      "id": "fr404_e1",
      "type": "matching_pairs",
      "prompt": "Match each negative or indefinite frame to its meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "someone / somebody",
          "german": "quelqu'un"
        },
        {
          "id": "p2",
          "english": "nobody / no one",
          "german": "ne ... personne"
        },
        {
          "id": "p3",
          "english": "not a single mistake",
          "german": "aucune erreur"
        },
        {
          "id": "p4",
          "english": "neither coffee nor tea",
          "german": "ni café ni thé"
        },
        {
          "id": "p5",
          "english": "no chance at all",
          "german": "aucune chance"
        }
      ],
      "target_answer": "quelqu'un, ne ... personne, aucune erreur, ni café ni thé, aucune chance",
      "meaning": "Core negation frames beyond ne...pas",
      "explanation": "Swap pas for personne, aucun(e), or ni...ni — and keep aucun(e) matched to the noun's gender."
    },
    {
      "id": "fr404_e2",
      "type": "shift_select",
      "prompt": "How do you say 'I don't have a single mistake' in French?",
      "options": [
        "Je n'ai aucune erreur.",
        "Je n'ai pas aucune erreur.",
        "Je n'ai aucun erreur.",
        "Je ne pas ai erreur."
      ],
      "target_answer": "Je n'ai aucune erreur.",
      "meaning": "I don't have a single mistake.",
      "explanation": "Erreur is feminine (une erreur), so aucun becomes aucune — and never add pas alongside aucune."
    },
    {
      "id": "fr404_e3",
      "type": "transcribe",
      "prompt": "Build this sentence piece by piece:",
      "idea": "'Nobody has an invitation'",
      "cues": [
        "Nobody (subject) → Personne",
        "has not → n'a",
        "an invitation → d'invitation or une invitation → here: Personne n'a d'invitation? Wait: let's use 'Personne n'a mon invitation'"
      ],
      "idea_parts": [
        "Nobody → Personne",
        "doesn't have → n'a",
        "my invitation → mon invitation"
      ],
      "target_answer": "Personne n'a mon invitation",
      "meaning": "Nobody has my invitation",
      "word_bank": [
        "Personne",
        "n'a",
        "mon",
        "invitation",
        "pas",
        "quelqu'un",
        "erreur"
      ],
      "explanation": "When personne is the subject, put it first, keep n' before the verb, and leave pas out."
    },
    {
      "id": "fr404_e4",
      "type": "dictation",
      "prompt": "Listen carefully and type the French sentence:",
      "spoken": "Je ne veux ni café ni chocolat.",
      "replays": 3,
      "target_answer": "Je ne veux ni café ni chocolat.",
      "meaning": "I want neither coffee nor chocolate.",
      "explanation": "Notice how du disappears completely after ni — just ni café ni chocolat."
    },
    {
      "id": "fr404_e5",
      "type": "shift_select",
      "prompt": "Someone asks 'Quelqu'un est là ?' (Is anyone here?). What is the natural one-word 'Nobody!' reply?",
      "options": [
        "Personne !",
        "Aucun !",
        "Pas personne !",
        "Rien !"
      ],
      "target_answer": "Personne !",
      "meaning": "Nobody!",
      "explanation": "On its own as a short reply, Personne! means 'Nobody!' — while Rien! means 'Nothing!'."
    }
  ],
  "twist": {
    "prompt": "Combine two patterns: say 'Nobody made a single mistake' using our core blocks (Literally: Nobody has no mistake → 'Personne n'a aucune erreur' or 'Je ne vois personne ici'): build 'I see nobody here'",
    "target_answer": "Je ne vois personne ici",
    "word_bank": [
      "Je",
      "ne",
      "vois",
      "personne",
      "ici",
      "pas",
      "quelqu'un"
    ],
    "explanation": "Personne replaces pas right after the verb: Je ne vois personne ici."
  },
  "summary": {
    "outcome": "Negate with personne, aucun(e), and ni...ni without stacking pas.",
    "use_example": {
      "german": "Je n'ai aucune erreur et je ne bois ni café ni thé.",
      "english": "I don't have a single mistake and I drink neither coffee nor tea."
    },
    "takeaway": "Swap pas out of the ne... sandwich whenever you say nobody, none, or neither...nor.",
    "curiosity_teaser": "Next up on Le Pont: unlock être and its core everyday forms."
  }
};

export default lesson;
