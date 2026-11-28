import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: 5182,
  slug: "syllables-clusters-pronunciation-cheats",
  title: "Syllables, Clusters & Pronunciation Cheats",
  subtitle: "1-2-3 as a vowel cheat-sheet, syllable thinking, stem-changing acheter/appeler, and moon-glasses of the sun",
  phase: 2,
  shift_categories: ["doublet"],
  word_ids: [
    "une",
    "acheter",
    "lune",
    "lunettes",
    "soleil",
    "voiture",
    "machine",
    "bus",
    "visite",
    "femme",
    "demain",
    "lundi",
  ],
  table_word_ids: [
    "une",
    "acheter",
    "lune",
    "lunettes",
    "soleil",
    "voiture",
    "bus",
    "visite",
    "femme",
    "demain",
  ],
  hook: {
    title: "Count to Three in French — You Just Revised Half the Sound System",
    content:
      "You don't need to memorize French phonics tables — just count to three! UN reminds you how N at the end of a syllable gets swallowed into the vowel (like un peu), while adding feminine E (UNE = u-ne) pulls N into a new syllable so U sounds like tu and N is pronounced! DEUX reminds you of EU (/ø/, like veux, peux, euros) plus a silent final X! TROIS reminds you of OI (/wa/, like dois, voir, voiture, noir, toilette) plus a silent final S! Look at the French around you with an analytical eye, and 1-2-3 is always waiting to remind you.",
    footnotes: [
      {
        marker: "1",
        title: "Think in syllables, not individual letters",
        content:
          "Plain E sounds like /ə/ in open syllables (je, le, de, recommander), while é sounds /e/ (réparer, dé = 'dice' vs de = 'of'!). Yet in elle, baguette, essayer, regretter, and j'appelle, an unaccented E sounds like open /ɛ/ — because it is closed inside a double-consonant syllable (EL-, ETT-, ESS-, ELL-). That's also why AI in faire/maison is /ɛ/ (one syllable) while MA-IN-te-nant splits across two syllables!",
        interest: true,
      },
      {
        marker: "2",
        title: "Moon-glasses of the sun, tomorrow's morning, and My Sire / My Lady",
        content:
          "• la lune (moon, lunatic) → lundi (Moon-day — no 'on' needed!) → les lunettes ('little moons' = glasses!) → les lunettes de soleil ('moon-glasses of the sun' = sunglasses!).\n• demain (tomorrow) = literally 'of the morning', just like English to-morrow and Spanish mañana — use present tense + demain/ce soir/lundi for the future (Je le fais demain).\n• Monsieur = mon-sieur ('my sire'), Madame = ma-dame ('my lady'), Notre Dame de Paris = 'Our Lady of Paris'!",
        interest: true,
      },
    ],
  },
  pattern: {
    title: "Five Sound Clusters That Decode Almost Any French Word",
    content:
      "Group French spelling by clusters instead of single letters:\n1. Nasal unification: EN = EM = AN = AM all sound /ɑ̃/ (emporter, attendre, envoyer, manger, trente); IN = IM = /ɛ̃/ (inviter, importer, important); ON = OM = /ɔ̃/ (confirmer, comparer).\n2. Vowel pairs: EU = /ø/ (peu, veux, peux, deux, euros); OI = /wa/ (dois, voir, voiture, trois, noir, toilette); AI = /ɛ/ (faire, maison, mais, nécessaire, saisir); OU = /u/ (où, trouver, courage, oublier).\n3. Weak middle E & stem changers: in acheter and nous_achetons (stress on -ons), the middle E often disappears (/aʃte/, /nuzaʃtɔ̃/). When stressed in singular or ils/elles, it pops back out with a grave accent: j'achète, tu achètes, elle achète, elles_achètent! Same dance in appeler → j'appelle / Comment tu t'appelles ? / Je m'appelle...\n4. Final consonants: usually silent — EXCEPT C, R, F, L (like il, idéal, légal, voir, finir) and rare loan exceptions like le bus (S IS pronounced!).",
    linguist_note:
      "Most writing systems in human history were syllabaries because humans naturally hear syllables (/pa/, /po/, /pi/) rather than isolated letters. Reading French by letter-clusters (EU, OI, AI, EN, ETT) restores that intuition immediately.",
    trap_note:
      "Don't pronounce une with a nasal U (*un-e): the E splits u-ne so the U sounds like tu and the N is crisp. And don't say *le/la lunettes — glasses are always plural (les lunettes).",
  },
  exercises: [
    {
      id: "fr5182_e1",
      type: "matching_pairs",
      prompt: "Match each French cluster or etymology gem to its sound or literal meaning:",
      matching_pairs: [
        { id: "p1", english: "OI = /wa/ (as in trois, voir, dois)", german: "la voiture" },
        { id: "p2", english: "little moons (from la lune)", german: "les lunettes" },
        { id: "p3", english: "of the morning (to-morrow)", german: "demain" },
        { id: "p4", english: "exception where final S IS pronounced", german: "le bus" },
        { id: "p5", english: "non-nasal U + audible N (u-ne)", german: "une" },
        { id: "p6", english: "stressed è pops out (vs nous achetons)", german: "j'achète" },
      ],
      target_answer: "la voiture, les lunettes, demain, le bus, une, j'achète",
      meaning: "car, glasses, tomorrow, bus, a/one (fem), I buy",
      explanation: "Recognizing clusters (OI, u-ne, stressed è) lets you pronounce unfamiliar French words on sight.",
    },
    {
      id: "fr5182_e2",
      type: "shift_select",
      prompt: "Why do 'elle', 'baguette', 'essayer', and 'regretter' pronounce their unaccented E as open /ɛ/ instead of /ə/?",
      options: [
        "An E followed by a double consonant closes the syllable and opens the E to /ɛ/",
        "Every E in French sounds like /ɛ/ unless it is at the end of a word",
        "They are all borrowed from English",
        "The silent final E changes the first vowel",
      ],
      target_answer: "An E followed by a double consonant closes the syllable and opens the E to /ɛ/",
      meaning: "E + double consonant = /ɛ/",
      explanation: "Reading by syllables (el-le, ba-guette, es-sayer, re-gretter) explains the /ɛ/ without a single written accent.",
    },
    {
      id: "fr5182_e3",
      type: "derive",
      prompt: "Say 'I buy' from acheter (remember: Je contracts before a vowel, and the weak middle E takes a grave accent è):",
      english_hint: "j' + achète",
      target_answer: "j'achète",
      meaning: "I buy / I'm buying",
      explanation: "acheter drops or weakens its E in the infinitive and nous achetons, but stresses it to è in j'achète, tu achètes, il achète, ils achètent.",
    },
    {
      id: "fr5182_e4",
      type: "transcribe",
      prompt: "Use the present tense + a future day (no 'on' needed!):",
      idea: "'We're buying the glasses on Monday'",
      cues: [
        "We're buying → Nous achetons (liaison /z/, weak E drops!)",
        "the glasses ('little moons', plural) → les lunettes",
        "on Monday (no preposition!) → lundi",
      ],
      idea_parts: [
        "we buy → Nous achetons",
        "the glasses → les lunettes",
        "on Monday → lundi",
      ],
      target_answer: "Nous achetons les lunettes lundi",
      meaning: "We're buying the glasses on Monday",
      word_bank: ["Nous", "achetons", "les", "lunettes", "lundi", "achètent", "la", "le"],
      explanation: "Present tense + future time word (lundi, demain, ce soir, bientôt) expresses the future cleanly in French.",
      diagnosis: {
        slip: "used singular la lunettes or achètent",
        cue: "We buy = Nous achetons, glasses are plural (les lunettes), and lundi needs no 'on'.",
      },
    },
    {
      id: "fr5182_e5",
      type: "dictation",
      prompt: "Listen and write the whole sentence.",
      spoken: "Je le fais demain",
      replays: 2,
      target_answer: "Je le fais demain",
      meaning: "I'm doing it tomorrow",
      cues: [
        "I it do → Je le fais (AI = /ɛ/, silent S)",
        "tomorrow ('of the morning') → demain",
      ],
      explanation: "Je le fais demain uses present tense with demain to point straight into tomorrow.",
      affirmation: "Crisp! You heard AI in fais and nasal AIN in demain.",
    },
  ],
  twist: {
    prompt: "Combine 'moon-glasses' with 'of the sun' — say 'I'm looking for my sunglasses':",
    target_answer: "Je cherche mes lunettes de soleil",
    word_bank: ["Je", "cherche", "mes", "lunettes", "de", "soleil", "pour", "ma", "chercher"],
    explanation: "chercher needs no 'for', mes is plural 'my', and les lunettes de soleil are literally 'moon-glasses of the sun'!",
  },
  summary: {
    outcome: "Use 1-2-3 (un/une, deux, trois), nasal & vowel clusters, syllable reading, and stem-changing acheter/appeler to pronounce and decode French naturally.",
    use_example: {
      german: "Nous achetons les lunettes de soleil demain.",
      english: "We're buying the sunglasses tomorrow.",
    },
    takeaway: "Read French in clusters and syllables (EU, OI, AI, EN, ETT) — every word you encounter out in the wild becomes a live reminder of the whole system.",
    curiosity_teaser: "Head back to the main trail ([12] The Near Future) with French's whole sound engine locked in.",
  },
};

export default lesson;
