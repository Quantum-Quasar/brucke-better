import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 5181,
  slug: "one-sound-four-spellings-er-vs-re",
  title: "One Sound, Four Spellings: -er vs -re",
  subtitle: "The sound miracle of French present tense: how -er and -re differ in singular, reunite in plural, and why verb -ent is silent",
  phase: 2,
  shift_categories: ["ation"],
  word_ids: [
    "peuvent",
    "pouvons",
    "doivent",
    "perdre",
    "vendre",
    "attendre",
    "comprendre",
    "oublier",
    "appartement",
    "si",
    "regretter",
    "mais",
  ],
  table_word_ids: [
    "peuvent",
    "pouvons",
    "doivent",
    "perdre",
    "vendre",
    "attendre",
    "comprendre",
    "oublier",
    "appartement",
    "si",
  ],
  hook: {
    title: "Forget Conjugation Charts — Listen to the Singular vs Plural Split",
    content:
      "Textbooks make French present tense look like 18 endings to memorize. To the ear, it is astonishingly simple! For regular -er verbs (manger, fermer, parler, penser, demander), je, tu, il, elle, AND ils/elles ALL sound like the infinitive WITHOUT the /e/ ending: je mange, tu manges, il mange, ils mangent all sound identical! The endings (-e, -es, -e, -ent) are completely silent — they only exist on paper to make you pronounce the stem consonant. Now compare -re verbs (attendre, perdre, vendre, comprendre): in the SINGULAR they drop -re AND the consonant before it (j'attends sounds identical to à temps!; je perds, il vend, je comprends — silent D!), while in the PLURAL they reunite with -er verbs!",
    footnotes: [
      {
        marker: "1",
        title: "Why verb -ENT is silent — while appartement and différent pronounce it!",
        content:
          "On nouns and adjectives, -ENT sounds like nasal /ɑ̃/ (différent, un appartement, comment). Why did French silence -ENT on verbs (ils mangent, ils vendent, ils peuvent)? Because /ɑ̃/ would sound dangerously close to the 'we' ending -ONS (/ɔ̃/) — nous vendons vs ils vendent! Silencing verb -ENT keeps 'we' and 'they' crystal clear.",
        interest: true,
      },
      {
        marker: "2",
        title: "Liaison reveals plural when the verb starts with a vowel",
        content:
          "Il mange and ils mangent sound identical — context tells them apart. But when a verb starts with a vowel, the silent S of ils/elles wakes up as /z/: il oublie ('he forgets') vs ils_oublient ('they forget')! And with nous, -ons is the FIRST verb ending that actually has its own sound: nous demandons, nous vendons, nous_oublions.",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "The Whole Present Sound System on One Napkin",
    content:
      "1. -ER verbs (singular AND ils/elles): just drop the /e/ of -er → je mange, tu manges, il/elle mange, ils/elles mangent (written -e / -es / -e / -ent, all silent!).\n2. -RE verbs (singular ONLY): drop -re AND the final stem consonant in sound → j'attends / tu attends / il attend (silent D/DS, sounds like à temps!), je perds / il perd, je vends / il vend, je comprends / il comprend.\n3. PLURAL REUNION (nous & ils/elles): -er and -re behave IDENTICALLY! Both add audible -ons for nous (nous demandons, nous vendons, nous trouvons, nous perdons) and silent -ent for ils/elles — which WAKES the stem D on -re verbs: il m'attend (silent D) vs ils m'attendent (audible D!), il vend vs ils vendent!\n4. Bonus idioms: Je me demande si... ('I ask myself if...' → 'I wonder if...'), Nous nous demandons si..., and ne...jamais rien ('never anything': Je ne perds jamais rien, Nous n'oublions jamais rien).",
    linguist_note:
      "The irregular modals follow the exact same plural logic: ils/elles peuvent (V + silent -ent), ils/elles veulent (L like volunteer + silent -ent), ils/elles doivent (V + silent -ent), and nous pouvons (pouv- + audible -ons).",
    trap_note:
      "Never pronounce verb-final -ent as /ɑ̃/ (*ils vend-an is wrong — it's /il vɑ̃d/, waking the D only!). And never pronounce the D in singular il attend, il perd, il vend, or il comprend.",
  },
  exercises: [
    {
      id: "fr5181_e1",
      type: "matching_pairs",
      prompt: "Match each French form to what happens to its sound:",
      matching_pairs: [
        { id: "p1", english: "he waits (silent D — sounds like à temps)", german: "il attend" },
        { id: "p2", english: "they wait (silent -ent WAKES the D!)", german: "ils attendent" },
        { id: "p3", english: "they forget (/z/ liaison reveals plural!)", german: "ils oublient" },
        { id: "p4", english: "we sell (audible -ons ending)", german: "nous vendons" },
        { id: "p5", english: "I wonder if (I ask myself if)", german: "je me demande si" },
        { id: "p6", english: "they want (L of volunteer + silent -ent)", german: "ils veulent" },
      ],
      target_answer: "il attend, ils attendent, ils oublient, nous vendons, je me demande si, ils veulent",
      meaning: "singular vs plural -re, liaison plural, -ons, se demander si, veulent",
      explanation: "Singular -re drops the D; plural -ent wakes the D; nous adds audible -ons; vowel-initial verbs reveal ils via /z/ liaison.",
    },
    {
      id: "fr5181_e2",
      type: "shift_select",
      prompt: "Why does 'il m'attend' sound different from 'ils m'attendent'?",
      options: [
        "Silent -ent wakes up the D in 'ils m'attendent', whereas 'il m'attend' drops the D",
        "You pronounce -ent as /ɑ̃/ at the end of 'ils m'attendent'",
        "You pronounce the S on 'ils' before 'm'",
        "They actually sound completely identical",
      ],
      target_answer: "Silent -ent wakes up the D in 'ils m'attendent', whereas 'il m'attend' drops the D",
      meaning: "silent -ent wakes the stem consonant of -re verbs",
      explanation: "In singular il m'attend, final D is silent; in plural ils m'attendent, silent -ent shields the D so you hear it clearly!",
    },
    {
      id: "fr5181_e3",
      type: "derive",
      prompt: "Form 'we lose' from perdre (remember: in the plural, -re verbs behave just like -er verbs):",
      english_hint: "nous + perd + -ons",
      target_answer: "nous perdons",
      meaning: "we lose",
      explanation: "Remove -re, add -ons → nous perdons (identical to nous trouvons, nous vendons).",
    },
    {
      id: "fr5181_e4",
      type: "transcribe",
      prompt: "Build this sentence in French:",
      idea: "'I wonder if she wants to come'",
      cues: [
        "I wonder ('I ask myself') → Je me demande",
        "if → si",
        "she wants to come → elle veut venir",
      ],
      idea_parts: [
        "I ask myself → Je me demande",
        "if → si",
        "she wants to come → elle veut venir",
      ],
      target_answer: "Je me demande si elle veut venir",
      meaning: "I wonder if she wants to come",
      word_bank: ["Je", "me", "demande", "si", "elle", "veut", "venir", "nous", "que", "demander"],
      explanation: "Se demander ('to ask oneself') is everyday French for 'to wonder': Je me demande si elle veut venir.",
      diagnosis: {
        slip: "used que instead of si, or infinitive demander",
        cue: "Drop -er for je demande, add me for 'myself', and use si for 'if'.",
      },
    },
    {
      id: "fr5181_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Nous n'oublions jamais rien",
      replays: 2,
      target_answer: "Nous n'oublions jamais rien",
      meaning: "We never forget anything",
      cues: [
        "We → Nous",
        "don't forget (ne + oublions contracts!) → n'oublions",
        "never anything → jamais rien",
      ],
      explanation: "Stacking jamais + rien inside ne... creates 'never anything': Nous n'oublions jamais rien.",
      affirmation: "Clean! You caught the contraction n'oublions and jamais rien.",
    },
  ],
  twist: {
    prompt: "Hear the D wake up in plural -re + ne...plus — say 'They (females) are not waiting for you anymore':",
    target_answer: "Elles ne t'attendent plus",
    word_bank: ["Elles", "ne", "t'attendent", "plus", "attend", "t'attend", "te", "pas"],
    explanation: "Elles ne t'attendent plus — silent -ent wakes the D of attendre, and ne...plus means 'anymore / no longer'.",
  },
  summary: {
    outcome: "Master the spoken present-tense sound system across -er and -re verbs, nous (-ons), silent verb -ent vs nasal noun -ent, and se demander si.",
    use_example: {
      german: "Il m'attend, mais elles ne t'attendent plus — nous vendons l'appartement.",
      english: "He is waiting for me, but they aren't waiting for you anymore — we're selling the apartment.",
    },
    takeaway: "In speech, -er and -re only split in the singular (where -re drops its final consonant) — in the plural, both share -ons and silent -ent.",
    curiosity_teaser: "Up next in this branch ([5182] Syllables, Clusters & Pronunciation Cheats): decode French vowels with 1-2-3, syllable thinking, and stem-changing E.",
  },
};

export default lesson;
