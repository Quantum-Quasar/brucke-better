import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 104,
  slug: "pouvoir-devoir-quelque-chose",
  title: "Pouvoir, Devoir & Quelque Chose",
  subtitle: "I can (power), I must (debt), something, later, and everybody — built from one thought at a time",
  phase: 1,
  shift_categories: ["doublet"],
  word_ids: [
    "pouvoir",
    "peux",
    "devoir",
    "dois",
    "euros",
    "chose",
    "quelque",
    "quelque_chose",
    "tard",
    "maintenant",
    "temps",
    "juste",
    "tout_le_monde",
    "monde",
  ],
  table_word_ids: [
    "pouvoir",
    "peux",
    "devoir",
    "dois",
    "quelque_chose",
    "tard",
    "maintenant",
    "temps",
    "juste",
    "tout_le_monde",
  ],
  hook: {
    title: "Power, Debt, and All the World",
    content:
      "You already own je veux (want, from volunteer). Two more power-verbs unlock half of everyday French immediately: je peux (I can — connected to power and possibility, spelled with a silent X just like veux and sounding identical to peu in un peu) and je dois (I must / I have to — connected to English debt, because saying 'I must' in French is literally saying 'I owe to'). In fact, Tu dois trente euros literally means 'You owe thirty euros'!",
    footnotes: [
      {
        marker: "1",
        title: "One vowel links veux, peux, peu, and euros",
        content:
          "Notice the EU spelling across je veux, je peux, un peu, and euros: once you hear what EU does in French, you can import that sound into every new EU word you meet without memorizing.",
        interest: true,
      },
      {
        marker: "2",
        title: "Why tard, maintenant, and à temps drop so many letters",
        content:
          "Tard (late — like English tardy and flame-retardant, which makes fire late) drops its final D. Maintenant (now — like maintain, bringing into the now) swallows two Ns and its final T, and often skips its middle E. À temps (on time — like temporary) swallows the M into the nasal vowel and drops both P and S!",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Chain Modals with Quelque Chose, Plus Tard, and Tout le Monde",
    content:
      "Build long sentences one small thought at a time. 'Thing' is la chose and 'some' is quelque, so 'something' is two words: quelque chose. 'Later' is literally 'more late' — plus tard (with silent S and silent D; à plus tard means 'see you later'). 'Just' is juste (with a final E so you hear ST) and sits right after the verb: Je veux juste... And 'everybody' is tout le monde (literally 'all the world' — tout like total, monde like mundane), which acts just like il/elle: Tout le monde veut le voir.",
    linguist_note:
      "Final consonants are rarely pronounced in French: je peux (silent X), je dois (silent S), il doit / il veut / il peut (silent T), tard (silent D), plus (silent S), à temps (silent PS). When you DO hear a final consonant — as in juste or le monde — a silent final E is almost always standing guard behind it.",
    trap_note:
      "Don't pronounce the S of plus in plus tard, or the D of tard, or the PS of à temps. And never try to hold the whole sentence in your head at once: think one piece at a time (I can → reserve → something → a little later).",
  },
  exercises: [
    {
      id: "fr104_e1",
      type: "matching_pairs",
      prompt: "Match each French building block to its English twin or literal bridge:",
      matching_pairs: [
        { id: "p1", english: "I can (power / possibility)", german: "je peux" },
        { id: "p2", english: "I must / I owe (debt)", german: "je dois" },
        { id: "p3", english: "something (some + thing)", german: "quelque chose" },
        { id: "p4", english: "later (more late — tardy)", german: "plus tard" },
        { id: "p5", english: "everybody (all the world)", german: "tout le monde" },
        { id: "p6", english: "now (maintain)", german: "maintenant" },
      ],
      target_answer: "je peux, je dois, quelque chose, plus tard, tout le monde, maintenant",
      meaning: "I can, I must/owe, something, later, everybody, now",
      explanation: "Each high-frequency block connects straight to an English root you already know: power, debt, tardy, total + mundane, maintain.",
    },
    {
      id: "fr104_e2",
      type: "reverse_cognate",
      prompt: "Which English word explains why 'je dois' means both 'I must' and 'I owe'?",
      target_answer: "debt",
      accepted_answers: ["duty", "debit"],
      meaning: "debt ↔ devoir / je dois",
      explanation: "Devoir comes from Latin dēbēre (to owe) — the D of debt starts je dois and tu dois.",
    },
    {
      id: "fr104_e3",
      type: "transcribe",
      prompt: "Build this one piece at a time:",
      idea: "'I want to reserve something a little later'",
      cues: [
        "I want → je veux",
        "to reserve (from reservation) → réserver",
        "something a little later → quelque chose un peu plus tard",
      ],
      idea_parts: [
        "I want → je veux",
        "to reserve → réserver",
        "something → quelque chose",
        "a little later → un peu plus tard",
      ],
      target_answer: "Je veux réserver quelque chose un peu plus tard",
      meaning: "I want to reserve something a little later",
      word_bank: ["Je", "veux", "réserver", "quelque", "chose", "un", "peu", "plus", "tard", "dois", "maintenant"],
      explanation: "Built calmly chunk by chunk: Je veux + réserver + quelque chose + un peu plus tard.",
      diagnosis: {
        slip: "mixed up the chunks or dropped un peu",
        cue: "Build left to right: Je veux → réserver → quelque chose → un peu plus tard.",
      },
    },
    {
      id: "fr104_e4",
      type: "literal_gloss",
      prompt: "Which literal English gloss shows how French builds 'Tout le monde veut le voir'?",
      german: "Tout le monde veut le voir",
      natural: "Everybody wants to see it",
      options: [
        "All the world wants it to see",
        "All the people want to see it",
        "Everybody wants seeing it",
      ],
      target_answer: "All the world wants it to see",
      meaning: "Everybody wants to see it",
      explanation: "Tout le monde is literally 'all the world' (singular verb veut), and le ('it') sits right in front of voir ('to see').",
    },
    {
      id: "fr104_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Tu dois trente euros",
      replays: 2,
      target_answer: "Tu dois trente euros",
      meaning: "You owe thirty euros",
      cues: [
        "You owe → tu dois",
        "thirty → trente (final E wakes T)",
        "euros (EU like veux, silent S)",
      ],
      explanation: "Devoir means both 'must' and 'owe'; trente keeps its final T audible thanks to the final E, while euros drops its final S.",
      affirmation: "You nailed dois (debt), trente, and euros — three silent-consonant rules working together.",
    },
  ],
  twist: {
    prompt: "No safety net — express 'I can reserve something later' in French:",
    target_answer: "Je peux réserver quelque chose plus tard",
    word_bank: ["Je", "peux", "réserver", "quelque", "chose", "plus", "tard", "veux", "à", "temps"],
    explanation: "Je peux (power) + réserver + quelque chose + plus tard (more late).",
  },
  summary: {
    outcome: "Use pouvoir (je peux) and devoir (je dois), combine them with quelque chose, plus tard, maintenant, à temps, juste, and tout le monde.",
    use_example: {
      german: "Je peux réserver quelque chose un peu plus tard.",
      english: "I can reserve something a little later.",
    },
    takeaway: "Silent final consonants (peux, dois, tard, plus, temps) make French flow — and thinking one chunk at a time turns long sentences effortless.",
    curiosity_teaser: "Up next on Le Pont ([2] The -ION Bridge): unlock thousands of feminine nouns straight from English.",
  },
};

export default lesson;
