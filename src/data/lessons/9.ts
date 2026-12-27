import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 9,
  "slug": "conjugation-roots-and-thou",
  "title": "Conjugation Roots & The Living Endings",
  "subtitle": "Why Shakespeare's 'thou -st' and archaic '-th' unlock German verb conjugations",
  "phase": 2,
  "shift_categories": [],
  "word_ids": [
    "lernen",
    "kommen",
    "trinken",
    "machen",
    "denken",
    "finden",
    "singen",
    "bringen",
    "du",
    "stehen",
    "zeigen",
    "küssen",
    "fotografieren",
    "anprobieren",
    "spazieren"
  ],
  "table_word_ids": [
    "lernen",
    "kommen",
    "trinken",
    "machen",
    "denken",
    "du",
    "finden",
    "singen",
    "bringen",
    "stehen",
    "zeigen",
    "küssen",
    "fotografieren",
    "anprobieren",
    "spazieren",
    "sportplatz"
  ],
  "hook": {
    "title": "Shakespeare's Hidden Conjugation Table",
    "content": "English speakers often view verb conjugation tables as an unnatural obstacle. But German verb endings are not foreign: they are the exact personal suffixes English used until the 17th century! Early Modern English preserved 'thou -st' (thou learnst, thou drinkst) and 3rd person '-th' (he learneth, he cometh). German simply kept these living endings intact.",
    "footnotes": [
      {
        "marker": "1",
        "title": "Proto-Germanic Personal Inflections",
        "content": "Ancient Germanic marked the grammatical subject directly on the verb root via distinct personal suffixes."
      }
    ]
  },
  "pattern": {
    "title": "Stem + Suffix: The Universal Formula",
    "content": "Strip the dictionary infinitive '-en' to find the bare verb stem (lern-, trink-, mach-). Then attach the personal tile: 'ich -e' (Old English ic binde), 'du -st' (Early Modern English thou learnst / thou drinkst), 'er/sie/es -t' (archaic he learneth / he drinketh), 'wir -en' (Middle English we drinken), 'ihr -t' (plural y'all), and 'sie -en' (they). Once you recognize Shakespeare in 'du trinkst' and 'er trinkt', you never have to memorize a regular verb table again!\n\nAt breakfast you can use machen with Kaffee ('coffee') and trinken with Tee ('tea'). Join the two thoughts with und (and). Each half keeps its own verb ending.",
    "footnotes": [
      {
        "marker": "2",
        "title": "Thou -st ↔ Du -st",
        "content": "2nd person singular '-st' is an identical historical cognate across both languages."
      }
    ]
  },
  "exercises": [
    {
      "id": "l9_e1",
      "type": "morpheme_tiles",
      "prompt": "Assemble the verb form for 'thou makest / you make' (Stem + Shakespearean ending):",
      "tile_options": [
        "e",
        "mach",
        "st",
        "en",
        "t"
      ],
      "target_answer": "machst",
      "meaning": "you make / thou makest",
      "shift_hint": "du -st (thou -st)",
      "explanation": "Stem 'mach-' + 2nd person singular suffix '-st' (twin of Early Modern English 'thou -st') = machst."
    },
    {
      "id": "l9_e2",
      "type": "matching_pairs",
      "prompt": "Match each thought with its German form — the ending carries the person. Then recall earlier vocabulary in the short phrases:",
      "matching_pairs": [
        {
          "id": "cj1",
          "english": "thou standest",
          "german": "du stehst"
        },
        {
          "id": "cj2",
          "english": "he shows",
          "german": "er zeigt"
        },
        {
          "id": "cj3",
          "english": "thou kissest",
          "german": "du küsst"
        },
        {
          "id": "cj4",
          "english": "we kiss",
          "german": "wir küssen"
        },
        {
          "id": "cj5",
          "english": "we stand",
          "german": "wir stehen"
        },
        {
          "id": "cj6",
          "english": "thou makest",
          "german": "du machst"
        },
        {
          "id": "recall1",
          "german": "Wir müssen korrigieren",
          "english": "We must correct"
        },
        {
          "id": "recall2",
          "german": "Wir können reduzieren",
          "english": "We can reduce"
        },
        {
          "id": "recall3",
          "german": "Wir können aktivieren",
          "english": "We can activate"
        },
        {
          "id": "recall4",
          "german": "Wir können fotografieren",
          "english": "We can take photographs"
        },
        {
          "id": "recall5",
          "german": "Wir müssen argumentieren",
          "english": "We must argue"
        }
      ],
      "target_answer": "du stehst, er zeigt, du küsst, wir küssen, wir stehen, du machst, Wir müssen korrigieren, Wir können reduzieren, Wir können aktivieren, Wir können fotografieren, Wir müssen argumentieren",
      "meaning": "thou standest; he shows; thou kissest; we kiss; we stand; thou makest; We must correct; We can reduce; We can activate; We can take photographs; We must argue",
      "explanation": "The person lives in the ending: du takes the Shakespearean -st, er the archaic -t, wir the full dictionary -en — stehen, zeigen and küssen just wear them."
    },
    {
      "id": "l9_e3",
      "type": "shift_select",
      "prompt": "Choose the pair that does not follow the other three connections.",
      "options": [
        "garden → Garten",
        "word → Wort",
        "think → denken",
        "drink → trinken"
      ],
      "target_answer": "think → denken",
      "meaning": "Recognize a familiar German word by choosing between earlier connection patterns.",
      "explanation": "Drink, garden and word use D → T. Think → denken uses TH → D."
    },
    {
      "id": "l9_e4",
      "type": "dictation",
      "prompt": "At the fitting room, write the sentence you hear.",
      "spoken": "Wir wollen es anprobieren",
      "replays": 3,
      "target_answer": "Wir wollen es anprobieren",
      "meaning": "We want to try it on",
      "vocab_hints": [
        {
          "word": "es",
          "translation": "it"
        }
      ],
      "cues": [
        "With wir, the word for want ends in -en.",
        "For try on, join an and probieren into a single word."
      ],
      "explanation": "Wir wollen means we want. The verb anprobieren stays in one piece at the end, with es between the two verbs."
    },
    {
      "id": "l9_e5",
      "type": "transcribe",
      "prompt": "Tell me:",
      "idea": "you're describing your household's morning split: you make the coffee and we drink the tea",
      "cues": [
        "Endings do the work: du machst (thou makest), wir trinken (we drinken)",
        "und joins two full clauses — each verb holds its own position 2"
      ],
      "target_answer": "Du machst Kaffee und wir trinken Tee",
      "meaning": "You make coffee and we drink tea",
      "vocab_hints": [
        {
          "word": "machst",
          "translation": "make (du form)",
          "note": "mach + st (thou makest)"
        },
        {
          "word": "trinken",
          "translation": "drink (wir form)",
          "note": "trink + en (we drinken)"
        }
      ],
      "word_bank": [
        "wir",
        "und",
        "Tee",
        "trinken",
        "Kaffee",
        "Du",
        "machst",
        "trinkst"
      ],
      "explanation": "Subject + conjugated verb, twice over: the endings carry the persons across both clauses.",
      "diagnosis": {
        "slip": "the thou-ending dropped off",
        "cue": "du keeps the Shakespearean -st: du machst (thou makest), du trinkst (thou drinkest). English only dropped it in the 1600s — German never did."
      }
    }
  ],
  "summary": {
    "outcome": "Conjugate a regular present-tense verb for ich, du, er/sie/es, and wir.",
    "use_example": {
      "german": "Du machst Kaffee und wir trinken Tee.",
      "english": "You make coffee and we drink tea."
    },
    "takeaway": "German present tense endings directly preserve the ancestral English system: ich -e, du -st, er -t, wir -en.",
    "curiosity_teaser": "Next: the stem hunters — strip -en at speed and rebuild every person of a verb from its stem."
  },
  "twist": {
    "prompt": "The camera changes hands: ich fotografiere → we photograph. Put it in German.",
    "target_answer": "Wir fotografieren",
    "word_bank": [
      "Wir",
      "du",
      "fotografiere",
      "fotografieren"
    ],
    "explanation": "ich -e → wir -en: the -ieren stamp never moves, only the personal ending does — fotografieren is a Latin loan taking German endings like any native verb."
  }
};

export default lesson;
