import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5211,
  "slug": "at-the-doctor-and-pharmacy",
  "title": "At the Doctor & Pharmacy",
  "subtitle": "Explain symptoms with avoir mal à, tell le médecin from le médicament, and follow pharmacy advice",
  "phase": 4,
  "shift_categories": [
    "doublet",
    "ance",
    "eur",
    "ment"
  ],
  "word_ids": [
    "santé",
    "malade",
    "fatigué",
    "fièvre",
    "rhume",
    "dos",
    "ventre",
    "gorge",
    "médecin",
    "médicament",
    "ordonnance",
    "douleur",
    "grave",
    "se_reposer",
    "chaleur",
    "terrible",
    "hiver"
  ],
  "table_word_ids": [
    "malade",
    "fatigué",
    "fièvre",
    "rhume",
    "dos",
    "ventre",
    "gorge",
    "médecin",
    "médicament",
    "ordonnance"
  ],
  "hook": {
    "title": "One Tiny Pattern Tells the Doctor Everything: Avoir Mal à",
    "content": "In French, you don't say 'My head hurts' — you say 'I have ache at the head': J'ai mal à la tête! Plug in any body part and watch à contract automatically: J'ai mal au dos (back — dorsal), J'ai mal au ventre (stomach — ventral), J'ai mal à la gorge (throat — gorge), J'ai mal aux yeux (eyes). Add your symptom words — malade (malady), fatigué (fatigued), de la fièvre (fever), un rhume (a cold) — and you can handle any doctor or pharmacy visit calmly.",
    "footnotes": [
      {
        "marker": "1",
        "title": "Le médecin (person) vs. Le médicament (pills)",
        "content": "Watch the endings: le médecin is the doctor (you go chez le médecin), while le médicament (-ment = thing/substance) is the medicine you pick up at la pharmacie with your ordonnance (prescription)!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Rester vs. Se reposer — classic false friend!",
        "content": "Rester means 'to STAY' (not to rest!). To rest is reflexive se reposer (like English 'repose'): Je reste au lit pour me reposer (I'm staying in bed to rest).",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Avoir mal au (m.) / à la (f.) / aux (pl.) | Être malade / fatigué(e) | Ce n'est pas grave",
    "content": "Put the whole visit together: Docteur, je suis malade depuis hier, j'ai de la fièvre et j'ai mal à la gorge. — Ce n'est pas grave, c'est un petit rhume. Voici une ordonnance pour la pharmacie, et reposez-vous bien !",
    "linguist_note": "À votre santé ! (or simply Santé !) literally means 'To your health!' — it's also how you say 'Cheers!' in French.",
    "trap_note": "Never say *J'ai un froid for catching a cold! A head cold is un rhume (J'ai un rhume); J'ai froid just means 'I feel chilly'."
  },
  "exercises": [
    {
      "id": "fr5211_e1",
      "type": "matching_pairs",
      "prompt": "Match each health expression to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "I have a sore throat",
          "german": "J'ai mal à la gorge"
        },
        {
          "id": "p2",
          "english": "My back hurts",
          "german": "J'ai mal au dos"
        },
        {
          "id": "p3",
          "english": "a cold (illness)",
          "german": "un rhume"
        },
        {
          "id": "p4",
          "english": "prescription",
          "german": "une ordonnance"
        },
        {
          "id": "p5",
          "english": "to rest",
          "german": "se reposer"
        },
        {
          "id": "p6",
          "english": "It's not serious / No big deal",
          "german": "Ce n'est pas grave"
        }
      ],
      "target_answer": "J'ai mal à la gorge, J'ai mal au dos, un rhume, une ordonnance, se reposer, Ce n'est pas grave",
      "meaning": "Core doctor and pharmacy phrases",
      "explanation": "Avoir mal à + contracted article covers every ache cleanly."
    },
    {
      "id": "fr5211_e2",
      "type": "shift_select",
      "prompt": "How do you say 'I'm going to the doctor because I have a stomachache'?",
      "options": [
        "Je vais chez le médecin parce que j'ai mal au ventre.",
        "Je vais au médicament parce que j'ai mal à le ventre.",
        "Je vais chez le médecin parce que je suis mal au ventre.",
        "Je vais à le médecin parce que j'ai mal en ventre."
      ],
      "target_answer": "Je vais chez le médecin parce que j'ai mal au ventre.",
      "meaning": "I'm going to the doctor because I have a stomachache.",
      "explanation": "Use chez + person (chez le médecin) and avoir mal au + masculine body part (au ventre)."
    },
    {
      "id": "fr5211_e3",
      "type": "shift_select",
      "prompt": "Which sentence avoids the rester / se reposer false-friend trap?",
      "options": [
        "Je reste à la maison pour me reposer.",
        "Je repose à la maison pour me rester.",
        "Je me reste à la maison pour reposer.",
        "Je suis rester à la maison pour me reposer."
      ],
      "target_answer": "Je reste à la maison pour me reposer.",
      "meaning": "I'm staying home to rest.",
      "explanation": "Rester = to stay; se reposer = to rest."
    },
    {
      "id": "fr5211_e4",
      "type": "transcribe",
      "prompt": "Build this pharmacy sentence:",
      "idea": "'Here is my prescription I need this medicine'",
      "cues": [
        "Here is my prescription → Voici mon ordonnance",
        "I need → j'ai besoin de",
        "this medicine → ce médicament"
      ],
      "idea_parts": [
        "Here is my prescription → Voici mon ordonnance",
        "I need → j'ai besoin de",
        "this medicine → ce médicament"
      ],
      "target_answer": "Voici mon ordonnance j'ai besoin de ce médicament",
      "meaning": "Here is my prescription, I need this medicine",
      "word_bank": [
        "Voici",
        "mon",
        "ordonnance",
        "j'ai",
        "besoin",
        "de",
        "ce",
        "médicament",
        "médecin",
        "ma"
      ],
      "explanation": "Ordonnance starts with a vowel so 'my' is mon ordonnance, and médicament is masculine."
    },
    {
      "id": "fr5211_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Je suis fatigué et j'ai de la fièvre.",
      "replays": 3,
      "target_answer": "Je suis fatigué et j'ai de la fièvre.",
      "meaning": "I am tired and I have a fever.",
      "explanation": "Être fatigué + avoir de la fièvre."
    }
  ],
  "twist": {
    "prompt": "Recycle 'terrible' and 'hiver': say 'In winter I often have a terrible cold'",
    "target_answer": "En hiver j'ai souvent un rhume terrible",
    "word_bank": [
      "En",
      "hiver",
      "j'ai",
      "souvent",
      "un",
      "rhume",
      "terrible",
      "froid",
      "douleur"
    ],
    "explanation": "Un rhume = a cold (never *un froid!), paired with en hiver and souvent."
  },
  "summary": {
    "outcome": "Describe aches with avoir mal à, distinguish le médecin from le médicament, and follow pharmacy advice.",
    "use_example": {
      "german": "Je vais chez le médecin parce que j'ai mal à la gorge et de la fièvre.",
      "english": "I'm going to the doctor because I have a sore throat and a fever."
    },
    "takeaway": "Avoir mal au/à la/aux handles every ache, and se reposer (not rester!) means to rest.",
    "curiosity_teaser": "Continue the branch for sports, music, and everyday office French."
  }
};

export default lesson;
