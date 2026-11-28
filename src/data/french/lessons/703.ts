import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 703,
  slug: "que-quoi-quest-ce-que-puis-je",
  title: "Que, Quoi, Qu'est-ce que & Puis-je",
  subtitle: "The many lives of que, why end-position 'what' becomes quoi, non-question ce que, and formal puis-je",
  phase: 1,
  shift_categories: ["doublet"],
  word_ids: [
    "puis_je",
    "quoi",
    "qu_est_ce_que",
    "ce_que",
    "de_quoi",
    "que",
    "pourquoi",
    "parce_que",
    "où",
    "penser",
  ],
  table_word_ids: [
    "puis_je",
    "quoi",
    "qu_est_ce_que",
    "ce_que",
    "de_quoi",
    "pourquoi",
    "parce_que",
    "penser",
  ],
  hook: {
    title: "One Tiny Word Doing Six Jobs",
    content:
      "Que is the Swiss Army knife of French. It means 'that' (Je sais que tu veux manger), 'what?' at the start of an inverted question (Que sais-tu ?), 'than' (plus grande que ta maison), and 'only / nothing but' inside ne...que (Il ne parle que français). Put 'what' at the END of a casual question and French switches to quoi (Tu sais quoi ? — 'You know what?') so your listener doesn't think you meant 'you know that...'. And when 'what' isn't a question at all ('I know what you think' = 'the thing that'), French uses ce que: Je sais ce que tu penses.",
    footnotes: [
      {
        marker: "1",
        title: "Why French NEVER says *peux-je",
        content:
          "When you invert 'I can' (je peux) to ask 'can I?', an older formal form puis pops out: Puis-je les attendre ? (*Peux-je doesn't exist!). Because inversion itself is formal, around friends just raise your voice: Je peux zapper ? — never formal Puis-je with slang zapper!",
        interest: true,
      },
      {
        marker: "2",
        title: "Parce que is literally 'via what'",
        content:
          "Dissect parce que: par ('by / via') + ce que ('what / the thing that') = 'via the thing that' → because! Meanwhile pourquoi is one word ('for what' → why), and de quoi is two words ('of what' → about what: De quoi tu parles ?).",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Three Ways to Ask 'What?' — Plus Où and D'où",
    content:
      "Pick the register you want:\n1. Formal inversion with que (mandatory after que!): Que manges-tu ? / Qu'achètent-ils ? (que + vowel contracts!).\n2. Everyday standard with qu'est-ce que (literally 'what is it that' — zero inversion needed!): Qu'est-ce que tu veux faire ? / Qu'est-ce qu'ils mangent ?.\n3. Casual spoken with quoi at the end (no inversion!): Tu manges quoi ? / Tu sais quoi ? (also the exclamation Quoi ? and un je ne sais quoi).\nSame casual trick works for où (where) and d'où (from where — de + où contracted!): formal Où est-elle ? (liaison T!) and D'où es-tu ? become casual Elle est où ? and T'es d'où ? (tu + es contracted in speech!).",
    linguist_note:
      "Why don't pourquoi and de quoi force inversion (Pourquoi tu ne veux pas manger ? / De quoi tu parles ?)? Because French treats the question as already contained inside the two-part phrase ('for what', 'of what').",
    trap_note:
      "Never say *Que tu manges ? — que at the start forces inversion (Que manges-tu ?) unless you use qu'est-ce que or move quoi to the end (Tu manges quoi ?). And watch the vowel between Je sais que tu penses (I know THAT you think) vs Je sais ce que tu penses (I know WHAT you think)!",
  },
  exercises: [
    {
      id: "fr703_e1",
      type: "matching_pairs",
      prompt: "Match each French question or connector to its exact role:",
      matching_pairs: [
        { id: "p1", english: "Can I? (formal inversion of je peux)", german: "puis-je" },
        { id: "p2", english: "what is it that (no inversion needed)", german: "qu'est-ce que" },
        { id: "p3", english: "what (casual end-position or exclamation)", german: "quoi" },
        { id: "p4", english: "what (non-question: 'the thing that')", german: "ce que" },
        { id: "p5", english: "about what (two words, lit. of what)", german: "de quoi" },
        { id: "p6", english: "because (par + ce que = via what)", german: "parce que" },
      ],
      target_answer: "puis-je, qu'est-ce que, quoi, ce que, de quoi, parce que",
      meaning: "can I, what is it that, what (end), what (non-question), about what, because",
      explanation: "Almost every French question word and connector is built out of que, quoi, and ce.",
    },
    {
      id: "fr703_e2",
      type: "shift_select",
      prompt: "How do you say 'I know WHAT you think' (not 'I know THAT you think')?",
      options: [
        "Je sais ce que tu penses",
        "Je sais que tu penses",
        "Je sais quoi tu penses",
        "Je sais qu'est-ce que tu penses",
      ],
      target_answer: "Je sais ce que tu penses",
      meaning: "I know what you think",
      explanation: "Non-question 'what' ('the thing that') is always ce que. Plain que would mean 'I know that you think'.",
    },
    {
      id: "fr703_e3",
      type: "literal_gloss",
      prompt: "What does 'Qu'est-ce que tu veux ?' literally say word-for-word?",
      german: "Qu'est-ce que tu veux ?",
      natural: "What do you want?",
      options: [
        "What is it that you want?",
        "That is what you want?",
        "Why is it that you want?",
      ],
      target_answer: "What is it that you want?",
      meaning: "What do you want?",
      explanation: "que (what) + est (is) + ce (it) + que (that) = 'what is it that' — so the rest stays in plain statement order.",
    },
    {
      id: "fr703_e4",
      type: "transcribe",
      prompt: "Ask informally using quoi at the end:",
      idea: "'You know what?'",
      cues: [
        "You know → Tu sais",
        "End-position 'what' → quoi (never que!)",
      ],
      idea_parts: [
        "you know → Tu sais",
        "what (at end) → quoi",
      ],
      target_answer: "Tu sais quoi",
      meaning: "You know what?",
      word_bank: ["Tu", "sais", "quoi", "que", "ce", "où"],
      explanation: "End-position 'what' uses quoi so it cannot be misheard as 'Tu sais que...' ('You know that...').",
      diagnosis: {
        slip: "used que at the end",
        cue: "After the verb, 'what' switches from que to quoi: Tu sais quoi ?.",
      },
    },
    {
      id: "fr703_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Il ne parle que français",
      replays: 2,
      target_answer: "Il ne parle que français",
      meaning: "He only speaks French (nothing but French)",
      cues: [
        "He speaks → Il parle",
        "Wrap with ne ... que ('nothing but / only')",
        "French → français",
      ],
      explanation: "Swapping pas for que inside ne ... que creates 'only / nothing but'.",
      affirmation: "You caught ne ... que — another job for French's busiest little word.",
    },
  ],
  twist: {
    prompt: "Formal inversion with the surviving old form — ask 'Can I wait for you?':",
    target_answer: "Puis-je t'attendre",
    word_bank: ["Puis-je", "t'attendre", "Peux-je", "te", "attendre", "le"],
    explanation: "Je peux inverts to Puis-je (never *Peux-je), and te + attendre contracts to t'attendre (no 'for' needed with attendre!).",
  },
  summary: {
    outcome: "Distinguish que, quoi, qu'est-ce que, ce que, de quoi, ne...que, and formal puis-je across spoken and formal French.",
    use_example: {
      german: "Qu'est-ce que tu veux faire ? Je sais ce que tu penses.",
      english: "What do you want to do? I know what you think.",
    },
    takeaway: "French question structure is modular: invert with que (or puis-je), avoid inversion with qu'est-ce que, or drop quoi / où at the end in casual speech.",
    curiosity_teaser: "Up next on Le Pont ([8] The -eur Bridge): convert doctor → docteur and meet the feminine rebels.",
  },
};

export default lesson;
