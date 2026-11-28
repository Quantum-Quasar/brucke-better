import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 304,
  slug: "word-dissection-fermer-mander-pliquer-parer",
  title: "Word Dissection: Fermer, Mander, Pliquer & Parer",
  subtitle: "Strip prefixes off verbs you already converted to unlock whole hidden French verb families",
  phase: 1,
  shift_categories: ["ation"],
  word_ids: [
    "fermer",
    "porte",
    "clé",
    "recommander",
    "commander",
    "réprimander",
    "compliquer",
    "dupliquer",
    "plier",
    "pantalon",
    "réparer",
    "comparer",
    "séparer",
    "explorer",
    "conserver",
    "contempler",
    "provoquer",
    "invoquer",
    "révoquer",
    "googler",
    "zapper",
  ],
  table_word_ids: [
    "fermer",
    "porte",
    "clé",
    "recommander",
    "commander",
    "compliquer",
    "plier",
    "réparer",
    "comparer",
    "provoquer",
    "explorer",
  ],
  hook: {
    title: "Look Behind the Scenes of Every Word",
    content:
      "Once you convert confirmer from confirmation, don't stop there — dissect it! Confirmer used to be confermer (con- + fermer), related to English 'firm': to make firm is to close. Drop con- and you get fermer (to close)! Add à clé ('to key', like musical clef) and fermer à clé means 'to lock'. That one habit — spotting prefixes like re-, com-, ex-, pro-, in- and swapping them — unlocks dozens of verbs you never had to memorize.",
    footnotes: [
      {
        marker: "1",
        title: "Always ask for THE door, never just door",
        content:
          "When you look up a noun or ask a native speaker, never ask 'how do you say door?' — ask 'how do you say THE door?' (la porte, like portal). That way gender rides inside the phrase automatically.",
        interest: true,
      },
      {
        marker: "2",
        title: "All new verbs enter French as -er verbs",
        content:
          "The -er class is French's living default: to Google is googler (Je peux le googler) and to flip TV channels is zapper (Je peux zapper ?).",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Four Dissection Families: Mander, Pliquer, Parer, Voquer",
    content:
      "Watch what happens when you strip and swap Latin prefixes:\n• Mander (from la main, hand): recommander (note the A and unaccented re-) → drop re- → commander (to order in a restaurant!) → demander (to ask) → réprimander (accented ré-).\n• Pliquer ('to fold'): compliquer (all folded up) → expliquer (unfolded — remember English inexplicable!) → dupliquer (two-folded, du- like duo) → drop the /k/ → plier (to fold: Peux-tu plier le pantalon ?).\n• Parer: réparer (repair) → comparer (compare — no *comparation needed!) → préparer (prepare) → séparer (strip in- and -able from inséparable!).\n• Voquer ('vocal'): provoquer (provoke) → invoquer (invoke) → révoquer (revoke).",
    linguist_note:
      "con- and com- are the exact same prefix (French writes com- before P/B, as in compliquer and comparer). Because both N and M melt into a nasal vowel at the end of a syllable (con-ser-ver, con-tem-pler, com-par-er), con- and com- sound identical.",
    trap_note:
      "Watch the E in recommander: unlike accented ré- in réparer, réserver, and réprimander (/ʁe/), recommander has plain unaccented re- (/ʁə/, like je and le) AND an A in -command-.",
  },
  exercises: [
    {
      id: "fr304_e1",
      type: "matching_pairs",
      prompt: "Match each dissected French verb to its root family and meaning:",
      matching_pairs: [
        { id: "p1", english: "to close (confirmer minus con-)", german: "fermer" },
        { id: "p2", english: "to order (recommander minus re-)", german: "commander" },
        { id: "p3", english: "to fold (pliquer without /k/)", german: "plier" },
        { id: "p4", english: "to compare (com- + parer)", german: "comparer" },
        { id: "p5", english: "to revoke (ré- + voquer)", german: "révoquer" },
        { id: "p6", english: "to lock (close by key)", german: "fermer à clé" },
      ],
      target_answer: "fermer, commander, plier, comparer, révoquer, fermer à clé",
      meaning: "to close, to order, to fold, to compare, to revoke, to lock",
      explanation: "Dissecting one converted verb immediately hands you the rest of its family.",
    },
    {
      id: "fr304_e2",
      type: "shift_select",
      prompt: "You know 'compliquer' (folded up) and 'expliquer' (unfolded). Which verb means 'to fold'?",
      options: ["plier", "pliquer", "dupliquer", "expliquer"],
      target_answer: "plier",
      meaning: "plier = to fold",
      explanation: "To fold drops the /k/ of pliquer to become plier (Peux-tu plier le pantalon ?).",
    },
    {
      id: "fr304_e3",
      type: "derive",
      prompt: "Strip 're-' off recommander to get the French verb for 'to order' (at a restaurant):",
      english_hint: "also means 'to command'",
      target_answer: "commander",
      meaning: "to order / to command",
      explanation: "recommander minus re- = commander (Je veux commander quelque chose).",
    },
    {
      id: "fr304_e4",
      type: "transcribe",
      prompt: "Ask a friend:",
      idea: "'Can you lock the door later?'",
      cues: [
        "Can you (inverted) → Peux-tu",
        "to lock → fermer à clé (or fermer la porte à clé)",
        "the door → la porte; later → plus tard",
      ],
      idea_parts: [
        "can you → Peux-tu",
        "close the door by key → fermer la porte à clé",
        "later → plus tard",
      ],
      target_answer: "Peux-tu fermer la porte à clé plus tard",
      meaning: "Can you lock the door later?",
      word_bank: ["Peux-tu", "fermer", "la", "porte", "à", "clé", "plus", "tard", "le", "commander"],
      explanation: "French locks a door by closing it to/by key: fermer la porte à clé.",
      diagnosis: {
        slip: "used le instead of la for porte, or forgot à clé",
        cue: "Door is feminine (la porte, like portal), and locking is fermer ... à clé.",
      },
    },
    {
      id: "fr304_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Peux-tu plier le pantalon",
      replays: 2,
      target_answer: "Peux-tu plier le pantalon",
      meaning: "Can you fold the trousers?",
      cues: [
        "Can you → Peux-tu",
        "to fold → plier",
        "the trousers (singular in French!) → le pantalon",
      ],
      explanation: "Trousers/pants are singular in French (le pantalon), with both Ns nasalized.",
      affirmation: "Clean! You caught plier and singular le pantalon.",
    },
  ],
  twist: {
    prompt: "Swap the prefix without looking back — express 'You just want to provoke him' in French:",
    target_answer: "Tu veux juste le provoquer",
    word_bank: ["Tu", "veux", "juste", "le", "provoquer", "invoquer", "la", "peux"],
    explanation: "juste sits right after veux, and le ('him') walks directly in front of provoquer.",
  },
  summary: {
    outcome: "Dissect French verbs into prefixes + bases (fermer, mander, pliquer/plier, parer, voquer) and use fermer à clé.",
    use_example: {
      german: "Peux-tu fermer la porte à clé et plier le pantalon ?",
      english: "Can you lock the door and fold the trousers?",
    },
    takeaway: "Analyzing how a word is built beats memorizing it every time — one root gives you a whole family of verbs.",
    curiosity_teaser: "Up next on Le Pont ([4] Ne...Pas: The Sandwich): learn how French wraps negation around any verb.",
  },
};

export default lesson;
