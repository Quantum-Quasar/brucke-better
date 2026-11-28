import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 5162,
  slug: "arreter-gouter-ecole-etudier",
  title: "Arrêter, Goûter, École & Étudier",
  subtitle: "The Missing-S rule on verbs and initial é- words: stop/quit, taste vs attempt, school, and study",
  phase: 2,
  shift_categories: ["doublet"],
  word_ids: [
    "école",
    "étudier",
    "arrêter",
    "fumer",
    "goûter",
    "essayer",
    "près",
    "montrer",
    "poisson",
    "pêcher",
  ],
  table_word_ids: [
    "école",
    "étudier",
    "arrêter",
    "fumer",
    "goûter",
    "essayer",
    "près",
    "montrer",
  ],
  hook: {
    title: "School → École, Study → Étudier, Arrest → Arrêter",
    content:
      "The vanished S doesn't only leave a circumflex hat inside nouns — it unlocks everyday verbs and initial é- words too! When an English word starts with S + P/T/C (school, study), French drops the S and puts é- in front: school → l'école, study → étudier! Inside verbs, the vanished S leaves its hat just like before: arrest → arrêter (which means both 'arrest' and everyday 'to stop'!), gusto/disgusting → goûter (to taste / try food!), and monster → montrer (to show — S dropped before T!).",
    footnotes: [
      {
        marker: "1",
        title: "Arrêter vs arrêter de vs s'arrêter",
        content:
          "Stopping an object takes a direct noun: J'arrête la voiture (I'm stopping the car). Quitting a habit takes de: Je veux arrêter de fumer ('I want to stop of smoking' — fumer from English fume!). Stopping yourself takes a reflexive pronoun: Je m'arrête ('I stop myself'), Tu ne t'arrêtes pas ?.",
        interest: true,
      },
      {
        marker: "2",
        title: "Two verbs for English 'to try': goûter (food) vs essayer de (actions)",
        content:
          "Trying food uses goûter (or goûter à, depending on the speaker: Tu dois goûter le poisson du village / Tu dois goûter au poisson du village). Attempting an action uses essayer de (from English essay = attempt): Tu dois essayer de pêcher ('You have to try to fish').",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Spot Initial é- and Circumflex Verbs Built by Dropping S",
    content:
      "Compare the English S-cluster with its French twin:\n• school → l'école (feminine — final E! J'habite près de l'école)\n• study → étudier (J'étudie, Je n'étudie rien, Où étudies-tu ? / Tu étudies où ?)\n• arrest → arrêter (J'arrête de fumer, Je ne m'arrête pas)\n• gusto → goûter / goûter à (Tu dois goûter au poisson du village)\n• monster → montrer (S dropped before T; Je veux te le montrer)\nNotice près de ('near to' is literally 'near of/from'): Il habite près de l'hôpital, Elle est près de l'école.",
    linguist_note:
      "Initial S + consonant was hard to start a syllable with in Late Latin, so speakers added a helper vowel in front (escola → escole), and later dropped the S to leave é- (école, étudier, état/state, étoile/star).",
    trap_note:
      "Don't use *goûter for trying an activity or *essayer for tasting a dish: Tu dois goûter le poisson (taste the fish) vs Tu dois essayer de pêcher (attempt to fish). And remember près ALWAYS pairs with de (près de l'école, never *près à l'école).",
  },
  exercises: [
    {
      id: "fr5162_e1",
      type: "matching_pairs",
      prompt: "Match each French word to its S-bearing English twin:",
      matching_pairs: [
        { id: "p1", english: "school", german: "l'école" },
        { id: "p2", english: "to study", german: "étudier" },
        { id: "p3", english: "to stop / quit (arrest)", german: "arrêter" },
        { id: "p4", english: "to taste food (gusto)", german: "goûter" },
        { id: "p5", english: "to show (monster)", german: "montrer" },
        { id: "p6", english: "to smoke (fume)", german: "fumer" },
      ],
      target_answer: "l'école, étudier, arrêter, goûter, montrer, fumer",
      meaning: "school, to study, to stop/quit, to taste, to show, to smoke",
      explanation: "Dropping S before C/T gives you both initial é- (école, étudier) and circumflex verbs (arrêter, goûter).",
    },
    {
      id: "fr5162_e2",
      type: "shift_select",
      prompt: "You want to say 'You have to try to fish' (attempting an action, NOT tasting food). Which sentence is right?",
      options: [
        "Tu dois essayer de pêcher",
        "Tu dois goûter de pêcher",
        "Tu dois goûter au pêcher",
        "Tu dois essayer pêcher",
      ],
      target_answer: "Tu dois essayer de pêcher",
      meaning: "You have to try to fish",
      explanation: "Attempting an action uses essayer + de; tasting food uses goûter (or goûter à).",
    },
    {
      id: "fr5162_e3",
      type: "derive",
      prompt: "Apply the 'drop initial S, add é-' rule to English 'study' to build the French infinitive:",
      english_hint: "ends in -er",
      target_answer: "étudier",
      meaning: "to study",
      explanation: "study → étudier (just like school → école).",
    },
    {
      id: "fr5162_e4",
      type: "transcribe",
      prompt: "Say in French:",
      idea: "'I want to quit smoking'",
      cues: [
        "I want → Je veux",
        "to quit ('stop of') → arrêter de",
        "smoking ('to smoke', from fume) → fumer",
      ],
      idea_parts: [
        "I want → Je veux",
        "to stop of → arrêter de",
        "to smoke → fumer",
      ],
      target_answer: "Je veux arrêter de fumer",
      meaning: "I want to quit smoking",
      word_bank: ["Je", "veux", "arrêter", "de", "fumer", "essayer", "à", "m'arrête"],
      explanation: "Arrêter de + infinitive means to quit doing something: Je veux arrêter de fumer.",
      diagnosis: {
        slip: "left out de between arrêter and fumer",
        cue: "French says 'stop OF smoking' → arrêter de fumer.",
      },
    },
    {
      id: "fr5162_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "J'habite près de l'école",
      replays: 2,
      target_answer: "J'habite près de l'école",
      meaning: "I live near the school",
      cues: [
        "I live → J'habite (silent H contracts with je)",
        "near ('near of') → près de",
        "the school → l'école",
      ],
      explanation: "Près de contracts with vowel-initial nouns via l': près de l'école, près de l'hôpital.",
      affirmation: "Crisp! You heard the open è of près and the elided l'école.",
    },
  ],
  twist: {
    prompt: "Taste with goûter à + au contraction — say 'You have to try the fish from the village':",
    target_answer: "Tu dois goûter au poisson du village",
    word_bank: ["Tu", "dois", "goûter", "au", "poisson", "du", "village", "à", "le", "de"],
    explanation: "goûter à + le poisson fuses to au poisson, and de + le village fuses to du village!",
  },
  summary: {
    outcome: "Apply the Missing-S rule to initial é- words (école, étudier) and verbs (arrêter, goûter, montrer), and separate goûter (taste) from essayer de (attempt).",
    use_example: {
      german: "J'arrête de fumer et j'étudie près de l'école.",
      english: "I'm quitting smoking and studying near the school.",
    },
    takeaway: "Initial é- (école, étudier) and circumflex verbs (arrêter, goûter) are the exact same Missing-S bridge in action.",
    curiosity_teaser: "Head back to the main trail ([11] Adjectives & the Silent -s) with this whole S-bridge in your pocket.",
  },
};

export default lesson;
