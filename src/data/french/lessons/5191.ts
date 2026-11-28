import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5191,
  "slug": "weather-seasons-and-nature",
  "title": "Weather, Seasons & Nature",
  "subtitle": "Talk about the forecast with il fait, il pleut, il neige, the four seasons, and beach-or-mountain trips",
  "phase": 3,
  "shift_categories": [
    "doublet",
    "e",
    "ance"
  ],
  "word_ids": [
    "pleuvoir",
    "neiger",
    "vent",
    "nuage",
    "météo",
    "printemps",
    "été",
    "automne",
    "mer",
    "plage",
    "montagne",
    "vacances",
    "hiver",
    "chaleur",
    "fleur",
    "jardin"
  ],
  "table_word_ids": [
    "pleuvoir",
    "neiger",
    "vent",
    "nuage",
    "météo",
    "printemps",
    "été",
    "automne",
    "plage",
    "montagne"
  ],
  "hook": {
    "title": "In French, the Sky 'Makes' the Weather",
    "content": "English says 'It IS hot' or 'It IS nice out'. French uses faire (to make/do): Il fait beau (nice), Il fait mauvais (bad), Il fait chaud (hot), Il fait froid (cold). For rain and snow, use two crisp verbs: Il pleut (it rains) and Il neige (it snows). And for wind or clouds, just drop them into Il y a: Il y a du vent (wind — like 'vent'), Il y a des nuages (clouds).",
    "footnotes": [
      {
        "marker": "1",
        "title": "Three seasons take en, one takes au",
        "content": "En été (in summer), en automne (in autumn — silent M!), and en hiver (in winter) all start with a vowel sound and take en. Only le printemps (literally 'first time' = spring) starts with a consonant, so it takes au printemps!",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Why les vacances is always plural",
        "content": "In French, you never take 'a vacation' — you take plural feminine les vacances (Bonnes vacances ! Je pars en vacances à la mer ou à la montagne).",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Il fait + beau/chaud/froid | Il pleut / Il neige | Il y a du vent / des nuages",
    "content": "Notice how early words like l'hiver, la chaleur, les fleurs, and le jardin spring back to life here: Au printemps, il y a des fleurs dans le jardin ; en été, nous allons à la plage pour les vacances ; en hiver, il neige à la montagne.",
    "linguist_note": "La plage (beach) is one of the rare feminine -age words (along with la page and l'image) — almost all other -age words like le nuage are masculine.",
    "trap_note": "Never say *Il est chaud for the weather — always say Il fait chaud! (Il est chaud refers to an object like coffee: Le café est chaud.)"
  },
  "exercises": [
    {
      "id": "fr5191_e1",
      "type": "matching_pairs",
      "prompt": "Match each French weather or season phrase to its meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "It's raining",
          "german": "Il pleut"
        },
        {
          "id": "p2",
          "english": "It's snowing",
          "german": "Il neige"
        },
        {
          "id": "p3",
          "english": "It's windy",
          "german": "Il y a du vent"
        },
        {
          "id": "p4",
          "english": "in spring",
          "german": "au printemps"
        },
        {
          "id": "p5",
          "english": "the weather forecast",
          "german": "la météo"
        },
        {
          "id": "p6",
          "english": "at the beach / by the sea",
          "german": "à la plage"
        }
      ],
      "target_answer": "Il pleut, Il neige, Il y a du vent, au printemps, la météo, à la plage",
      "meaning": "Core weather, forecast, and season phrases",
      "explanation": "Il fait handles temperature/mood, il pleut/neige handle precipitation, and il y a handles wind/clouds."
    },
    {
      "id": "fr5191_e2",
      "type": "shift_select",
      "prompt": "How do you say 'In spring, the weather is nice'?",
      "options": [
        "Au printemps, il fait beau.",
        "En printemps, il est beau.",
        "Au printemps, il est beau.",
        "En printemps, il fait beau."
      ],
      "target_answer": "Au printemps, il fait beau.",
      "meaning": "In spring, the weather is nice.",
      "explanation": "Printemps takes au (au printemps), and weather uses il fait beau."
    },
    {
      "id": "fr5191_e3",
      "type": "shift_select",
      "prompt": "Which sentence means 'We're going on vacation to the mountains in winter'?",
      "options": [
        "Nous partons en vacances à la montagne en hiver.",
        "Nous partons en vacance au montagne au hiver.",
        "Nous partons à les vacances à la montagne en hiver.",
        "Nous partons en vacances dans montagne en hiver."
      ],
      "target_answer": "Nous partons en vacances à la montagne en hiver.",
      "meaning": "We're going on vacation to the mountains in winter.",
      "explanation": "En vacances (always plural), à la montagne (feminine), and en hiver (vowel-start season)."
    },
    {
      "id": "fr5191_e4",
      "type": "transcribe",
      "prompt": "Build this forecast sentence:",
      "idea": "'According to the forecast it is going to rain and there are clouds'",
      "cues": [
        "Today → Aujourd'hui",
        "it is raining → il pleut",
        "and there is wind → et il y a du vent"
      ],
      "idea_parts": [
        "Today → Aujourd'hui",
        "it is raining → il pleut",
        "and it is windy → et il y a du vent"
      ],
      "target_answer": "Aujourd'hui il pleut et il y a du vent",
      "meaning": "Today it is raining and it is windy",
      "word_bank": [
        "Aujourd'hui",
        "il",
        "pleut",
        "et",
        "il",
        "y",
        "a",
        "du",
        "vent",
        "neige",
        "météo"
      ],
      "explanation": "Combines il pleut with il y a du vent smoothly."
    },
    {
      "id": "fr5191_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "En été, il fait chaud à la mer.",
      "replays": 3,
      "target_answer": "En été, il fait chaud à la mer.",
      "meaning": "In summer, it is hot by the sea.",
      "explanation": "En été + il fait chaud + à la mer."
    }
  ],
  "twist": {
    "prompt": "Recycle 'fleurs' and 'jardin': say 'In spring there are pretty flowers in the garden'",
    "target_answer": "Au printemps il y a de jolies fleurs dans le jardin",
    "word_bank": [
      "Au",
      "printemps",
      "il",
      "y",
      "a",
      "de",
      "jolies",
      "fleurs",
      "dans",
      "le",
      "jardin",
      "En",
      "nuages"
    ],
    "explanation": "Au printemps + de jolies fleurs (des becomes de before a plural adjective!)."
  },
  "summary": {
    "outcome": "Talk about weather with il fait/il pleut/il neige/il y a and match all four seasons.",
    "use_example": {
      "german": "Au printemps il fait beau, mais aujourd'hui il pleut et il y a du vent.",
      "english": "In spring the weather is nice, but today it's raining and windy."
    },
    "takeaway": "Three seasons start with vowels (en été/automne/hiver), while spring takes au printemps.",
    "curiosity_teaser": "Continue the branch to walk through rooms and apartments."
  }
};

export default lesson;
