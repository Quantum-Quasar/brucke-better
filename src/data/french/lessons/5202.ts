import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  "id": 5202,
  "slug": "airport-hotel-appointments-complaints",
  "title": "Airport, Hotel, Appointments & Polite Complaints",
  "subtitle": "Navigate flights, hotel check-in, rescheduling appointments, and returning or exchanging items politely",
  "phase": 4,
  "shift_categories": [
    "ion",
    "doublet",
    "e"
  ],
  "word_ids": [
    "avion",
    "aéroport",
    "vol",
    "passeport",
    "valise",
    "chambre",
    "métro",
    "en_retard",
    "annuler",
    "déplacer",
    "rendez_vous",
    "échanger",
    "taille",
    "ouvert",
    "fermé",
    "colis",
    "erreur",
    "invitation",
    "participer",
    "terrible"
  ],
  "table_word_ids": [
    "avion",
    "aéroport",
    "vol",
    "valise",
    "chambre",
    "en_retard",
    "annuler",
    "déplacer",
    "rendez_vous",
    "échanger"
  ],
  "hook": {
    "title": "When Real Travel Doesn't Go According to Plan",
    "content": "Textbooks teach you how to order a croissant, but real A2 fluency is handling the bumps: your flight is delayed (Le vol est en retard), you need to reschedule an appointment (déplacer le rendez-vous), cancel a hotel room (annuler la chambre), or swap a size at a shop (échanger cette taille). Notice how English hands you almost every verb: annuler (annul), déplacer (displace), échanger (exchange), taille (tailor)!",
    "footnotes": [
      {
        "marker": "1",
        "title": "The one famous masculine -ion word: l'avion",
        "content": "You learned that 99% of -ion nouns are feminine. L'avion (airplane — from aviation) is the one everyday exception you'll use constantly: un avion, mon avion.",
        "interest": true
      },
      {
        "marker": "2",
        "title": "Polite complaints always open with Excusez-moi",
        "content": "In France, start every issue gently with 'Excusez-moi, il y a un petit problème...' or 'Je voudrais échanger...' — warmth gets fast solutions.",
        "interest": true
      }
    ]
  },
  "pattern": {
    "title": "Travel (l'avion, le vol, la valise, la chambre) | Fixing Plans (annuler, déplacer, échanger)",
    "content": "Combine these with earlier verbs (pouvoir, devoir, vouloir) to solve any real-world snag: Excusez-moi, mon vol est en retard ; est-ce que nous pouvons déplacer notre rendez-vous ? Or at a store: Il y a une erreur, je voudrais échanger cette taille.",
    "linguist_note": "En avion (by plane), en métro (by subway), en train (by train) — enclosed vehicles take en with no article.",
    "trap_note": "Le vol means BOTH 'flight' (from voler, to fly) and 'theft' (from voler, to steal) — at an airport, it's always your flight!"
  },
  "exercises": [
    {
      "id": "fr5202_e1",
      "type": "matching_pairs",
      "prompt": "Match each travel or logistics phrase to its meaning:",
      "matching_pairs": [
        {
          "id": "p1",
          "english": "the flight is delayed",
          "german": "le vol est en retard"
        },
        {
          "id": "p2",
          "english": "to cancel",
          "german": "annuler"
        },
        {
          "id": "p3",
          "english": "to reschedule / move",
          "german": "déplacer"
        },
        {
          "id": "p4",
          "english": "to exchange / swap",
          "german": "échanger"
        },
        {
          "id": "p5",
          "english": "appointment",
          "german": "le rendez-vous"
        },
        {
          "id": "p6",
          "english": "clothing size",
          "german": "la taille"
        }
      ],
      "target_answer": "le vol est en retard, annuler, déplacer, échanger, le rendez-vous, la taille",
      "meaning": "Essential travel and everyday problem-solving phrases",
      "explanation": "Each verb links straight to an English twin: annul, displace, exchange, tailor."
    },
    {
      "id": "fr5202_e2",
      "type": "shift_select",
      "prompt": "You need to move your doctor's appointment to Thursday. Which sentence is natural?",
      "options": [
        "Je voudrais déplacer mon rendez-vous à jeudi.",
        "Je voudrais annuler mon valise à jeudi.",
        "Je voudrais échanger mon vol à jeudi.",
        "Je voudrais fermer mon rendez-vous à jeudi."
      ],
      "target_answer": "Je voudrais déplacer mon rendez-vous à jeudi.",
      "meaning": "I would like to reschedule my appointment to Thursday.",
      "explanation": "Déplacer un rendez-vous is the exact everyday expression for rescheduling."
    },
    {
      "id": "fr5202_e3",
      "type": "shift_select",
      "prompt": "At the post office (la poste), how do you say 'It's closed today, I can't pick up my package'?",
      "options": [
        "C'est fermé aujourd'hui, je ne peux pas prendre mon colis.",
        "C'est ouvert aujourd'hui, je ne peux pas prendre mon colis.",
        "C'est en retard aujourd'hui, je ne peux pas annuler mon colis.",
        "C'est fermé aujourd'hui, je peux pas déplacer ma colis."
      ],
      "target_answer": "C'est fermé aujourd'hui, je ne peux pas prendre mon colis.",
      "meaning": "It's closed today, I can't pick up my package.",
      "explanation": "Fermé (closed) vs ouvert (open), and le colis is masculine (mon colis)."
    },
    {
      "id": "fr5202_e4",
      "type": "transcribe",
      "prompt": "Build this hotel check-in sentence:",
      "idea": "'Here is my passport I reserved a room for two nights'",
      "cues": [
        "Here is my passport → Voici mon passeport",
        "I reserved a room → j'ai réservé une chambre",
        "for two nights → pour deux nuits"
      ],
      "idea_parts": [
        "Here is my passport → Voici mon passeport",
        "I reserved a room → j'ai réservé une chambre",
        "for two nights → pour deux nuits"
      ],
      "target_answer": "Voici mon passeport j'ai réservé une chambre pour deux nuits",
      "meaning": "Here is my passport, I booked a room for two nights",
      "word_bank": [
        "Voici",
        "mon",
        "passeport",
        "j'ai",
        "réservé",
        "une",
        "chambre",
        "pour",
        "deux",
        "nuits",
        "valise",
        "avion"
      ],
      "explanation": "Notice pour for a planned future stay (pour deux nuits)!"
    },
    {
      "id": "fr5202_e5",
      "type": "dictation",
      "prompt": "Listen and type the French sentence:",
      "spoken": "Excusez-moi, il y a une erreur avec ma chambre.",
      "replays": 3,
      "target_answer": "Excusez-moi, il y a une erreur avec ma chambre.",
      "meaning": "Excuse me, there is a mistake with my room.",
      "explanation": "Polite complaint opener + recycled une erreur + ma chambre."
    }
  ],
  "twist": {
    "prompt": "Handle a canceled flight gracefully: say 'My flight is canceled so I cannot participate'",
    "target_answer": "Mon vol est annulé donc je ne peux pas participer",
    "word_bank": [
      "Mon",
      "vol",
      "est",
      "annulé",
      "donc",
      "je",
      "ne",
      "peux",
      "pas",
      "participer",
      "ouvert",
      "terrible"
    ],
    "explanation": "Recycles participer with est annulé and donc (so)."
  },
  "summary": {
    "outcome": "Handle delayed flights, hotel check-in, rescheduling appointments, and polite store exchanges.",
    "use_example": {
      "german": "Mon vol est en retard ; pouvons-nous déplacer notre rendez-vous ?",
      "english": "My flight is delayed; can we reschedule our appointment?"
    },
    "takeaway": "Open politely with Excusez-moi and pair annuler, déplacer, or échanger with your plans.",
    "curiosity_teaser": "Head to the Health & Hobbies branch next to expand everyday A2 fluency."
  }
};

export default lesson;
