import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5232,
  "slug": "spoken-french-etiquette-and-norman-twins",
  "title": "Real Spoken French, Etiquette & Norman Sound Twins",
  "subtitle": "Sound natural with en fait, du coup, quand même, ça marche — plus two last sound-bridge gifts (W↔G and C↔CH)",
  "phase": 5,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "en_fait",
    "du_coup",
    "quand_même",
    "ça_marche",
    "guerre",
    "garder",
    "gagner",
    "chat",
    "chien",
    "chanter",
    "cheval",
    "bonheur",
    "invitation",
    "chance",
    "honneur"
  ],
  "table_word_ids": [
    "en_fait",
    "du_coup",
    "quand_même",
    "ça_marche",
    "guerre",
    "garder",
    "gagner",
    "chat",
    "chien",
    "cheval"
  ],
  "hook": {
    "title": "How People Actually Talk in Paris — Plus Two Fun Sound Twins",
    "content": "Open your ears in any French café and you'll hear four tiny phrases every sixty seconds: en fait (actually — pronounce that final T!), du coup (so / as a result), quand même (anyway / still), and ça marche ! (sounds good / deal!). And to close your bridge from English to French, here are two last fun sound-twin gifts: (1) English W often equals French G/Gu (war ↔ guerre, ward ↔ garder, win/gain ↔ gagner); (2) English hard C/Ca often softened to French CH (cat ↔ chat, canine ↔ chien, chant ↔ chanter, cavalry ↔ cheval)!",
    "footnotes": [
      {
        "marker": "1",
        "title": "Phone & email etiquette in 10 seconds",
        "content": "Answer the phone with 'Allô ?' (never for greeting in person!). Start a casual message with 'Salut !', a polite email with 'Bonjour,', and close formally with 'Cordialement,' (Warm regards) or warmly with 'À bientôt !'.",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Fast-speech ear training",
        "content": "In relaxed conversation, you'll hear French speakers blend Je suis into 'chuis', Je ne sais pas into 'chais pas', and Il y a into 'y'a'. You don't have to speak that fast — just recognizing it makes real conversations click!",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Spoken Glue (en fait, du coup, quand même, ça marche) | W ↔ G (guerre, garder) | C ↔ CH (chat, chien, cheval)",
    "content": "Try a real conversational exchange: 'On se retrouve à midi ? — En fait, j'ai une réunion, du coup je viens à treize heures. — Ça marche, à tout à l'heure !' Simple, warm, and 100% authentic.",
    "linguist_note": "Notice cheval (horse) ends in -al, so its plural flips to -aux: les chevaux (just like un journal → des journaux).",
    "trap_note": "Remember to pronounce the final T in en fait (/ɑ̃ fɛt/) so it sounds crisp and distinct from il fait (/il fɛ/)."
  },
  "exercises": [
    {
      "id": "fr5232_e1",
      "type": "matching_pairs",
      "prompt": "Match each spoken expression or sound twin to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "actually / in fact",
          "german": "en fait"
        },
        {
          "id": "p2",
          "english": "so / as a result (spoken)",
          "german": "du coup"
        },
        {
          "id": "p3",
          "english": "anyway / even so",
          "german": "quand même"
        },
        {
          "id": "p4",
          "english": "sounds good / deal!",
          "german": "ça marche !"
        },
        {
          "id": "p5",
          "english": "to keep / guard (ward)",
          "german": "garder"
        },
        {
          "id": "p6",
          "english": "to win / earn (gain)",
          "german": "gagner"
        }
      ],
      "target_answer": "en fait, du coup, quand même, ça marche !, garder, gagner",
      "meaning": "Everyday spoken French glue and W↔G sound twins",
      "explanation": "These four conversational phrases appear in virtually every modern French conversation."
    },
    {
      "id": "fr5232_e2",
      "type": "shift_select",
      "prompt": "Your friend suggests 'On déjeune ensemble demain ?' What is the most natural casual 'Sounds good!' reply?",
      "options": [
        "Ça marche !",
        "En fait !",
        "Du coup !",
        "Cordialement !"
      ],
      "target_answer": "Ça marche !",
      "meaning": "Sounds good / Works for me!",
      "explanation": "Ça marche ! (literally 'that walks') is the everyday French green light for any plan."
    },
    {
      "id": "fr5232_e3",
      "type": "shift_select",
      "prompt": "Which group shows the French C ↔ CH sound twin at work?",
      "options": [
        "chat, chien, chanter, cheval",
        "guerre, garder, gagner, garantir",
        "en fait, du coup, quand même, ça marche",
        "bonheur, honneur, chance, invitation"
      ],
      "target_answer": "chat, chien, chanter, cheval",
      "meaning": "cat, dog (canine), sing (chant), horse (cavalry)",
      "explanation": "Hard C before A in Latin/English softened cleanly to CH in French."
    },
    {
      "id": "fr5232_e4",
      "type": "transcribe",
      "prompt": "Build this natural spoken-French pivot:",
      "idea": "'It is raining but we are going out anyway'",
      "cues": [
        "It is raining → Il pleut",
        "but we're going out → mais on sort",
        "anyway → quand même"
      ],
      "idea_parts": [
        "It is raining → Il pleut",
        "but we're going out → mais on sort",
        "anyway → quand même"
      ],
      "target_answer": "Il pleut mais on sort quand même",
      "meaning": "It's raining, but we're going out anyway",
      "word_bank": [
        "Il",
        "pleut",
        "mais",
        "on",
        "sort",
        "quand",
        "même",
        "du",
        "coup",
        "fait"
      ],
      "explanation": "Quand même adds that unmistakably French 'anyway / all the same' warmth."
    },
    {
      "id": "fr5232_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "En fait, mon chien et mon chat dorment sur le canapé.",
      "replays": 3,
      "target_answer": "En fait, mon chien et mon chat dorment sur le canapé.",
      "meaning": "Actually, my dog and my cat are sleeping on the sofa.",
      "explanation": "Weaves en fait + C↔CH twins (chien, chat) + dormir + le canapé!"
    }
  ],
  "twist": {
    "prompt": "Close the course with a warm spoken sentence recycling 'invitation' and 'bonheur': say 'Thanks for the invitation so I am coming with joy'",
    "target_answer": "Merci pour l'invitation du coup je viens avec bonheur",
    "word_bank": [
      "Merci",
      "pour",
      "l'invitation",
      "du",
      "coup",
      "je",
      "viens",
      "avec",
      "bonheur",
      "honneur",
      "chance"
    ],
    "explanation": "Recycles invitation and bonheur with modern spoken du coup — full circle from Topic 1 to A2!"
  },
  "summary": {
    "outcome": "Use natural spoken glue (en fait, du coup, quand même, ça marche) and recognize W↔G and C↔CH twins.",
    "use_example": {
      "german": "En fait il pleut, du coup on prend le métro mais on sort quand même !",
      "english": "Actually it's raining, so we're taking the metro, yet we're going out anyway!"
    },
    "takeaway": "Four spoken phrases plus W↔G (guerre/garder/gagner) and C↔CH (chat/chien/cheval) complete your A1–A2 bridge.",
    "curiosity_teaser": "Celebrate with the Le Pont Capstone reading on Topic 30!"
  }
};

export default lesson;
