import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1803,
  "slug": "core-irregular-verb-families",
  "title": "The Core Irregular Verb Families",
  "subtitle": "Tame dire, lire, écrire, mettre, boire, dormir, ouvrir, and suivre in three simple families",
  "phase": 4,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "dire",
    "lire",
    "écrire",
    "mettre",
    "boire",
    "croire",
    "ouvrir",
    "offrir",
    "dormir",
    "servir",
    "suivre",
    "erreur",
    "entrer",
    "continuer"
  ],
  "table_word_ids": [
    "dire",
    "lire",
    "écrire",
    "mettre",
    "boire",
    "ouvrir",
    "dormir",
    "suivre"
  ],
  "hook": {
    "title": "Irregulars Aren't Random — They Travel in Three Families",
    "content": "Instead of memorizing 15 verb tables, group French's everyday irregulars into three tiny patterns. (1) The Sleepers (dormir, partir, sortir, servir) drop their middle consonant in the singular (je dors, je pars, je sors, je sers) and wake it back up in the plural (nous dormons). (2) The -er Disguisers (ouvrir, offrir) look like -ir verbs but wear plain -er endings (j'ouvre, tu offres!). (3) The Short-Singular / Consonant-Plural crew (dire, lire, écrire, mettre, boire, croire, suivre) stay crisp in je/tu/il and wake up a consonant in nous/vous/ils.",
    "footnotes": [
      {
        "marker": "1",
        "title": "The funniest twin in French: je suis",
        "content": "Suivre (to follow — like pursue) conjugates as je suis, tu suis, il suit. Yes, je suis means BOTH 'I am' AND 'I follow'! Context always tells you which one — and Suivez-moi! means 'Follow me!'",
        "interest": true
      },
      {
        "marker": "2",
        "title": "One famous short vous form: vous dites",
        "content": "Just like vous faites (never *faisez), dire has a punchy short vous form: vous dites (never *disez!).",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Sleepers (je dors/nous dormons) | -er Disguisers (j'ouvre) | Short-Singular (je lis/nous lisons)",
    "content": "Notice the English roots doing half the work: dire (dictate), lire (legible), écrire (scribe), mettre (transmit), boire (beverage), croire (credible), ouvrir (overture), dormir (dormitory), servir (serve). Once you hear the rhythm — short singular, fuller plural — every single one clicks into place.",
    "linguist_note": "Past participles are short and punchy too: dit, lu, écrit, mis, bu, cru, ouvert, offert, dormi, suivi.",
    "trap_note": "Never say *vous disez (it's vous dites!) and never give ouvrir -is/-it endings — it's j'ouvre, tu ouvres, il ouvre, just like parler."
  },
  "exercises": [
    {
      "id": "fr1803_e1",
      "type": "matching_pairs",
      "prompt": "Match each core verb form to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "you say (formal/plural)",
          "german": "vous dites"
        },
        {
          "id": "p2",
          "english": "we write",
          "german": "nous écrivons"
        },
        {
          "id": "p3",
          "english": "I sleep",
          "german": "je dors"
        },
        {
          "id": "p4",
          "english": "I open",
          "german": "j'ouvre"
        },
        {
          "id": "p5",
          "english": "we drink",
          "german": "nous buvons"
        },
        {
          "id": "p6",
          "english": "follow me!",
          "german": "suivez-moi !"
        }
      ],
      "target_answer": "vous dites, nous écrivons, je dors, j'ouvre, nous buvons, suivez-moi !",
      "meaning": "High-frequency irregular verb forms",
      "explanation": "Three compact families cover almost all A1–A2 irregular verbs."
    },
    {
      "id": "fr1803_e2",
      "type": "shift_select",
      "prompt": "Ouvrir wears -er endings in the present tense. How do you say 'She opens the window'?",
      "options": [
        "Elle ouvre la fenêtre.",
        "Elle ouvrit la fenêtre.",
        "Elle ouvris la fenêtre.",
        "Elle ouvrira la fenêtre."
      ],
      "target_answer": "Elle ouvre la fenêtre.",
      "meaning": "She opens the window.",
      "explanation": "Ouvrir and offrir conjugate like regular -er verbs in the present: j'ouvre, tu ouvres, elle ouvre."
    },
    {
      "id": "fr1803_e3",
      "type": "shift_select",
      "prompt": "How do you ask politely 'What are you saying?' using vous?",
      "options": [
        "Qu'est-ce que vous dites ?",
        "Qu'est-ce que vous disez ?",
        "Qu'est-ce que vous direz ?",
        "Qu'est-ce que vous dis ?"
      ],
      "target_answer": "Qu'est-ce que vous dites ?",
      "meaning": "What are you saying?",
      "explanation": "Dire has the famous short vous form: vous dites (just like vous faites)."
    },
    {
      "id": "fr1803_e4",
      "type": "transcribe",
      "prompt": "Build this everyday sentence with écrire and lire:",
      "idea": "'I read the letter and I write without a mistake'",
      "cues": [
        "I read the letter → Je lis la lettre",
        "and I write → et j'écris",
        "without a mistake → sans erreur"
      ],
      "idea_parts": [
        "I read the letter → Je lis la lettre",
        "and I write → et j'écris",
        "without a mistake → sans erreur"
      ],
      "target_answer": "Je lis la lettre et j'écris sans erreur",
      "meaning": "I read the letter and I write without a mistake",
      "word_bank": [
        "Je",
        "lis",
        "la",
        "lettre",
        "et",
        "j'écris",
        "sans",
        "erreur",
        "lisons",
        "dors"
      ],
      "explanation": "Short singular forms (je lis, j'écris) recycled with sans erreur."
    },
    {
      "id": "fr1803_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Je dors bien et je bois beaucoup d'eau.",
      "replays": 3,
      "target_answer": "Je dors bien et je bois beaucoup d'eau.",
      "meaning": "I sleep well and I drink a lot of water.",
      "explanation": "Dormir drops its M in je dors; boire takes je bois."
    }
  ],
  "twist": {
    "prompt": "Use the past participle of ouvrir + entrer: say 'We opened the door and we went in'",
    "target_answer": "Nous avons ouvert la porte et nous sommes entrés",
    "word_bank": [
      "Nous",
      "avons",
      "ouvert",
      "la",
      "porte",
      "et",
      "nous",
      "sommes",
      "entrés",
      "ouvri",
      "continuer"
    ],
    "explanation": "Ouvrir has the irregular participle ouvert (like 'overt'), and entrer takes être!"
  },
  "summary": {
    "outcome": "Conjugate dire, lire, écrire, mettre, boire, croire, dormir, ouvrir, offrir, and suivre in three compact families.",
    "use_example": {
      "german": "J'ouvre la fenêtre, je bois un café, et j'écris une lettre.",
      "english": "I open the window, drink a coffee, and write a letter."
    },
    "takeaway": "Sleepers drop a consonant in singular, -er disguisers wear -er endings, and short singulars wake consonants in plural.",
    "curiosity_teaser": "Next up: paint past scenes with the storytelling imparfait."
  }
};

export default lesson;
