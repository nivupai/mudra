// The rest of the technique besides the hastas: feet and stances, adavus,
// and the movements of the eyes, head and neck.
//
// Each section is a list of groups, each group a list of entries:
//   { name, gloss?, how, uses?: [...], syllables?: "..." }
// Names are in plain English letters without diacritics, like the hastas.
// The classical lists and their uses follow the Abhinaya Darpana; the adavu
// families follow common Bharatanatyam teaching (see the note on that
// section before editing it).

const feet = {
  key: "feet",
  title: "Feet and stances",
  sanskrit: "Pada bheda",
  intro:
    "How a dancer stands, sits, leaps, turns and walks. The Abhinaya Darpana sorts the work of the feet into stances (mandala), leaps (utplavana), turns (bhramari) and walks (chari), and adds ten gaits.",
  groups: [
    {
      key: "positions",
      title: "The three positions",
      sub: "Where every adavu starts",
      items: [
        { name: "Samapada", gloss: "Standing", how: "Feet together and flat, knees straight, body upright." },
        {
          name: "Araimandi",
          gloss: "Half sitting",
          how: "Heels together, feet and knees turned out to the sides, knees bent so the body sinks with the back straight. Also called Ardhamandali; the Ayata stance below.",
        },
        {
          name: "Muzhumandi",
          gloss: "Full sitting",
          how: "From araimandi, sink all the way down onto raised heels, knees still turned out.",
        },
      ],
    },
    {
      key: "mandala",
      title: "Mandala",
      sub: "Ten stances",
      items: [
        { name: "Sthanaka", gloss: "Standing", how: "Standing in Samapada with the hands on the waist in Ardhachandran." },
        { name: "Ayata", gloss: "Wide", how: "The half-sitting stance: feet turned out, knees bent out to the sides. The araimandi." },
        {
          name: "Alidha",
          how: "From Ayata, the right foot is stretched well out from the left. Sikharam in the left hand, Katakamukha in the right.",
        },
        {
          name: "Prenkhana",
          gloss: "Swinging",
          how: "One leg stays bent as in Ayata while the other is stretched to the side resting on its heel, hands in Kurma.",
        },
        {
          name: "Prerita",
          gloss: "Thrust",
          how: "Feet apart with the knees bent, Sikharam held at the chest in one hand and Pathaka stretched out in the other.",
        },
        { name: "Pratyalidha", how: "Alidha reversed: the left foot stretched out and the hands exchanged." },
        { name: "Swastika", gloss: "Crossed", how: "The right foot crosses the left, resting on its toes while the left stays flat." },
        {
          name: "Motita",
          how: "Sitting low on the toes in muzhumandi, one knee at a time is brought down to the ground.",
        },
        { name: "Samasuchi", gloss: "Even needle", how: "Sitting with the toes and both knees touching the ground." },
        {
          name: "Parshvasuchi",
          gloss: "Side needle",
          how: "Sitting on the toes with one knee touching the ground to the side.",
        },
      ],
    },
    {
      key: "sthanaka",
      title: "Sthanaka",
      sub: "Six standing positions",
      items: [
        {
          name: "Samapada",
          gloss: "Even feet",
          how: "Feet together, body straight.",
          uses: ["Offering flowers", "The form of a god"],
        },
        {
          name: "Ekapada",
          gloss: "One foot",
          how: "Standing on one leg with the other foot laid across the knee of the standing leg.",
          uses: ["Stillness", "Penance"],
        },
        {
          name: "Nagabandha",
          gloss: "Serpent knot",
          how: "One leg twined around the other, and one hand around the other.",
          uses: ["Snakes entwined"],
        },
        {
          name: "Aindra",
          gloss: "Of Indra",
          how: "Standing on one bent leg with the other raised so the foot comes to the knee, both hands hanging at the sides.",
          uses: ["Indra", "A king"],
        },
        {
          name: "Garuda",
          how: "From Alidha, one knee is placed on the ground, with both hands held in a circle.",
          uses: ["Garuda, the mount of Vishnu"],
        },
        {
          name: "Brahma",
          how: "Seated with each foot placed on the opposite knee, as in the lotus seat.",
          uses: ["Repeating a mantra (japa)"],
        },
      ],
    },
    {
      key: "utplavana",
      title: "Utplavana",
      sub: "Five leaps",
      items: [
        { name: "Alaga", how: "A jump with Sikharam hands held at the waist." },
        {
          name: "Kartari",
          gloss: "Scissors",
          how: "A hop on the toes, with Katrimukha in the left hand behind the left leg and Sikharam in the right, turned down at the waist.",
        },
        {
          name: "Ashva",
          gloss: "Horse",
          how: "A hop forward on one leg, bringing the other to join it, Tripathaka in both hands.",
        },
        { name: "Motita", how: "A hop on the toes with Tripathaka in both hands." },
        { name: "Kripalaga", how: "A jump in which the heels are kicked up to touch the back." },
      ],
    },
    {
      key: "bhramari",
      title: "Bhramari",
      sub: "Seven turns",
      items: [
        { name: "Utpluta", gloss: "Leaping", how: "From the Sthanaka stance, jump, turn fully round and land in it again." },
        {
          name: "Chakra",
          gloss: "Wheel",
          how: "Turning with the feet dragged along the floor, Tripathaka in both hands.",
        },
        {
          name: "Garuda",
          how: "From Parshvasuchi, with one knee on the ground, the other leg is stretched out and the body turned round.",
        },
        { name: "Ekapada", gloss: "One foot", how: "Turning round while standing on one leg." },
        { name: "Kunchita", gloss: "Bent", how: "A jump and turn with the legs bent and held up." },
        { name: "Akasha", gloss: "Sky", how: "A jump and turn in the air with the legs spread apart." },
        { name: "Anga", gloss: "Body", how: "With the feet about a hand-span apart, a small jump and a turn of the whole body." },
      ],
    },
    {
      key: "chari",
      title: "Chari",
      sub: "Eight walks",
      items: [
        { name: "Chalana", gloss: "Moving", how: "Ordinary walking: one foot lifted from its place and set down ahead." },
        {
          name: "Chankramana",
          gloss: "Striding",
          how: "The feet are lifted with care and thrown out to the sides in turn.",
        },
        {
          name: "Sarana",
          gloss: "Gliding",
          how: "One foot slides along and the other heel is drawn up to join it, without lifting the heels, like a leech. Pathaka hands.",
        },
        {
          name: "Vegini",
          gloss: "Swift",
          how: "Walking fast or running on the heels, the toes or the whole foot, the hands changing between Alapadmam and Tripathaka.",
        },
        { name: "Kuttana", gloss: "Pounding", how: "Striking the ground hard with the heel, the ball of the foot or the whole sole." },
        { name: "Luthita", gloss: "Rolling", how: "Kuttana done with the legs crossed in the Swastika stance." },
        {
          name: "Lolita",
          gloss: "Trembling",
          how: "After a Kuttana with one foot, the other moves slowly without touching the ground.",
        },
        {
          name: "Vishama",
          gloss: "Uneven",
          how: "Walking with each foot crossing over to the opposite side in turn.",
        },
      ],
    },
    {
      key: "gati",
      title: "Gati",
      sub: "Ten gaits",
      items: [
        {
          name: "Hamsi",
          gloss: "Swan",
          how: "Slow steps half a cubit apart, swaying from side to side, Kapith in both hands.",
        },
        { name: "Mayuri", gloss: "Peahen", how: "Up on the toes with Kapith in both hands, moving the knees in turn." },
        { name: "Mrigi", gloss: "Doe", how: "Running forward or to the sides like a deer, Tripathaka in both hands." },
        {
          name: "Gajalila",
          gloss: "Elephant's play",
          how: "A slow walk on flat, even feet with Pathaka hands at the sides.",
        },
        {
          name: "Turangini",
          gloss: "Mare",
          how: "Quick jumps one after another, Sikharam in the left hand and Pathaka in the right.",
        },
        { name: "Simhi", gloss: "Lioness", how: "Up on the toes, then a swift jump forward, Sikharam in both hands." },
        {
          name: "Bhujangi",
          gloss: "Serpent",
          how: "The lioness's gait with Tripathaka held at both sides, like a snake darting forward.",
        },
        { name: "Manduki", gloss: "Frog", how: "The lioness's steps with Sikharam in both hands, like a frog." },
        {
          name: "Veera",
          gloss: "Heroic",
          how: "Approaching from a distance with Sikharam in the left hand and Pathaka in the right.",
        },
        {
          name: "Manavi",
          gloss: "Human",
          how: "Left hand on the waist, the right in Katakamukha moving round in a circle.",
        },
      ],
    },
  ],
};

