import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 2901,
  "slug": "ist-war-bin-being-cognates",
  "title": "ist, war & bin: Being Cognates",
  "subtitle": "The sein paradigm via cognates — and war/was drills closing the Perfekt loop",
  "phase": 3,
  "shift_categories": [],
  "word_ids": [
    "sein",
    "was",
    "haben",
    "gut",
    "kalt",
    "morgen",
    "gestern",
    "leute",
    "himmel",
    "mensch",
    "hunger",
    "krank",
    "satt",
    "glücklich",
    "holen",
    "wieder"
  ],
  "table_word_ids": [
    "sein",
    "was",
    "haben",
    "gut",
    "kalt",
    "morgen",
    "gestern",
    "leute",
    "himmel",
    "mensch",
    "hunger",
    "krank",
    "satt",
    "glücklich",
    "holen",
    "wieder"
  ],
  "hook": {
    "title": "The Fossil Bed",
    "content": "The sein paradigm is three ancient verbs in a trench coat: *es- gives ist and sind; *bʰu- gives bin and bist; *wes- gives war and gewesen. English wears the same coat: is/are from *es-, be/am from *bʰu-, was/been from *wes-. ist ↔ is is letter-for-letter. war ↔ was is one letter apart. gewesen ↔ been — both the participle of the *wes- root. Today: drill the paradigm through its twins, and close the Perfekt loop — sein is not just the motion auxiliary from topic 18, it is the word war you need for storytelling.",
    "footnotes": [
      {
        "marker": "1",
        "title": "The Simple Past Returns",
        "content": "Perfekt replaced the spoken simple past for most verbs — but sein and haben keep their simple pasts in daily speech: ich war, ich hatte. 'ich bin gewesen' exists but is far rarer than 'ich war' for 'I was'. The two most common verbs are the fortress where the old past tense survives."
      }
    ]
  },
  "pattern": {
    "title": "The Paradigm, Twin by Twin",
    "content": "ich bin ↔ I am / I be. du bist ↔ thou art. er ist ↔ he is (letter for letter). wir sind ↔ we are (different branch, same verb). sie sind ↔ they are. And the past: ich war ↔ I was, du warst ↔ thou wast, er war ↔ he was. The Perfekt loop closes: Ich bin gewesen ↔ I have been; Ich bin gestern nach Berlin gefahren — sein doing motion duty. Sentence pattern for storytelling: Gestern war gut. Das Haus war alt. Der Kaffee war gut. war is the storyteller's tense for the copula — drill it until war/was feels like one word, because it is.",
    "footnotes": [],
    "linguist_note": "bist ↔ art is the oldest 2nd-person singular in either language — thou art and du bist are the same construction, with the -st ending you have drilled since the Shakespeare lesson and the b-root of 'be'."
  },
  "exercises": [
    {
      "id": "l2901_e1",
      "type": "matching_pairs",
      "prompt": "The paradigm wall — match each sein-form with its twin. Then recall earlier vocabulary in the short phrases:",
      "matching_pairs": [
        {
          "id": "bw1",
          "english": "is",
          "german": "ist"
        },
        {
          "id": "bw2",
          "english": "was",
          "german": "war"
        },
        {
          "id": "bw3",
          "english": "thou art",
          "german": "du bist"
        },
        {
          "id": "bw4",
          "english": "been",
          "german": "gewesen"
        },
        {
          "id": "bw5",
          "english": "I am human (a person)",
          "german": "ich bin ein Mensch"
        },
        {
          "id": "recall1",
          "german": "Wir haben Hunger",
          "english": "We are hungry"
        },
        {
          "id": "recall2",
          "german": "Wir sind satt und glücklich",
          "english": "We are full and happy"
        },
        {
          "id": "recall3",
          "german": "wieder kommen",
          "english": "to come again"
        }
      ],
      "target_answer": "ist, war, du bist, gewesen, ich bin ein Mensch, Wir haben Hunger, Wir sind satt und glücklich, wieder kommen",
      "meaning": "is; was; thou art; been; I am human (a person); We are hungry; We are full and happy; to come again",
      "explanation": "Three roots, one verb, identical across the sea — the most conservative words in Germanic. der Mensch (human — the mannish kin) takes sein like any noun: der Mensch ist alt."
    },
    {
      "id": "l2901_e2",
      "type": "shift_select",
      "prompt": "Storytelling check: 'Gestern _____ alles gut.' (Yesterday everything WAS good):",
      "options": [
        "gewesen",
        "ist",
        "war's",
        "war"
      ],
      "target_answer": "war",
      "meaning": "Gestern war alles gut = Yesterday everything was good",
      "explanation": "sein keeps its simple past in speech: war. The storyteller's tense — and war ↔ was, one letter apart. Die Leute (the people) tell it: Der Himmel war blau — every story opens with war."
    },
    {
      "id": "l2901_e3",
      "type": "derive",
      "prompt": "Thou-form: 'Du _____ alt.' (you are old):",
      "english_hint": "b + the Shakespearean -st",
      "target_answer": "bist",
      "meaning": "Du bist alt = you are old (thou art old)",
      "explanation": "du bist ↔ thou art — the *bʰu- root wearing the -st you drilled in the Thou -st Circuit. The being-idioms: ich bin krank, satt, glücklich — ich habe Hunger — sein carries the feelings, haben carries the hunger."
    },
    {
      "id": "l2901_e4",
      "type": "shift_select",
      "prompt": "Close the Perfekt loop: which sentence uses sein for MOTION?",
      "options": [
        "Ich bin nach Berlin gefahren",
        "Ich bin das Buch gekauft",
        "Ich bin Kaffee getrunken",
        "Ich bin das Auto gefahren"
      ],
      "target_answer": "Ich bin nach Berlin gefahren",
      "meaning": "sein for motion, haben for objects — the loop closes",
      "explanation": "The topic-18 choice gym, now with the sein paradigm fully in hand: motion → bin/ist/ist gefahren. holen is haben's — Wir haben wieder Brot geholt — fetch again, haben again."
    },
    {
      "id": "l2901_e5",
      "type": "syntax_builder",
      "prompt": "Assemble: 'Yesterday was cold but today is good'",
      "target_answer": "Gestern war es kalt, aber heute ist es gut",
      "meaning": "Yesterday was cold but today is good",
      "vocab_hints": [
        {
          "word": "aber",
          "translation": "but",
          "note": "no English twin — just the oldest coordinating word in the German toolbox"
        }
      ],
      "word_bank": [
        "Gestern",
        "war",
        "es",
        "kalt",
        "aber",
        "heute",
        "ist",
        "es",
        "gut",
        "nicht"
      
      ],
      "explanation": "war and ist in one sentence — the *wes- past and the *es- present, both twins, both daily."
    }
  ],
  "summary": {
    "outcome": "Conjugate sein through its cognate twins and tell yesterday's story with war.",
    "use_example": {
      "german": "Gestern war es kalt, aber heute ist es gut.",
      "english": "Yesterday was cold, but today is good."
    },
    "takeaway": "ist↔is, war↔was, bist↔art — three roots shared across the sea, and war is the storyteller's tense.",
    "curiosity_teaser": "Next: Wie geht's? — the greetings and small-talk idioms as archaic English survivals."
  },
  "twist": {
    "prompt": "Without looking back — rebuild the core sentence from ist, war & bin: Being Cognates (Yesterday was cold but today is good):",
    "target_answer": "Gestern war es kalt, aber heute ist es gut",
    "word_bank": [
      "heute",
      "es",
      "aber",
      "ist",
      "es",
      "nicht",
      "war",
      "gut",
      "Gestern",
      "kalt"
    ],
    "explanation": "Re-assembling \"Gestern war es kalt, aber heute ist es gut\" from scratch locks in the structural pattern of ist, war & bin: Being Cognates without relying on short-term echo."
  }
};

export default lesson;
