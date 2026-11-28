import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5212,
  "slug": "sports-hobbies-and-work-digital-life",
  "title": "Sports, Hobbies & Work/Digital Life",
  "subtitle": "Master faire du vs. jouer à vs. jouer de — plus everyday office, meeting, and computer French",
  "phase": 4,
  "shift_categories": [
    "ion",
    "eur",
    "doublet"
  ],
  "word_ids": [
    "musique",
    "sport",
    "natation",
    "vélo",
    "bureau",
    "ordinateur",
    "mot_de_passe",
    "fichier",
    "collègue",
    "réunion",
    "participer",
    "expérience",
    "société",
    "collection"
  ],
  "table_word_ids": [
    "sport",
    "natation",
    "vélo",
    "bureau",
    "ordinateur",
    "mot_de_passe",
    "fichier",
    "collègue",
    "réunion"
  ],
  "hook": {
    "title": "Three Verbs for Fun — and Modern French at the Office",
    "content": "Talking about hobbies in French follows one crystal-clear three-way split: (1) faire de (du / de la) for individual sports and activities (Je fais du sport, Elle fait de la natation, Il fait du vélo). (2) jouer à (au / aux) for team sports and games (Je joue au tennis, aux cartes). (3) jouer de (du / de la) for musical instruments (Je joue de la guitare, du piano). Then bring that same clarity to work: le bureau (office), l'ordinateur (computer — literally 'the organizer'), le fichier (file), le mot de passe (password), le collègue, and la réunion (meeting)!",
    "footnotes": [
      {
        "marker": "1",
        "title": "Why une réunion is every office meeting",
        "content": "In English, 'reunion' sounds like high school or family. In French offices, every single calendar call or team sync is une réunion!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Jouer à vs. Jouer de — one easy memory hook",
        "content": "You play AT a game (jouer au foot, au tennis) and you draw sound FROM an instrument (jouer du piano, de la musique).",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Faire du/de la (Activities) | Jouer au (Games) | Jouer du/de la (Music) | Work & Tech",
    "content": "Notice how early words like participer, expérience, société (company), and collection fit right into adult A2 conversations: Je participe à une réunion avec mes collègues au bureau, et après le travail je fais du vélo ou je joue de la musique.",
    "linguist_note": "L'ordinateur (-teur) is a classic French invention — literally 'the orderer/organizer', following the same -eur/-teur pattern as directeur and acteur.",
    "trap_note": "Don't mix up jouer à and jouer de! 'I play piano' is Je joue DU piano (never *au piano), and 'I play tennis' is Je joue AU tennis (never *du tennis)."
  },
  "exercises": [
    {
      "id": "fr5212_e1",
      "type": "matching_pairs",
      "prompt": "Match each hobby or office phrase to its English meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "to go swimming / do swimming",
          "german": "faire de la natation"
        },
        {
          "id": "p2",
          "english": "to play music",
          "german": "jouer de la musique"
        },
        {
          "id": "p3",
          "english": "to play tennis",
          "german": "jouer au tennis"
        },
        {
          "id": "p4",
          "english": "computer",
          "german": "l'ordinateur"
        },
        {
          "id": "p5",
          "english": "password",
          "german": "le mot de passe"
        },
        {
          "id": "p6",
          "english": "work meeting",
          "german": "la réunion"
        }
      ],
      "target_answer": "faire de la natation, jouer de la musique, jouer au tennis, l'ordinateur, le mot de passe, la réunion",
      "meaning": "Hobbies, sports, and everyday workplace vocabulary",
      "explanation": "Faire de = activity; jouer à = game/sport; jouer de = instrument/music."
    },
    {
      "id": "fr5212_e2",
      "type": "shift_select",
      "prompt": "Which sentence correctly says 'She plays piano and does cycling'?",
      "options": [
        "Elle joue du piano et elle fait du vélo.",
        "Elle joue au piano et elle joue au vélo.",
        "Elle fait du piano et elle joue du vélo.",
        "Elle joue le piano et elle fait le vélo."
      ],
      "target_answer": "Elle joue du piano et elle fait du vélo.",
      "meaning": "She plays piano and does cycling.",
      "explanation": "Instruments take jouer de (du piano); cycling takes faire de (du vélo)."
    },
    {
      "id": "fr5212_e3",
      "type": "shift_select",
      "prompt": "How do you ask a coworker 'Can you send me the file before the meeting?'",
      "options": [
        "Peux-tu m'envoyer le fichier avant la réunion ?",
        "Peux-tu m'envoyer le mot de passe avant le bureau ?",
        "Peux-tu m'envoyer la fichier avant le réunion ?",
        "Peux-tu envoyer-moi le fichier avant la réunion ?"
      ],
      "target_answer": "Peux-tu m'envoyer le fichier avant la réunion ?",
      "meaning": "Can you send me the file before the meeting?",
      "explanation": "Le fichier (masc.), la réunion (fem.), and m' sits right before the infinitive envoyer."
    },
    {
      "id": "fr5212_e4",
      "type": "transcribe",
      "prompt": "Build this everyday tech snag:",
      "idea": "'I forgot my password on my computer'",
      "cues": [
        "I forgot → J'ai oublié",
        "my password → mon mot de passe",
        "on my computer → sur mon ordinateur"
      ],
      "idea_parts": [
        "I forgot → J'ai oublié",
        "my password → mon mot de passe",
        "on my computer → sur mon ordinateur"
      ],
      "target_answer": "J'ai oublié mon mot de passe sur mon ordinateur",
      "meaning": "I forgot my password on my computer",
      "word_bank": [
        "J'ai",
        "oublié",
        "mon",
        "mot",
        "de",
        "passe",
        "sur",
        "mon",
        "ordinateur",
        "fichier",
        "bureau"
      ],
      "explanation": "Both le mot de passe and l'ordinateur are masculine (mon)."
    },
    {
      "id": "fr5212_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Mes collègues participent à la réunion au bureau.",
      "replays": 3,
      "target_answer": "Mes collègues participent à la réunion au bureau.",
      "meaning": "My coworkers are participating in the meeting at the office.",
      "explanation": "Recycles participer à with collègues, réunion, and au bureau."
    }
  ],
  "twist": {
    "prompt": "Recycle 'société' and 'expérience': say 'I have a good experience in this company'",
    "target_answer": "J'ai une bonne expérience dans cette société",
    "word_bank": [
      "J'ai",
      "une",
      "bonne",
      "expérience",
      "dans",
      "cette",
      "société",
      "réunion",
      "collection"
    ],
    "explanation": "Société means both 'society' and 'company/firm' — feminine cette société."
  },
  "summary": {
    "outcome": "Separate faire du, jouer à, and jouer de, and navigate office meetings and digital life.",
    "use_example": {
      "german": "Je fais du vélo le matin et je participe à une réunion au bureau.",
      "english": "I cycle in the morning and attend a meeting at the office."
    },
    "takeaway": "Faire de = activities, jouer à = games, jouer de = musical instruments.",
    "curiosity_teaser": "Move up to If-Worlds & A2 Traps to sharpen intermediate accuracy."
  }
};

export default lesson;
