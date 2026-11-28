import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 5161,
  slug: "vanished-s-foret-fete-bete",
  title: "The Vanished S: Forêt, Fête & Bête",
  subtitle: "When English has S + P/T/C, French dropped the S and left a little circumflex hat (^) behind",
  phase: 2,
  shift_categories: ["doublet"],
  word_ids: [
    "fête",
    "hôpital",
    "forêt",
    "bête",
    "intérêt",
    "côte",
    "coût",
    "pâtes",
    "crêpe",
    "île",
    "tempête",
    "bientôt",
  ],
  table_word_ids: [
    "fête",
    "hôpital",
    "forêt",
    "bête",
    "intérêt",
    "côte",
    "coût",
    "pâtes",
    "crêpe",
    "île",
    "tempête",
    "bientôt",
  ],
  hook: {
    title: "The Little Hat (^) Is the Ghost of a Missing S",
    content:
      "Look at English hospital → French hôpital, feast → fête, forest → forêt, beast → bête, interest → intérêt, coast → côte, cost → coût, paste → pâte, crisp → crêpe, isle → île, tempest → tempête! Every time Old French had an S before a hard consonant (/p/, /t/, /k/), the S vanished from speech — and French put a little circumflex hat (^) on the vowel right before it to remember where the S used to stand. Spot a hat before T or P, mentally slip an S back in, and the English word jumps right off the page!",
    footnotes: [
      {
        marker: "1",
        title: "Bientôt is literally 'well toasted'!",
        content:
          "Spot the ô before T in bientôt (soon): put the S back in and you get bien + tost — 'well toasted'! In Vulgar Latin, 'toasted' came to mean 'quickly', then the S vanished into ô, giving French bientôt ('soon').",
        interest: true,
      },
      {
        marker: "2",
        title: "La pâte (dough) vs les pâtes (pasta)",
        content:
          "Paste minus S gives la pâte (dough or paste). To mean pasta in French, simply make it plural: Il mange les pâtes! And île (from isle) sounds completely identical to il (he).",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Insert the Ghost S to Decode Dozens of French Words on Sight",
    content:
      "Read every circumflex vowel + T/P/L like an X-ray:\n• feast / festival → la fête (school fete)\n• hospital → l'hôpital (silent H + vanished S → ô)\n• forest → la forêt (silent final T)\n• beast → la bête (final E wakes T; also means 'silly')\n• interest → l'intérêt (nasal IN + silent T; masculine)\n• coast → la côte; cost → le coût (silent T)\n• paste → la pâte; pasta → les pâtes (plural!)\n• crisp → la crêpe (S dropped before P)\n• isle → l'île (sounds like il)\n• tempest → la tempête (storm)\n• bien + tost ('well toasted') → bientôt (soon).",
    linguist_note:
      "Because Norman French crossed into English in 1066 BEFORE French dropped those S's, English froze the older medieval spelling (forest, feast, hospital, tempest) while modern French evolved past it and marked the spot with ^.",
    trap_note:
      "Watch silent vs audible final T: la forêt, l'intérêt, le coût, and bientôt end in T with no E, so the T is silent; la fête, la bête, la côte, la pâte, and la tempête end in -te, so you hear the T clearly.",
  },
  exercises: [
    {
      id: "fr5161_e1",
      type: "matching_pairs",
      prompt: "Slip the vanished S back in to match each French circumflex word to its English twin:",
      matching_pairs: [
        { id: "p1", english: "forest", german: "la forêt" },
        { id: "p2", english: "beast", german: "la bête" },
        { id: "p3", english: "coast", german: "la côte" },
        { id: "p4", english: "storm (tempest)", german: "la tempête" },
        { id: "p5", english: "crepe (crisp)", german: "la crêpe" },
        { id: "p6", english: "pasta (paste, plural)", german: "les pâtes" },
      ],
      target_answer: "la forêt, la bête, la côte, la tempête, la crêpe, les pâtes",
      meaning: "forest, beast, coast, storm, crepe, pasta",
      explanation: "Each circumflex hat marks the exact spot where English kept an S before T or P.",
    },
    {
      id: "fr5161_e2",
      type: "reverse_cognate",
      prompt: "Slip an S after the circumflex in 'tempête' — which English word for a storm appears?",
      target_answer: "tempest",
      meaning: "tempest ↔ tempête",
      explanation: "tempest minus S before T = tempête (la tempête).",
    },
    {
      id: "fr5161_e3",
      type: "derive",
      prompt: "Apply the Missing-S Hat rule to English 'forest' to write the French word (without article):",
      english_hint: "drop the S, put a hat on the E",
      target_answer: "forêt",
      meaning: "forest",
      explanation: "forest → forêt (la forêt, with a silent final T).",
    },
    {
      id: "fr5161_e4",
      type: "transcribe",
      prompt: "Express in French:",
      idea: "'He is eating the pasta'",
      cues: [
        "He is eating → Il mange",
        "the pasta (must be plural!) → les pâtes",
      ],
      idea_parts: [
        "he eats → Il mange",
        "the pasta (plural) → les pâtes",
      ],
      target_answer: "Il mange les pâtes",
      meaning: "He is eating the pasta",
      word_bank: ["Il", "mange", "les", "pâtes", "la", "pâte", "manger"],
      explanation: "Singular la pâte is dough or paste; plural les pâtes means pasta.",
      diagnosis: {
        slip: "used singular la pâte",
        cue: "For pasta, put pâte in the plural: les pâtes.",
      },
    },
    {
      id: "fr5161_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Je dois partir bientôt",
      replays: 2,
      target_answer: "Je dois partir bientôt",
      meaning: "I have to leave soon",
      cues: [
        "I have to → Je dois",
        "to leave (to part) → partir",
        "soon ('well toasted') → bientôt",
      ],
      explanation: "bientôt carries the same circumflex ô + silent T pattern.",
      affirmation: "Clean! You caught partir and bientôt.",
    },
  ],
  twist: {
    prompt: "Put the Missing-S Hat to work — say 'I am near the forest' ('near of the forest'):",
    target_answer: "Je suis près de la forêt",
    word_bank: ["Je", "suis", "près", "de", "la", "forêt", "le", "à"],
    explanation: "près de ('near of') + la forêt (forest minus S → ê).",
  },
  summary: {
    outcome: "Decode French circumflex words on sight by reinserting the vanished S before P/T/L (forêt, fête, bête, côte, coût, pâtes, crêpe, île, tempête, bientôt).",
    use_example: {
      german: "Je suis près de la forêt, mais la tempête arrive bientôt.",
      english: "I'm near the forest, but the storm is arriving soon.",
    },
    takeaway: "Whenever you see a circumflex hat (^) in French, suspect a ghost S — English kept it in 1066, and French remembers it with a hat.",
    curiosity_teaser: "Up next in this branch ([5162] Arrêter, Goûter, École & Étudier): see the same Missing-S rule unlock verbs and initial é- words.",
  },
};

export default lesson;