// NOTE: adavu names, groupings, syllables and the number of steps in each
// family differ from teacher to teacher. This is a general outline to be
// corrected to the Pandanallur list taught in class. Syllables are given
// only where they are widely shared.
const adavus = {
  key: "adavus",
  title: "Adavus",
  sanskrit: "The basic steps",
  groups: [
    {
      key: "families",
      items: [
        {
          name: "Tatta adavu",
          syllables: "tei ya tei",
          how: "In araimandi, the feet stamp flat on the floor in turn. Hands on the waist.",
        },
        {
          name: "Natta adavu",
          syllables: "tei yum tat tat tei yum ta ha",
          how: "One leg is stretched out on its heel to the side, front or back and brought home again while the other stays bent in araimandi; the arms follow the leg.",
        },
        {
          name: "Paraval adavu",
          syllables: "ta tei tei ta, dhit tei tei ta",
          how: "Travelling steps that carry the dancer across the floor as the arms sweep open. Also called Visharu or Pakka adavu.",
        },
        {
          name: "Kuditta mettu",
          syllables: "tei hat tei hi",
          how: "A small jump onto the toes of both feet, then both heels strike the floor together.",
        },
        {
          name: "Tatti mettu",
          how: "The foot strikes flat, rises onto the toes and the heel beats the floor. Done in each of the five rhythmic counts: three, four, five, seven and nine.",
        },
        {
          name: "Kuttadavu",
          syllables: "tat tei ta ha, dhit tei ta ha",
          how: "The toes strike the floor with a light spring, in araimandi.",
        },
        {
          name: "Sarukkal adavu",
          how: "One foot slides along the floor and the other is drawn up to it. Also called Jaaru adavu.",
        },
        {
          name: "Mandi adavu",
          how: "Done in muzhumandi, the full sit: springing on the toes and bringing one knee, then the other, to the floor.",
        },
        {
          name: "Paichal adavu",
          how: "Leaps that cover ground, landing in araimandi.",
        },
        {
          name: "Sutral adavu",
          how: "Steps that turn the body round on the spot or while travelling.",
        },
        {
          name: "Tirmanam adavu",
          syllables: "ta dhin gina tom · kita taka tari kita tom",
          how: "The closing step, done three times to finish a passage of dance.",
        },
        {
          name: "Korvai",
          how: "Not one step but several adavus strung into a single passage, ending in a tirmanam.",
        },
      ],
    },
  ],
};

