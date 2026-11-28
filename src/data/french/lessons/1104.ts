import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 1104,
  slug: "cest-vs-il-elle-est-participles-adjectives",
  title: "C'est vs Il/Elle est & Participles as Adjectives",
  subtitle: "When 'it is' means a situation (c'est) vs a named noun (il/elle est) — and using lost, sold, and recommended as adjectives",
  phase: 2,
  shift_categories: ["e"],
  word_ids: [
    "cest",
    "est",
    "urgent",
    "parfait",
    "important",
    "différent",
    "trop",
    "réunion",
    "rendez_vous",
    "perdu",
    "vendu",
    "recommander",
    "massage",
    "garage",
  ],
  table_word_ids: [
    "cest",
    "urgent",
    "parfait",
    "important",
    "trop",
    "réunion",
    "rendez_vous",
    "perdu",
    "vendu",
  ],
  hook: {
    title: "A Situation Takes C'est — A Named Noun Takes Il or Elle",
    content:
      "When English says 'It is urgent' or 'It is perfect', French pauses for one crisp check: are you talking about a general situation or action ('getting this done is urgent')? Use c'est + the masculine/neuter form: C'est urgent, C'est parfait, C'est différent. Or are you pointing back to a specific named noun? Then French says 'he is' or 'she is' matching that noun's gender! For le rendez-vous (the meeting, masculine): Il est urgent. For la réunion (the meeting, feminine): Elle est urgente, Elle est importante. For la voiture: Elle est parfaite!",
    footnotes: [
      {
        marker: "1",
        title: "Trop grande vs trop grand: hear the gender E in action",
        content:
          "Compare La maison est trop grande (feminine E wakes the D of grand) with Le garage est trop grand (no E, so D stays silent!). The exact same switch happens on parfait/parfaite, différent/différente, and important/importante.",
        interest: true,
      },
      {
        marker: "2",
        title: "Past participles double as everyday adjectives",
        content:
          "Just as English uses 'lost', 'sold', and 'recommended' both in 'I have lost' AND 'I am lost', French uses perdu, vendu, and recommandé as adjectives too: Je suis totalement perdu (I'm totally lost), Elle est vendue (referring to la maison — feminine E added in writing!), C'est recommandé (situation) vs Il est recommandé (referring to le massage).",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "C'est (Situation) vs Il/Elle est (Named Noun)",
    content:
      "Run this two-second test before saying 'it is + adjective':\n• Situation, idea, or action (no specific noun named): C'est + masculine/neuter adjective → C'est urgent, C'est parfait, C'est recommandé, Ce n'est pas idéal (ne + est contracts to n'est; optional liaison C'est_urgent, Ce n'est pas_idéal!).\n• Specific masculine noun (le garage, le rendez-vous, le massage): Il est + masculine adjective → Il est parfait, Il est urgent, Il est recommandé.\n• Specific feminine noun (la voiture, la réunion, la maison): Elle est + feminine adjective (-e wakes final T/D!) → Elle est parfaite, Elle est urgente, Elle est importante, Elle est vendue.\n• Plural nouns (ils/elles sont): add silent -s (Ils sont arrogants, Elles sont différentes — final -ts stays silent!).",
    linguist_note:
      "In French, the masculine form also serves as the neuter default whenever you are not referring to a specific gendered noun — which is why c'est ALWAYS takes the masculine adjective (C'est parfait, never *C'est parfaite).",
    trap_note:
      "Don't reach for c'est when referring back to a specific noun you just named (la réunion → Elle est importante, la maison → Elle est vendue). And never put a feminine E after c'est (always C'est parfait, C'est recommandé).",
  },
  exercises: [
    {
      id: "fr1104_e1",
      type: "matching_pairs",
      prompt: "Match each French sentence to what 'it' refers to:",
      matching_pairs: [
        { id: "p1", english: "It's urgent (a general situation)", german: "C'est urgent" },
        { id: "p2", english: "It's urgent (le rendez-vous)", german: "Il est urgent" },
        { id: "p3", english: "It's important (la réunion)", german: "Elle est importante" },
        { id: "p4", english: "It's sold (la maison)", german: "Elle est vendue" },
        { id: "p5", english: "It's recommended (le massage)", german: "Il est recommandé" },
        { id: "p6", english: "It's recommended (doing something)", german: "C'est recommandé" },
      ],
      target_answer: "C'est urgent, Il est urgent, Elle est importante, Elle est vendue, Il est recommandé, C'est recommandé",
      meaning: "c'est for situations, il/elle est for named nouns",
      explanation: "C'est stays neuter/masculine for situations; il est and elle est carry the gender of the specific noun.",
    },
    {
      id: "fr1104_e2",
      type: "shift_select",
      prompt: "You are talking about 'la maison' (feminine). How do you say 'It is sold'?",
      options: ["Elle est vendue", "C'est vendu", "Il est vendu", "Elle est vendus"],
      target_answer: "Elle est vendue",
      meaning: "It (the house) is sold",
      explanation: "Referring to feminine la maison takes Elle est + feminine vendue (the E is silent in speech, written for agreement).",
    },
    {
      id: "fr1104_e3",
      type: "derive",
      prompt: "Make 'parfait' (perfect) feminine to describe 'la voiture' (waking the silent T):",
      english_hint: "add feminine -e",
      target_answer: "parfaite",
      meaning: "perfect (feminine)",
      explanation: "parfait (silent T) → parfaite (audible T): Elle est parfaite.",
    },
    {
      id: "fr1104_e4",
      type: "transcribe",
      prompt: "Say in French:",
      idea: "'I am totally lost'",
      cues: [
        "I am → Je suis",
        "totally (total + -ement) → totalement",
        "lost (participle of perdre used as adjective) → perdu",
      ],
      idea_parts: [
        "I am → Je suis",
        "totally → totalement",
        "lost → perdu",
      ],
      target_answer: "Je suis totalement perdu",
      meaning: "I am totally lost",
      word_bank: ["Je", "suis", "totalement", "perdu", "perdre", "C'est", "vendu"],
      explanation: "Perdu (from perdre) works both in the past tense and directly as an adjective after être.",
      diagnosis: {
        slip: "used infinitive perdre instead of participle perdu",
        cue: "The participle/adjective 'lost' from perdre is perdu.",
      },
    },
    {
      id: "fr1104_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Le garage est trop grand",
      replays: 2,
      target_answer: "Le garage est trop grand",
      meaning: "The garage is too big",
      cues: [
        "The garage (-age is masculine!) → Le garage",
        "is too big → est trop grand (silent P, silent D)",
      ],
      explanation: "Contrast Le garage est trop grand (silent D) with La maison est trop grande (audible D).",
      affirmation: "Spot on! Masculine le garage pairs with silent-D grand.",
    },
  ],
  twist: {
    prompt: "Negate a situation without looking back — say 'It is not ideal':",
    target_answer: "Ce n'est pas idéal",
    word_bank: ["Ce", "n'est", "pas", "idéal", "C'est", "ne", "est", "légal"],
    explanation: "Ce (soft /sə/) + ne/est contracted to n'est + pas + idéal (pronounced final L; optional liaison pas_idéal).",
  },
  summary: {
    outcome: "Choose between c'est (situations) and il/elle est (named nouns), contrast grand/grande with trop, and use past participles (perdu, vendu, recommandé) as adjectives.",
    use_example: {
      german: "C'est urgent — la réunion est importante, elle est parfaite.",
      english: "It's urgent — the meeting is important, it's perfect.",
    },
    takeaway: "C'est is French's neuter button for situations; il est and elle est carry a specific noun's gender — and past participles double effortlessly as adjectives.",
    curiosity_teaser: "Up next on Le Pont ([12] The Near Future): bend the present into the future with aller.",
  },
};

export default lesson;
