import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 1004,
  slug: "aller-avoir-v-drop-twins",
  title: "Aller & Avoir: The V-Drop Twins",
  subtitle: "French's two time-bending irregular verbs share the exact same pattern — just add or drop a V",
  phase: 2,
  shift_categories: ["doublet"],
  word_ids: [
    "aller",
    "avoir",
    "je_vais",
    "jai",
    "vas",
    "as",
    "va",
    "a",
    "allons",
    "avons",
  ],
  table_word_ids: [
    "aller",
    "avoir",
    "je_vais",
    "jai",
    "vas",
    "as",
    "va",
    "a",
    "allons",
    "avons",
  ],
  hook: {
    title: "Two Time-Twisting Verbs, One Secret Shortcut",
    content:
      "Aller (to go) bends the present into the future (Je vais manger — I'm going to eat), and avoir (to have) bends the present into the past (J'ai mangé — I have eaten). Both verbs look wildly irregular — until you put them side by side! In sound, avoir is literally aller WITHOUT the V: je vais ↔ j'ai, tu vas ↔ tu as, il/elle va ↔ il/elle a, ils/elles vont ↔ ils/elles ont! If you know one, you can always work out the other in a split second.",
    footnotes: [
      {
        marker: "1",
        title: "Why aller has V-forms at all (just like English go/went)",
        content:
          "Aller stole vais/vas/va/vont from another Latin verb (related to voyage / bon voyage!) that fused with it — the exact same way English 'to go' stole 'went' from an older verb! Meanwhile, both aller and avoir are completely regular in the 'we' form: nous allons and nous avons.",
        interest: true,
      },
      {
        marker: "2",
        title: "Spoken contractions & liaisons to listen for",
        content:
          "In everyday speech, tu as often contracts to t'as (T'as cuisiné ?). And because avoir forms start with vowels, plural pronouns liaise clearly: ils_ont, elles_ont, nous_avons, je les_ai (with S sounding like /z/).",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Add V for Future (Aller), Drop V for Past (Avoir)",
    content:
      "Line up the twin pairs and listen to the V switch:\n• I: je vais (I go) ↔ j'ai (I have — je + ai contracts!)\n• you: tu vas (you go) ↔ tu as (you have)\n• he / she: il va / elle va ↔ il a / elle a\n• they: ils vont / elles vont ↔ ils ont / elles ont (liaison /z/!)\n• we (both regular!): nous allons ↔ nous avons (liaison /z/!)\nWatch the subtle ear contrast between Je vais manger ('I'm going to eat') and Je veux manger ('I want to eat'). And with object pronouns, le/la contract directly onto ai: Je l'ai (I have it), Je les_ai (I have them).",
    linguist_note:
      "Both verbs share the exact same -ai/-as/-a/-ont endings because French's future tense itself was originally built by gluing avoir's present endings onto the infinitive — these two auxiliaries have been partners for a thousand years.",
    trap_note:
      "Don't confuse vais (/vɛ/) with veux (/vø/): Je vais manger = I'm going to eat; Je veux manger = I want to eat. And remember ils ont / elles ont always liaise with a /z/ sound.",
  },
  exercises: [
    {
      id: "fr1004_e1",
      type: "matching_pairs",
      prompt: "Pair each aller (future) form with its V-dropped avoir (past) twin:",
      matching_pairs: [
        { id: "p1", english: "je vais (I go)", german: "j'ai" },
        { id: "p2", english: "tu vas (you go)", german: "tu as" },
        { id: "p3", english: "il va (he goes)", german: "il a" },
        { id: "p4", english: "ils vont (they go)", german: "ils ont" },
        { id: "p5", english: "nous allons (we go — regular)", german: "nous avons" },
      ],
      target_answer: "j'ai, tu as, il a, ils ont, nous avons",
      meaning: "I have, you have, he has, they have, we have",
      explanation: "Drop the V from vais/vas/va/vont and you get ai/as/a/ont; both nous forms simply add -ons.",
    },
    {
      id: "fr1004_e2",
      type: "shift_select",
      prompt: "You know 'they are going' is 'ils vont'. Drop the V to get 'they have':",
      options: ["ils ont", "ils avons", "ils a", "ils sont"],
      target_answer: "ils ont",
      meaning: "ils ont = they have",
      explanation: "vont minus V = ont (ils ont / elles ont, with mandatory /z/ liaison).",
    },
    {
      id: "fr1004_e3",
      type: "derive",
      prompt: "Drop the V from 'tu vas' to get 'you have' (two words):",
      english_hint: "tu + ...",
      target_answer: "tu as",
      meaning: "you have",
      explanation: "tu vas minus V = tu as (often heard as t'as in fast spoken French).",
    },
    {
      id: "fr1004_e4",
      type: "transcribe",
      prompt: "Express in French:",
      idea: "'I have them' (referring to the keys)",
      cues: [
        "I → Je",
        "them → les (placed before ai, with /z/ liaison)",
        "have → ai (vais minus V)",
      ],
      idea_parts: [
        "I → Je",
        "them → les",
        "have → ai",
      ],
      target_answer: "Je les ai",
      meaning: "I have them",
      word_bank: ["Je", "les", "ai", "l'ai", "vais", "ont"],
      explanation: "Je les ai (pronounced with /z/ liaison: les_ai). For singular 'I have it', le + ai contracts to Je l'ai.",
      diagnosis: {
        slip: "used l'ai instead of les ai",
        cue: "Singular 'it' contracts (Je l'ai); plural 'them' keeps les and liaises (Je les ai).",
      },
    },
    {
      id: "fr1004_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Je vais manger",
      replays: 2,
      target_answer: "Je vais manger",
      meaning: "I am going to eat",
      cues: [
        "I'm going (not I want!) → Je vais",
        "to eat → manger",
      ],
      explanation: "Je vais manger (I'm going to eat) contrasts with Je veux manger (I want to eat).",
      affirmation: "Sharp ear! You separated vais (/vɛ/) from veux (/vø/) cleanly.",
    },
  ],
  twist: {
    prompt: "Invert 'ils vont' to ask 'Are they going to come?' in formal French:",
    target_answer: "Vont-ils venir",
    word_bank: ["Vont-ils", "venir", "Ont-ils", "aller", "Ils", "vont"],
    explanation: "Vont-ils venir ? (with liaison T on vont-ils) — and drop the V to get Ont-ils... ('Have they...?')!",
  },
  summary: {
    outcome: "Generate every present form of avoir and aller from one shared V-drop pattern (vais/ai, vas/as, va/a, vont/ont, allons/avons).",
    use_example: {
      german: "Je vais manger, mais ils ont déjà mangé.",
      english: "I'm going to eat, but they have already eaten.",
    },
    takeaway: "French's two time-bending auxiliaries share their irregularities: add V for going (future), drop V for having (past).",
    curiosity_teaser: "Up next on Le Pont ([11] Adjectives & the Silent -s): see how a single final E wakes sleeping consonants.",
  },
};

export default lesson;
