import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 2304,
  slug: "l-word-trigger-lui-leur-pour",
  title: "The L-Word Trigger: Lui, Leur & Pour",
  subtitle: "Why ONLY le/la/les change for 'to/for', why 'de le' won't fuse in 'impossible de le faire', and the 'in order to' test",
  phase: 4,
  shift_categories: ["doublet"],
  word_ids: [
    "lui",
    "leur",
    "nous",
    "cuisiner",
    "envoyer",
    "montrer",
    "pour",
    "payer",
    "gentil",
    "quelque_chose",
    "vendre",
    "acheter",
  ],
  table_word_ids: [
    "lui",
    "leur",
    "nous",
    "cuisiner",
    "envoyer",
    "montrer",
    "pour",
    "gentil",
  ],
  hook: {
    title: "When Your Tongue Moves for L, Pause and Check",
    content:
      "Here is one of the smartest mental triggers in French: me, te, and nous ALREADY include the meaning of 'to' (me = me OR to me; te = you OR to you; nous = us, to us, ourselves, OR to each other — Nous nous parlons!). ONLY the little L-words (le, la, les) change when you mean 'to' or 'for' someone: le/la become lui (to/for him OR her — gender-neutral, and NEVER contracts: Je veux lui envoyer vs Je veux l'envoyer!), and les becomes leur (to/for them: Je peux leur cuisiner quelque chose — you are cooking FOR them, not putting them in the oven!).",
    footnotes: [
      {
        marker: "1",
        title: "The 'in order to' test for pour",
        content:
          "English uses bare 'to' in 'They have to wait here to pay' — but what you really mean is 'IN ORDER TO pay'. Whenever 'in order to' fits in English, French needs pour: Ils doivent attendre ici pour payer; Je dois aller à la ville pour trouver les clés du garage.",
        interest: true,
      },
      {
        marker: "2",
        title: "Why 'de le' does NOT become 'du' in 'C'est impossible de le faire'",
        content:
          "Contractions like de + le → du and liaisons only happen when two words belong tightly together in meaning ('of the village' → du village). In C'est impossible de le faire ('It's impossible OF it-to-do'), de and le live in separate chunks, so they NEVER fuse into du! Similarly, à + l'hôpital stays à l'hôpital because le is already contracted.",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Four Precision Rules for Pronouns & Connectors",
    content:
      "1. The L-word check: direct him/her/it = le/la (Je veux l'envoyer, 'send it'); direct them = les (Nous pouvons les cuisiner, 'cook the ingredients'); TO/FOR him or her = lui (Je vais lui acheter quelque chose de gentil); TO/FOR them = leur (Nous leur vendons la voiture demain).\n2. Person-first double pronouns: with me/te/nous + le/la/les, the person ALWAYS comes first: Je veux te le montrer ('I want to show you it'), Je ne peux pas te l'envoyer.\n3. Pronoun stays with ITS verb: in 'you are going to get lost' ('lose yourself'), te belongs to perdre, not vas → Tu vas te perdre (never *Tu te vas perdre).\n4. 'In order to' = pour: if 'in order to' fits in English, bolt pour onto the infinitive (Ils pêchent pour manger).",
    linguist_note:
      "Notice how French turns English 'ask her' into 'ask TO her' (Nous allons lui demander) and 'buy them something' into 'buy TO/FOR them something' (Tu vas leur acheter quelque chose). Whenever there is a recipient, the L-word trigger fires.",
    trap_note:
      "Never contract lui before a vowel (*l'envoyer means 'send IT', whereas lui envoyer means 'send TO him/her'). And never fuse de + le into du when le means 'it' before a verb (always C'est impossible de le faire).",
  },
  exercises: [
    {
      id: "fr2304_e1",
      type: "matching_pairs",
      prompt: "Match each English meaning to the right French pronoun phrase:",
      matching_pairs: [
        { id: "p1", english: "to send it (direct object)", german: "l'envoyer" },
        { id: "p2", english: "to send to him / to her (indirect)", german: "lui envoyer" },
        { id: "p3", english: "to send them (things — liaison!)", german: "les envoyer" },
        { id: "p4", english: "to send to them (people)", german: "leur envoyer" },
        { id: "p5", english: "we speak to each other", german: "nous nous parlons" },
        { id: "p6", english: "impossible to do it (no du!)", german: "impossible de le faire" },
      ],
      target_answer: "l'envoyer, lui envoyer, les envoyer, leur envoyer, nous nous parlons, impossible de le faire",
      meaning: "direct vs indirect L-words, reciprocal nous, non-contracting de le",
      explanation: "Listening for the L-word trigger keeps direct objects (le/la/les) cleanly separated from recipients (lui/leur).",
    },
    {
      id: "fr2304_e2",
      type: "shift_select",
      prompt: "You want to say 'I can cook them something' (cooking FOR them, not cooking the people!). Which is right?",
      options: [
        "Je peux leur cuisiner quelque chose",
        "Je peux les cuisiner quelque chose",
        "Je peux lui cuisiner quelque chose",
        "Je leur peux cuisiner quelque chose",
      ],
      target_answer: "Je peux leur cuisiner quelque chose",
      meaning: "I can cook them something",
      explanation: "Cooking for people takes indirect leur right in front of cuisiner (les cuisiner would mean cooking the items themselves!).",
    },
    {
      id: "fr2304_e3",
      type: "literal_gloss",
      prompt: "Which literal order matches 'Je veux te le montrer'?",
      german: "Je veux te le montrer",
      natural: "I want to show it to you",
      options: [
        "I want you it to show",
        "I want it you to show",
        "I you it want to show",
      ],
      target_answer: "I want you it to show",
      meaning: "I want to show it to you",
      explanation: "With me/te/nous + le/la/les, the person comes first (te le), right before the verb montrer.",
    },
    {
      id: "fr2304_e4",
      type: "transcribe",
      prompt: "Apply the 'in order to' test:",
      idea: "'They have to wait here to pay'",
      cues: [
        "They have to → Ils doivent",
        "to wait here → attendre ici",
        "'in order to' pay → pour payer",
      ],
      idea_parts: [
        "they must → Ils doivent",
        "wait here → attendre ici",
        "in order to pay → pour payer",
      ],
      target_answer: "Ils doivent attendre ici pour payer",
      meaning: "They have to wait here to pay",
      word_bank: ["Ils", "doivent", "attendre", "ici", "pour", "payer", "de", "à"],
      explanation: "Because 'in order to pay' fits in English, French requires pour payer.",
      diagnosis: {
        slip: "omitted pour before payer",
        cue: "Test with 'in order to': 'wait here IN ORDER TO pay' → pour payer.",
      },
    },
    {
      id: "fr2304_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Je vais lui acheter quelque chose de gentil",
      replays: 2,
      target_answer: "Je vais lui acheter quelque chose de gentil",
      meaning: "I'm going to buy him/her something nice",
      cues: [
        "I'm going to buy for him/her → Je vais lui acheter",
        "something nice ('of nice') → quelque chose de gentil",
      ],
      explanation: "lui stays before acheter without contracting, and 'something nice' uses de + adjective (quelque chose de gentil).",
      affirmation: "Brilliant! You caught lui acheter and quelque chose de gentil.",
    },
  ],
  twist: {
    prompt: "Keep the pronoun with ITS verb — say 'You are going to get lost' ('lose yourself'):",
    target_answer: "Tu vas te perdre",
    word_bank: ["Tu", "vas", "te", "perdre", "tu", "se", "le"],
    explanation: "Piece by piece: You are going (Tu vas) + to lose yourself (te perdre) → Tu vas te perdre.",
  },
  summary: {
    outcome: "Use the L-word trigger for lui/leur, place double pronouns person-first (te le), apply the pour ('in order to') test, and keep de le uncontracted before infinitives.",
    use_example: {
      german: "Nous leur vendons la voiture demain pour payer l'appartement.",
      english: "We're selling them the car tomorrow in order to pay for the apartment.",
    },
    takeaway: "Only L-words (le/la/les) change for 'to/for' (lui/leur), contractions only fuse tightly linked meanings, and 'in order to' always calls for pour.",
    curiosity_teaser: "Up next on Le Pont ([24] Reflexives & la Routine): run reflexive verbs across your whole daily round.",
  },
};

export default lesson;
