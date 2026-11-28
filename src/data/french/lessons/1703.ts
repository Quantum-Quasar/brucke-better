import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 1703,
  slug: "fondue-and-the-u-past",
  title: "Fondue & the -u Past: Perdre, Vendre, Fondre",
  subtitle: "Unlock -re past participles through fondue, slot pronouns before avoir, and say 'not yet' with pas encore",
  phase: 3,
  shift_categories: ["e"],
  word_ids: [
    "fondre",
    "fondu",
    "perdre",
    "perdu",
    "vendre",
    "vendu",
    "encore",
    "déjà",
    "quand",
    "cuisiner",
    "réparer",
  ],
  table_word_ids: [
    "fondre",
    "fondu",
    "perdre",
    "perdu",
    "vendre",
    "vendu",
    "encore",
    "déjà",
    "quand",
  ],
  hook: {
    title: "Fondue Already Taught You the -re Past Participle",
    content:
      "You already know -er verbs form their past participle by swapping -er for accented -é (manger → mangé, cuisiner → cuisiné, organiser → organisé — sounding identical to the infinitive!). What about -re verbs like fondre (to melt), perdre (to lose), and vendre (to sell)? You already know this ending from melted cheese: fondue! Fondu is literally the past participle of fondre (to melt). Strip -re and add -u (/y/): fondre → fondu, perdre → perdu, vendre → vendu.",
    footnotes: [
      {
        marker: "1",
        title: "Not yet = literally 'not again' (pas encore)",
        content:
          "Encore means 'again' (just like calling for an encore at a concert). Combine it with ne...pas and pas encore (often with liaison pas_encore) means 'not yet': Je n'ai pas encore mangé ('I haven't eaten yet'). Already is déjà (from déjà vu = 'already seen'): Nous avons déjà mangé.",
        interest: true,
      },
      {
        marker: "2",
        title: "Why 'When did they lose it?' becomes 'When it have they lost?'",
        content:
          "In spoken French, the 'have past' (passé composé) is the everyday past — even where English prefers 'did'. And object pronouns (le, la, les) MUST sit before avoir ('I it have already organized'): Je l'ai déjà organisé, Quand l'ont-ils perdu ?, Quand l'as-tu réparé ?.",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Build Passé Composé with -u Participles, Pronouns, Déjà & Pas Encore",
    content:
      "Snap these four pieces together cleanly:\n1. -re → -u: fondre → fondu (Tu l'as fondu ? / Nous les avons fondus), perdre → perdu (Tu as encore perdu les clés ?), vendre → vendu (Je l'ai vendu).\n2. Object pronouns walk BEFORE avoir (never between avoir and the participle!): Je l'ai déjà organisé ('I it have already organized'), Je ne les ai pas encore mangé(s), Tu ne l'as pas encore cuisiné ?.\n3. Déjà and encore slot right between avoir and the participle: Nous avons déjà mangé, Tu as encore perdu les clés ?.\n4. With a question word like quand (/kɑ̃/, silent D) and inversion, the pronoun still clings to avoir: Quand l'ont-ils perdu ? / Quand l'as-tu réparé ?.",
    linguist_note:
      "Notice in Nous les avons fondus, fondus adds a silent written -s to match les placed before avoir — you don't hear it in speech, just like the silent -e in Elle est vendue.",
    trap_note:
      "Never put le/la/les after avoir (*J'ai déjà l'organisé or *Quand ont-ils le perdu ?). Think 'I it have already organized' → Je l'ai déjà organisé, and 'When it have they lost?' → Quand l'ont-ils perdu ?.",
  },
  exercises: [
    {
      id: "fr1703_e1",
      type: "matching_pairs",
      prompt: "Match each -re verb or time phrase to its French past form:",
      matching_pairs: [
        { id: "p1", english: "melted (from fondre — fondue!)", german: "fondu" },
        { id: "p2", english: "lost (from perdre)", german: "perdu" },
        { id: "p3", english: "sold (from vendre)", german: "vendu" },
        { id: "p4", english: "not yet (lit. not again)", german: "pas encore" },
        { id: "p5", english: "already (from déjà vu)", german: "déjà" },
        { id: "p6", english: "when (QU = /k/, silent D)", german: "quand" },
      ],
      target_answer: "fondu, perdu, vendu, pas encore, déjà, quand",
      meaning: "melted, lost, sold, not yet, already, when",
      explanation: "Fondue gives you the -u participle for -re verbs; encore and déjà slot straight into the passé composé.",
    },
    {
      id: "fr1703_e2",
      type: "literal_gloss",
      prompt: "Which literal English order mirrors 'Je l'ai déjà organisé'?",
      german: "Je l'ai déjà organisé",
      natural: "I have already organized it",
      options: [
        "I it have already organized",
        "I have already it organized",
        "I have organized already it",
      ],
      target_answer: "I it have already organized",
      meaning: "I have already organized it",
      explanation: "The object pronoun le contracts right onto ai (l'ai), and déjà sits between ai and organisé.",
    },
    {
      id: "fr1703_e3",
      type: "derive",
      prompt: "Form the past participle of 'perdre' (to lose) using the fondre → fondu pattern:",
      english_hint: "strip -re, add -u",
      target_answer: "perdu",
      meaning: "lost",
      explanation: "perdre minus -re + -u = perdu (Tu as encore perdu les clés ?).",
    },
    {
      id: "fr1703_e4",
      type: "transcribe",
      prompt: "Say in French:",
      idea: "'I haven't eaten yet'",
      cues: [
        "I haven't → Je n'ai pas (ne + ai contracts!)",
        "yet ('again') → encore (pas encore = not yet)",
        "eaten → mangé",
      ],
      idea_parts: [
        "I haven't → Je n'ai pas",
        "yet → encore",
        "eaten → mangé",
      ],
      target_answer: "Je n'ai pas encore mangé",
      meaning: "I haven't eaten yet",
      word_bank: ["Je", "n'ai", "pas", "encore", "mangé", "déjà", "manger", "ne"],
      explanation: "Je n'ai pas encore mangé (with optional liaison pas_encore).",
      diagnosis: {
        slip: "put encore after mangé or forgot n'ai contraction",
        cue: "pas encore sits together right before the participle: Je n'ai pas encore mangé.",
      },
    },
    {
      id: "fr1703_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Quand l'as-tu réparé",
      replays: 2,
      target_answer: "Quand l'as-tu réparé",
      meaning: "When did you repair it?",
      cues: [
        "When → Quand",
        "it have you (pronoun before as!) → l'as-tu",
        "repaired → réparé",
      ],
      explanation: "In inverted past questions, le still clings to avoir: Quand l'as-tu réparé ?.",
      affirmation: "Flawless! You kept l' glued to as-tu before the participle.",
    },
  ],
  twist: {
    prompt: "Full inversion + pronoun + -u participle — ask 'When did they lose it?':",
    target_answer: "Quand l'ont-ils perdu",
    word_bank: ["Quand", "l'ont-ils", "perdu", "ont-ils", "le", "perdre", "vendu"],
    explanation: "Literally 'When it have they lost?' — Quand l'ont-ils perdu ? (with T liaison on ont-ils).",
  },
  summary: {
    outcome: "Form -re past participles in -u (fondu, perdu, vendu), place pronouns before avoir, and use déjà and pas encore cleanly.",
    use_example: {
      german: "Je l'ai déjà vendu, mais je n'ai pas encore mangé.",
      english: "I've already sold it, but I haven't eaten yet.",
    },
    takeaway: "Remember fondue for -re past participles (-u), put pronouns in front of avoir, and say pas encore ('not again') for 'not yet'.",
    curiosity_teaser: "Up next on Le Pont ([18] Motion Takes être): see which verbs switch from avoir to être in the past.",
  },
};

export default lesson;
