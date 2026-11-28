import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 5172,
  slug: "porter-dynasty-and-false-friends",
  title: "The Porter Dynasty & False Friends",
  subtitle: "One root (porter) builds eight everyday verbs — plus treasure trove, envoy, monster, and why supporter means 'tolerate'",
  phase: 1,
  shift_categories: ["able", "ite"],
  word_ids: [
    "portable",
    "porter",
    "barbe",
    "exporter",
    "importer",
    "emporter",
    "transporter",
    "supporter",
    "comporter",
    "bien",
    "opportunité",
    "probabilité",
    "nécessité",
    "saisir",
    "envoyer",
    "garer",
    "chercher",
    "oublier",
  ],
  table_word_ids: [
    "portable",
    "porter",
    "barbe",
    "emporter",
    "supporter",
    "comporter",
    "bien",
    "opportunité",
    "saisir",
    "envoyer",
    "garer",
    "chercher",
  ],
  hook: {
    title: "Words Are Houses for Meanings — Sometimes a New Tenant Moves In",
    content:
      "In France, a mobile phone is le portable — literally 'the carriable'. Strip -able and add -er to get porter: to carry, AND to wear clothes or even grow a beard (Je veux porter un pantalon noir; Je veux porter la barbe!). Now snap prefixes onto porter and watch an entire dynasty appear: exporter (export), importer (import), emporter (to take away — À emporter ? at any bakery!), transporter (transport), se comporter (literally 'comport oneself' → to behave: Je dois bien me comporter, where bien links to English beneficial = 'well-eficial'!), and even l'opportunité (literally 'wind going towards the port' — Tu dois saisir l'opportunité!).",
    footnotes: [
      {
        marker: "1",
        title: "Watch out for supporter — a classic false friend!",
        content:
          "Supporter is sub- ('up from under') + porter ('to carry') — literally 'to put up with'! So Je peux le supporter means 'I can bear him / I can tolerate him', NOT 'I support him'. Meanings sometimes move out of a word-house and another tenant moves in.",
        interest: true,
      },
      {
        marker: "2",
        title: "Five more unforgettable word connections",
        content:
          "• trouver (to find) → English treasure trove literally means a 'treasure find', not a hoard!\n• envoyer (to send) → literally 'to envoy'.\n• garer (to park) → verb twin of la gare (station) and le garage.\n• chercher (to look for) → already includes 'for' (Peux-tu chercher ma voiture ?), and its two CHER syllables sound different (/ʃɛʁ.ʃe/)!\n• oublier (to forget) → English oblivion / oblivious.",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Ride the Porter Root — and Spot False Friends Early",
    content:
      "Look how far one root carries you:\n• le portable → porter (carry / wear: porter un pantalon noir, porter la barbe)\n• ex- + porter → exporter; im- + porter → importer; trans- + porter → transporter\n• em- + porter → emporter (à emporter = takeaway)\n• com- + porter → se comporter (Je dois bien me comporter — bien sits before me comporter!)\n• sub- + porter → supporter (FALSE FRIEND: to bear / tolerate — Je peux le supporter)\n• op- + port + -unité → l'opportunité (seize the opportunity = saisir l'opportunité, AI = /ɛ/, S = /z/!)\nAnd remember two more false friends from the trail: présenter = to introduce people (Peux-tu me présenter ?), and attendre = to wait for / await (no 'for' needed: Je veux l'attendre).",
    linguist_note:
      "Notice why supporter has a double P: sub- + porter assimilated the B into the following P, turning sub-porter into supporter. Tracing the literal parts ('carry up from under' → 'put up with') makes the false friend unforgettable.",
    trap_note:
      "Never translate 'I support him' as *Je le supporte (that means 'I put up with him'!). Never add pour after chercher ('to look for') or attendre ('to wait for') — the 'for' is already baked into both verbs.",
  },
  exercises: [
    {
      id: "fr5172_e1",
      type: "matching_pairs",
      prompt: "Match each member of the porter family (and friends) to its real French meaning:",
      matching_pairs: [
        { id: "p1", english: "to carry / to wear", german: "porter" },
        { id: "p2", english: "to take away (takeout)", german: "emporter" },
        { id: "p3", english: "to bear / tolerate (false friend!)", german: "supporter" },
        { id: "p4", english: "to behave oneself (comport)", german: "se comporter" },
        { id: "p5", english: "to seize (the opportunity)", german: "saisir" },
        { id: "p6", english: "to look for (no 'for' needed)", german: "chercher" },
      ],
      target_answer: "porter, emporter, supporter, se comporter, saisir, chercher",
      meaning: "carry/wear, take away, tolerate, behave, seize, look for",
      explanation: "One Latin root (port-) builds half a dozen everyday verbs — and knowing the literal 'put up with' prevents the supporter trap.",
    },
    {
      id: "fr5172_e2",
      type: "shift_select",
      prompt: "What does 'Je ne peux pas le supporter' actually mean in French?",
      options: [
        "I can't stand / tolerate him",
        "I can't support him financially",
        "I can't carry his bag",
        "I can't take him away",
      ],
      target_answer: "I can't stand / tolerate him",
      meaning: "supporter = to bear / tolerate",
      explanation: "Supporter (sub- + porter = carry up from under) means 'to put up with / tolerate', never 'to support'.",
    },
    {
      id: "fr5172_e3",
      type: "reverse_cognate",
      prompt: "Which English phrase containing 'trove' actually means a 'find' — unlocking the French verb 'trouver'?",
      target_answer: "treasure trove",
      accepted_answers: ["trove"],
      meaning: "treasure trove ↔ trouver (to find)",
      explanation: "A treasure trove is literally a treasure find (from Old French trover → trouver).",
    },
    {
      id: "fr5172_e4",
      type: "transcribe",
      prompt: "Say in French:",
      idea: "'I have to behave myself well'",
      cues: [
        "I have to → Je dois",
        "well (beneficial) → bien (sits BEFORE me comporter!)",
        "behave myself → me comporter",
      ],
      idea_parts: [
        "I have to → Je dois",
        "well → bien",
        "myself comport → me comporter",
      ],
      target_answer: "Je dois bien me comporter",
      meaning: "I have to behave myself well",
      word_bank: ["Je", "dois", "bien", "me", "comporter", "supporter", "te", "veux"],
      explanation: "French places bien right before the reflexive infinitive: Je dois bien me comporter.",
      diagnosis: {
        slip: "put bien at the end or dropped me",
        cue: "Say 'I have to well comport myself' → Je dois bien me comporter.",
      },
    },
    {
      id: "fr5172_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Tu dois saisir l'opportunité",
      replays: 2,
      target_answer: "Tu dois saisir l'opportunité",
      meaning: "You must seize the opportunity",
      cues: [
        "You must → Tu dois",
        "to seize → saisir (AI = /ɛ/, S = /z/)",
        "the opportunity → l'opportunité (-ity → -ité, elided)",
      ],
      explanation: "Even l'opportunité belongs to the port family — literally a wind blowing toward the port!",
      affirmation: "Spot on! You caught saisir and l'opportunité cleanly.",
    },
  ],
  twist: {
    prompt: "Express 'I want to grow a beard' the literal French way ('wear the beard'):",
    target_answer: "Je veux porter la barbe",
    word_bank: ["Je", "veux", "porter", "la", "barbe", "le", "pantalon", "emporter"],
    explanation: "Porter la barbe (feminine — final E wakes the B!) is everyday French for wearing or growing a beard.",
  },
  summary: {
    outcome: "Unlock the porter dynasty (porter, exporter, importer, emporter, transporter, se comporter, supporter, opportunité) plus trouver, envoyer, garer, chercher, and oublier.",
    use_example: {
      german: "Je ne peux pas garer la voiture, mais je peux le supporter.",
      english: "I can't park the car, but I can put up with it.",
    },
    takeaway: "Dissecting a single root turns vocabulary into a web — just stay alert for false friends like supporter where a new meaning moved into the house.",
    curiosity_teaser: "Head back to the main trail ([4] Ne...Pas: The Sandwich) with a whole dynasty of verbs ready to use.",
  },
};

export default lesson;
