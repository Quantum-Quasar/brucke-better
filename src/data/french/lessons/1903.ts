import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 1903,
  "slug": "storytelling-and-plus-que-parfait",
  "title": "Storytelling Craft & The Flashback Past",
  "subtitle": "Weave imparfait scenes with passé composé action — and step one layer deeper with plus-que-parfait",
  "phase": 4,
  "shift_categories": [
    "doublet"
  ],
  "word_ids": [
    "habitude",
    "soudain",
    "pendant_que",
    "hiver",
    "fleur",
    "jardin",
    "terrible",
    "bonheur"
  ],
  "table_word_ids": [
    "habitude",
    "soudain",
    "pendant_que",
    "hiver",
    "terrible",
    "bonheur"
  ],
  "hook": {
    "title": "Background, Action, and the Flashback Before the Flashback",
    "content": "Every great French story uses three camera lenses. Imparfait paints the background and old habits (D'habitude, je buvais du café ; Pendant que je dormais...). Passé composé fires the sudden event that interrupts it (Soudain, il a plu !). And when you need a flashback BEFORE that past moment ('I had already eaten', 'the train had already left'), just put avoir or être into the imparfait + the past participle: J'avais déjà mangé, Le train était déjà parti!",
    "footnotes": [
      {
        "marker": "1",
        "title": "Zero new endings for the plus-que-parfait!",
        "content": "You already know the imparfait of avoir (j'avais, tu avais, il avait...) and être (j'étais, il était...) AND you already know past participles. Snap them together and you instantly own the French 'had done' tense!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Signal words make the choice automatic",
        "content": "D'habitude (usually) and pendant que (while) almost always call for the imparfait; soudain (suddenly) and tout à coup (all of a sudden) call for the passé composé.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Imparfait (Scene) + Passé Composé (Event) + Plus-que-parfait (Had Already Done)",
    "content": "For lire (to read), start with nous lisons and replace -ons with -ais: je lisais (I was reading). Now put all three tenses together: Pendant que je lisais dans le jardin (background scene), soudain il a neigé (sudden event) — heureusement, j'avais pris mon manteau (flashback before I went outside!). Same être-verb rules apply: elle était déjà partie.",
    "linguist_note": "Plus-que-parfait literally means 'more than perfect (completed)' — an action already finished before another past event.",
    "trap_note": "Don't forget déjà ('already') sits right between avais/étais and the past participle: J'avais déjà fini, Il était déjà parti."
  },
  "exercises": [
    {
      "id": "fr1903_e1",
      "type": "matching_pairs",
      "prompt": "Match each storytelling block to its tense role:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "Usually (habit → imparfait)",
          "german": "d'habitude"
        },
        {
          "id": "p2",
          "english": "While I was sleeping",
          "german": "pendant que je dormais"
        },
        {
          "id": "p3",
          "english": "Suddenly it rained",
          "german": "soudain il a plu"
        },
        {
          "id": "p4",
          "english": "I had already eaten",
          "german": "j'avais déjà mangé"
        },
        {
          "id": "p5",
          "english": "The train had already left",
          "german": "le train était déjà parti"
        }
      ],
      "target_answer": "d'habitude, pendant que je dormais, soudain il a plu, j'avais déjà mangé, le train était déjà parti",
      "meaning": "Three-layer French past storytelling",
      "explanation": "Imparfait sets the scene, passé composé moves the plot, plus-que-parfait flashes back earlier."
    },
    {
      "id": "fr1903_e2",
      "type": "shift_select",
      "prompt": "Which sentence correctly expresses 'When I arrived, she had already left'?",
      "options": [
        "Quand je suis arrivé, elle était déjà partie.",
        "Quand je suis arrivé, elle avait déjà partie.",
        "Quand j'arrivais, elle est déjà partie.",
        "Quand je suis arrivé, elle partait déjà."
      ],
      "target_answer": "Quand je suis arrivé, elle était déjà partie.",
      "meaning": "When I arrived, she had already left.",
      "explanation": "Partir takes être, so its plus-que-parfait is elle était partie (with feminine -e agreement)."
    },
    {
      "id": "fr1903_e3",
      "type": "shift_select",
      "prompt": "Complete the interrupted scene: 'Pendant que je lisais dans le jardin, soudain ___'",
      "options": [
        "il a commencé à pleuvoir.",
        "il commençait à pleuvoir.",
        "il avait commencé à pleuvoir.",
        "il pleuvait."
      ],
      "target_answer": "il a commencé à pleuvoir.",
      "meaning": "While I was reading in the garden, suddenly it started to rain.",
      "explanation": "Soudain triggers a sharp, completed event in passé composé: il a commencé."
    },
    {
      "id": "fr1903_e4",
      "type": "transcribe",
      "prompt": "Build this flashback sentence:",
      "idea": "'I had already seen this terrible movie'",
      "cues": [
        "I had already seen → J'avais déjà vu",
        "this terrible movie → ce film terrible"
      ],
      "idea_parts": [
        "I had already seen → J'avais déjà vu",
        "this terrible movie → ce film terrible"
      ],
      "target_answer": "J'avais déjà vu ce film terrible",
      "meaning": "I had already seen this terrible movie",
      "word_bank": [
        "J'avais",
        "déjà",
        "vu",
        "ce",
        "film",
        "terrible",
        "J'ai",
        "étais",
        "bonheur"
      ],
      "explanation": "J'avais + déjà + vu forms the plus-que-parfait cleanly."
    },
    {
      "id": "fr1903_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "D'habitude, il y avait des fleurs dans le jardin.",
      "replays": 3,
      "target_answer": "D'habitude, il y avait des fleurs dans le jardin.",
      "meaning": "Usually, there were flowers in the garden.",
      "explanation": "D'habitude pairs naturally with the imparfait il y avait."
    }
  ],
  "twist": {
    "prompt": "Combine background + flashback with 'hiver' and 'bonheur': say 'It was winter, and we had already found happiness'",
    "target_answer": "C'était l'hiver et nous avions déjà trouvé le bonheur",
    "word_bank": [
      "C'était",
      "l'hiver",
      "et",
      "nous",
      "avions",
      "déjà",
      "trouvé",
      "le",
      "bonheur",
      "avons",
      "soudain"
    ],
    "explanation": "C'était sets the winter backdrop; nous avions déjà trouvé looks back even earlier."
  },
  "summary": {
    "outcome": "Weave imparfait background with passé composé action and step back further with plus-que-parfait.",
    "use_example": {
      "german": "Pendant que je dormais, le train était déjà parti.",
      "english": "While I was sleeping, the train had already left."
    },
    "takeaway": "Imparfait of avoir/être + past participle gives you the flashback past for free.",
    "curiosity_teaser": "Next up: master depuis and ongoing time."
  }
};

export default lesson;