const face = {
  key: "face",
  title: "Eyes, head and neck",
  sanskrit: "Drishti, shiro and greeva bheda",
  intro:
    "The movements of the eyes, the head and the neck from the Abhinaya Darpana, with what each one is used to show.",
  groups: [
    {
      key: "drishti",
      title: "Drishti bheda",
      sub: "Eight movements of the eyes",
      items: [
        {
          name: "Sama",
          gloss: "Level",
          how: "A steady gaze straight ahead, without blinking.",
          uses: ["Beginning a dance", "Surprise", "The form of a god"],
        },
        {
          name: "Alokita",
          gloss: "Inspecting",
          how: "The eyes open wide and travel swiftly round.",
          uses: ["A potter's wheel turning", "Showing all kinds of things", "Desire"],
        },
        {
          name: "Sachi",
          gloss: "Sidelong",
          how: "Looking out of the corners of the eyes without moving the head.",
          uses: ["A secret purpose", "Aiming an arrow", "Hinting"],
        },
        {
          name: "Pralokita",
          gloss: "Side to side",
          how: "The gaze moves from one side to the other.",
          uses: ["Looking at things on both sides", "Making signs", "A restless mind"],
        },
        {
          name: "Nimilita",
          gloss: "Half closed",
          how: "The eyes half closed.",
          uses: ["A sage", "Prayer", "Meditation", "Greeting"],
        },
        {
          name: "Ullokita",
          gloss: "Looking up",
          how: "The gaze directed keenly upward.",
          uses: ["The tip of a flag", "A temple tower", "Height", "Moonlight"],
        },
        {
          name: "Anuvritta",
          gloss: "Up and down",
          how: "A quick glance up and down.",
          uses: ["An angry look", "A friendly invitation"],
        },
        {
          name: "Avalokita",
          gloss: "Looking down",
          how: "The gaze directed downward.",
          uses: ["A shadow or reflection", "Reflection", "Study", "Looking at one's own body"],
        },
      ],
    },
    {
      key: "shiro",
      title: "Shiro bheda",
      sub: "Nine movements of the head",
      items: [
        {
          name: "Sama",
          gloss: "Level",
          how: "The head held still: not bent, not raised.",
          uses: ["Beginning a dance", "Prayer", "Speaking with authority", "Satisfaction"],
        },
        {
          name: "Udvahita",
          gloss: "Raised",
          how: "The head raised and held still.",
          uses: ["A flag", "The moon", "The sky", "A mountain", "Anything tall"],
        },
        {
          name: "Adhomukha",
          gloss: "Face down",
          how: "The head bent down.",
          uses: ["Modesty", "Sorrow", "Bowing", "Things on the ground"],
        },
        {
          name: "Alolita",
          gloss: "Rolling",
          how: "The head moved round in a circle.",
          uses: ["Sleepiness", "Intoxication", "Dizziness", "Hesitation", "Laughter"],
        },
        {
          name: "Dhuta",
          gloss: "Shaken",
          how: "The head turned to and fro, right to left and left to right.",
          uses: ["Denial", "Astonishment", "Dismay", "Cold", "Fear", "Rejection"],
        },
        {
          name: "Kampita",
          gloss: "Nodded",
          how: "The head shaken up and down.",
          uses: ["Indignation", "Saying \"Halt!\"", "A question", "Summoning", "A threat"],
        },
        {
          name: "Paravritta",
          gloss: "Turned away",
          how: "The head turned to one side.",
          uses: ["Saying \"Do this\"", "Aversion", "Modesty", "Slighting"],
        },
        {
          name: "Utkshipta",
          gloss: "Tossed",
          how: "The head turned to one side and lifted.",
          uses: ["Saying \"Take this\"", "Pointing something out", "Cherishing", "Assent"],
        },
        {
          name: "Parivahita",
          gloss: "Wagging",
          how: "The head moved from side to side like a fan.",
          uses: ["Being in love", "Longing for the beloved", "Pleasure", "Reflection"],
        },
      ],
    },
    {
      key: "greeva",
      title: "Greeva bheda",
      sub: "Four movements of the neck",
      items: [
        {
          name: "Sundari",
          gloss: "Beautiful",
          how: "The neck glides from side to side. The attami.",
          uses: ["The start of affection", "Effort", "\"Well done\"", "Remembering", "Pleasure"],
        },
        {
          name: "Tirashchina",
          gloss: "Oblique",
          how: "The neck moves upward on each side in turn, like a snake gliding.",
          uses: ["Sword-play", "The gliding of a snake"],
        },
        {
          name: "Parivartita",
          gloss: "Turned round",
          how: "The neck moves from right to left in a curve like a half moon.",
          uses: ["Dances of love", "Kissing the two cheeks"],
        },
        {
          name: "Prakampita",
          gloss: "Trembling",
          how: "The neck moves forward and back, like a pigeon's.",
          uses: ["\"You and I\"", "Folk dance", "A swing", "Murmuring"],
        },
      ],
    },
  ],
};

// The order they appear in the archive, after the hastas.
export const TECHNIQUE = [feet, adavus, face];

export const getSection = (key) => TECHNIQUE.find((s) => s.key === key);
