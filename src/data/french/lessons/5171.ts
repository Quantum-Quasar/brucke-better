import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 5171,
  slug: "father-to-pere-f-to-p-shift",
  title: "From Father to Père: The F → P Shift",
  subtitle: "Unlock hidden twins across English F and French P: for/pour, few/peu, foot/pied, father/père, fish/poisson, feather/plume",
  phase: 1,
  shift_categories: ["doublet"],
  word_ids: [
    "pour",
    "un_peu",
    "pied",
    "père",
    "poisson",
    "pêcher",
    "plume",
    "parler",
    "perdre",
    "bureau",
  ],
  table_word_ids: [
    "pour",
    "un_peu",
    "pied",
    "père",
    "poisson",
    "pêcher",
    "plume",
    "parler",
    "perdre",
  ],
  hook: {
    title: "When an Unfamiliar French P Hides an Everyday English F",
    content:
      "English and French share ancient roots, but one big consonant shift split them apart: where English has F, French very often has P! Look at these pairs once you flip F ↔ P: for ↔ pour, few ↔ peu (read PEU in English and you literally hear 'pew' — just like 'few'!), father ↔ père (and English paternal!), foot ↔ pied (D and T are close cousins, with silent final D!), fish ↔ poisson (and the star sign Pisces!) and pêcher (to fish!), feather ↔ plume (and Greek -pter in helicopter = 'spiral-wing'!). Whenever a French word starting with P looks totally unfamiliar, try swapping P for F before you ever reach for flashcards.",
    footnotes: [
      {
        marker: "1",
        title: "Parler connects to fable, fairy, and fate",
        content:
          "Swap P for F on parler (to speak) and you meet fable (a spoken story), fairy (a 'speaky' messenger), and fate (literally 'the spoken thing' in Latin) — plus English parliament (the speaking place)!",
        interest: true,
      },
      {
        marker: "2",
        title: "Even perdre ('to lose') fits the shift",
        content:
          "Perdre (to lose — related to English perishable, 'lose-able') even explains French slang for a fart (un pet / péter) — literally 'a little loss', matching English fart via the exact same F ↔ P shift!",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Test P → F Whenever a French Word Looks Strange",
    content:
      "Keep this six-pair compass in your head:\n• for → pour (and pourquoi = 'for what' → why!)\n• few → peu (un peu = a little)\n• foot → le pied (silent D; aller à pied = to go on foot, venir à pied = to come on foot)\n• father → le père (mon père, notre père)\n• fish → le poisson (double S for /s/!) and pêcher (to fish — F→P AND missing S circumflex!)\n• feather → la plume (final E wakes M and marks feminine — where English gets pen!)\nNotice also au + masculine noun: aller au village, aller au bureau ('office' — where English gets bureaucracy!), and Notre père ne parle pas français (or le français — both are acceptable!).",
    linguist_note:
      "This English F ↔ Romance P correspondence is one of the most famous sound laws in Indo-European linguistics (Grimm's Law): Germanic shifted original *p to /f/, while Latin and French kept the /p/.",
    trap_note:
      "Don't pronounce the D of pied (aller à pied = /ale a pje/). And remember: French doesn't need 'on' before foot — it says 'to foot' (à pied): Je ne veux pas aller à la maison à pied.",
  },
  exercises: [
    {
      id: "fr5171_e1",
      type: "matching_pairs",
      prompt: "Flip English F to French P to match each hidden twin:",
      matching_pairs: [
        { id: "p1", english: "for", german: "pour" },
        { id: "p2", english: "a few / a little", german: "un peu" },
        { id: "p3", english: "the foot", german: "le pied" },
        { id: "p4", english: "the father", german: "le père" },
        { id: "p5", english: "the fish", german: "le poisson" },
        { id: "p6", english: "the feather", german: "la plume" },
      ],
      target_answer: "pour, un peu, le pied, le père, le poisson, la plume",
      meaning: "for, a little, foot, father, fish, feather",
      explanation: "Every single pair is the same ancient root split by the Germanic F ↔ French P shift.",
    },
    {
      id: "fr5171_e2",
      type: "reverse_cognate",
      prompt: "Flip the P back to F in 'le pied' (remembering D/T are close cousins) — what everyday English body part is it?",
      target_answer: "foot",
      meaning: "foot ↔ le pied",
      explanation: "foot and pied are the same word across the F ↔ P shift (with silent final D in French).",
    },
    {
      id: "fr5171_e3",
      type: "derive",
      prompt: "Write the French verb 'to fish' (carrying both the F → P shift and the circumflex hat ê):",
      english_hint: "p + ê + cher",
      target_answer: "pêcher",
      meaning: "to fish",
      explanation: "Latin piscāre lost its S (→ ê) and kept its P (vs English fish) → pêcher.",
    },
    {
      id: "fr5171_e4",
      type: "transcribe",
      prompt: "Build this sentence in French:",
      idea: "'Our father doesn't want to go to the village on foot'",
      cues: [
        "Our father → Notre père",
        "doesn't want to go → ne veut pas aller",
        "to the village on foot → au village à pied (or à pied au village)",
      ],
      idea_parts: [
        "our father → Notre père",
        "doesn't want to go → ne veut pas aller",
        "to the village → au village",
        "on foot → à pied",
      ],
      target_answer: "Notre père ne veut pas aller au village à pied",
      meaning: "Our father doesn't want to go to the village on foot",
      word_bank: ["Notre", "père", "ne", "veut", "pas", "aller", "au", "village", "à", "pied", "le", "la"],
      explanation: "à + le village fuses to au village, and 'on foot' is à pied (word order au village à pied / à pied au village is flexible!).",
      diagnosis: {
        slip: "wrote à le village instead of au village",
        cue: "à + le ALWAYS fuses into au: au village, au bureau, au revoir!",
      },
    },
    {
      id: "fr5171_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Ils doivent venir à pied",
      replays: 2,
      target_answer: "Ils doivent venir à pied",
      meaning: "They must come on foot",
      cues: [
        "They must → Ils doivent",
        "to come (from convenient/adventure) → venir",
        "on foot → à pied",
      ],
      explanation: "Combines doivent (silent -ent waking V), venir, and à pied (silent D).",
      affirmation: "Spot on! You caught doivent, venir, and à pied cleanly.",
    },
  ],
  twist: {
    prompt: "Say 'Our father doesn't speak French' without looking back:",
    target_answer: "Notre père ne parle pas français",
    word_bank: ["Notre", "père", "ne", "parle", "pas", "français", "parler", "mon"],
    explanation: "Notre père ne parle pas français (or le français — both are natural in French!).",
  },
  summary: {
    outcome: "Use the English F ↔ French P shift to recognize and remember pour, peu, pied, père, poisson, pêcher, plume, parler, and perdre.",
    use_example: {
      german: "Mon père ne veut pas aller au bureau à pied.",
      english: "My father doesn't want to go to the office on foot.",
    },
    takeaway: "Before memorizing a strange French P-word, test swapping P for F — half the time, the English twin is already sitting in your head.",
    curiosity_teaser: "Up next in this branch ([5172] The Porter Dynasty & False Friends): watch one root (porter) build eight verbs — plus one classic false friend.",
  },
};

export default lesson;
