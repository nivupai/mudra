// Reference data for Bharatanatyam hastas (mudras).
//
// Names, order, formations and uses follow the Abhinaya Darpana as commonly
// taught in Bharatanatyam classes. Lineages differ on some details (Chatura,
// Tamrachuda, Shankha, Khatva and the Katakamukha variants especially), so
// treat this as a starting point for your teacher's version, not the last word.
//
// Fields:
//   name       display name (alternate spellings in parentheses)
//   category   "single" (Asamyuta) | "double" (Samyuta)
//   meaning    literal meaning of the name
//   formation  how to hold the hand(s)
//   uses       viniyoga: what the hasta depicts
//   ns         note on how the Natyashastra (Ghosh tr., ch. IX) treats it, if useful
//
// `description` is derived in mudras.js for older pages that expect one line.

export const MUDRA_INFO = {
  // ── Asamyuta (single-hand) ────────────────────────────────────────────
  pathaka: {
    name: "Pataka (Pathaka)", category: "single", meaning: "Flag",
    formation: "All four fingers extended and held together; the thumb bent against the base of the index finger.",
    uses: ["Beginning a dance", "Clouds", "Forest", "Forbidding", "Night", "River", "Wind", "Cutting", "Taking an oath", "Blessing"],
  },
  tripathaka: {
    name: "Tripataka (Tripathaka)", category: "single", meaning: "Three parts of a flag",
    formation: "Pataka with the ring finger bent down.",
    uses: ["Crown", "Tree", "Thunderbolt (Indra)", "Lamp flame", "Arrow", "Turning around"],
  },
  ardhapathaka: {
    name: "Ardhapataka (Ardhapathaka)", category: "single", meaning: "Half flag",
    formation: "Tripataka with the little finger also bent, so the ring and little fingers are down.",
    uses: ["Tender leaves", "Knife", "Flag", "Temple tower", "Horns", "Riverbank", "The number two"],
    ns: "Not in the Natyashastra's 24.",
  },
  katrimukha: {
    name: "Kartarimukha (Katrimukha)", category: "single", meaning: "Scissors' face",
    formation: "Ardhapataka with the index and middle fingers spread apart like scissor blades.",
    uses: ["Separation of lovers", "Opposition", "Lightning", "Corner of the eye", "A falling creeper", "Quarrel"],
  },
  mayura: {
    name: "Mayura", category: "single", meaning: "Peacock",
    formation: "Tip of the ring finger touches the tip of the thumb; the other fingers are extended.",
    uses: ["Peacock's neck", "Creeper", "Bird", "Applying tilaka", "Flicking back hair", "Vomiting"],
    ns: "Not in the Natyashastra's 24.",
  },
  ardhachandran: {
    name: "Ardhachandra (Ardhachandran)", category: "single", meaning: "Half moon",
    formation: "Pataka with the thumb stretched away from the fingers, making a crescent.",
    uses: ["Crescent moon", "Seizing by the throat", "Spear", "Waist", "Meditation", "Prayer"],
  },
  aralam: {
    name: "Arala (Aralam)", category: "single", meaning: "Bent",
    formation: "Pataka with the index finger curved forward.",
    uses: ["Drinking poison or nectar", "Violent wind"],
  },
  shukatundam: {
    name: "Shukatunda (Shukatundam)", category: "single", meaning: "Parrot's beak",
    formation: "Arala with the ring finger also bent.",
    uses: ["Shooting an arrow", "Throwing a spear", "Recalling the past", "Fierce mood"],
  },
  mushti: {
    name: "Mushti", category: "single", meaning: "Fist",
    formation: "Fingers folded into the palm with the thumb pressed over them.",
    uses: ["Steadiness", "Grasping hair", "Holding objects", "Wrestling"],
  },
  sikharam: {
    name: "Shikhara (Sikharam)", category: "single", meaning: "Peak",
    formation: "Mushti with the thumb raised straight up.",
    uses: ["Manmatha (god of love)", "Bow", "Pillar", "Silence", "Husband", "Asking a question", "Saying 'no'"],
  },
  kapith: {
    name: "Kapittha (Kapith)", category: "single", meaning: "Wood-apple",
    formation: "Shikhara with the index finger curled over the tip of the thumb.",
    uses: ["Lakshmi", "Saraswati", "Holding cymbals", "Milking cows", "Applying collyrium", "Holding flowers"],
  },
  "katakamukha-1": {
    name: "Katakamukha (variant 1)", category: "single", meaning: "Opening in a bracelet",
    formation: "Tips of the thumb, index and middle fingers meet; ring and little fingers are raised. The three variants in this archive differ in which fingertips meet.",
    uses: ["Picking flowers", "Holding a garland", "Drawing a bow", "Offering betel leaf", "Speaking", "Looking"],
  },
  "katakamukha-2": {
    name: "Katakamukha (variant 2)", category: "single", meaning: "Opening in a bracelet",
    formation: "A variant of Katakamukha: the thumb meets the index and middle fingers in a ring, ring and little fingers raised.",
    uses: ["Picking flowers", "Holding a garland", "Drawing a bow", "Offering betel leaf", "Speaking", "Looking"],
  },
  "katakamukha-3": {
    name: "Katakamukha (variant 3)", category: "single", meaning: "Opening in a bracelet",
    formation: "A variant of Katakamukha with the index finger curled over the thumb and the middle finger touching it.",
    uses: ["Picking flowers", "Holding a garland", "Drawing a bow", "Offering betel leaf", "Speaking", "Looking"],
  },
  suchi: {
    name: "Suchi", category: "single", meaning: "Needle",
    formation: "Mushti with the index finger raised and pointing.",
    uses: ["The number one", "The Supreme Being", "The sun", "The world", "'This'", "'Who?'", "Threatening"],
  },
  chandrakala: {
    name: "Chandrakala", category: "single", meaning: "Digit of the moon",
    formation: "Suchi with the thumb also extended, forming a crescent between thumb and index.",
    uses: ["Crescent moon", "Face", "Shiva's crown", "The river Ganga"],
    ns: "The Natyashastra mentions it only as a Tripataka variant for the crescent moon.",
  },
  padmakosha: {
    name: "Padmakosha", category: "single", meaning: "Lotus bud",
    formation: "Fingers and thumb spread apart and curved like a cup, tips not touching.",
    uses: ["Bilva and wood-apple fruits", "A ball", "A pot", "A flower bud", "Eating", "A round object"],
  },
  sarpasirsha: {
    name: "Sarpashirsha (Sarpasirsha)", category: "single", meaning: "Snake's head",
    formation: "Pataka with the fingertips bent slightly forward and the palm hollowed.",
    uses: ["Snake", "Applying sandalwood paste", "Slowness", "Sprinkling water", "Elephant's ears", "Patting a wrestler's arm"],
  },
  mrigasirsha: {
    name: "Mrigashirsha (Mrigasirsha)", category: "single", meaning: "Deer's head",
    formation: "Sarpashirsha with the thumb and little finger raised.",
    uses: ["Women", "Cheek", "Deer", "Fear", "Calling a beloved", "Drawing a rangoli"],
  },
  simhamukham: {
    name: "Simhamukha (Simhamukham)", category: "single", meaning: "Lion's face",
    formation: "Tips of the middle and ring fingers touch the thumb; the index and little fingers stay extended.",
    uses: ["Lion", "Elephant", "Coral", "Pearl", "Fragrance", "Fire ritual (homa)"],
    ns: "Not in the Natyashastra's 24.",
  },
  kangulam: {
    name: "Kangula (Kangulam)", category: "single", meaning: "Tail",
    formation: "Padmakosha with the ring finger bent into the palm.",
    uses: ["Lime fruit", "Areca nut", "Small bells", "Coconut", "Chakora bird"],
  },
  alapadmam: {
    name: "Alapadma (Alapadmam)", category: "single", meaning: "Full-blown lotus",
    formation: "All fingers spread wide and fanned out one after another from the little finger, like an open lotus.",
    uses: ["Full-blown lotus", "Fruits", "Praising", "Beauty", "Full moon", "Mirror", "Hair knot"],
  },
  chaturam: {
    name: "Chatura (Chaturam)", category: "single", meaning: "Clever",
    formation: "Index, middle and ring fingers held together and extended, little finger stretched apart, thumb touching the base of the ring finger.",
    uses: ["Musk", "A small quantity", "Gold", "Sorrow", "Eyes", "Sweetness", "Slow walking"],
  },
  bramaram: {
    name: "Bhramara (Bramaram)", category: "single", meaning: "Bee",
    formation: "Tips of the middle finger and thumb join, the index finger curls in, ring and little fingers are extended.",
    uses: ["Bee", "Parrot", "Cuckoo", "Yoga", "Plucking a flower"],
  },
  hamsasyam: {
    name: "Hamsasya (Hamsasyam)", category: "single", meaning: "Swan's beak",
    formation: "Tips of the index finger and thumb join; the other three fingers are extended and apart.",
    uses: ["Tying the marriage thread", "Certainty", "Jasmine", "Painting a picture", "Holding a garland"],
  },
  hamsapaksha: {
    name: "Hamsapaksha", category: "single", meaning: "Swan's wing",
    formation: "Sarpashirsha with the little finger extended away from the others.",
    uses: ["The number six", "Building a bridge", "Nail marks", "Covering", "Applying paint"],
  },
  samdamsha: {
    name: "Samdamsha", category: "single", meaning: "Pincers",
    formation: "Padmakosha with the fingertips repeatedly closing together and opening, like pincers.",
    uses: ["Generosity", "Fear", "Worship", "The number five", "An offering"],
  },
  mukulam: {
    name: "Mukula (Mukulam)", category: "single", meaning: "Bud",
    formation: "All five fingertips brought together and pointing up.",
    uses: ["Water lily", "Eating", "Manmatha's arrows", "A seal", "Navel", "Plantain flower"],
  },
  tamarachudam: {
    name: "Tamrachuda (Tamarachudam)", category: "single", meaning: "Rooster",
    formation: "Middle finger and thumb join, the index finger is bent like a hook, the ring and little fingers fold into the palm.",
    uses: ["Rooster", "Crane", "Camel", "Calf", "Writing"],
  },
  trishulam: {
    name: "Trishula (Trishulam)", category: "single", meaning: "Trident",
    formation: "Thumb holds the little finger bent in the palm; the index, middle and ring fingers are extended.",
    uses: ["Trident (Shiva)", "Bilva leaf", "The number three"],
    ns: "Not in the Natyashastra's 24.",
  },

  // ── Samyuta (double-hand) ────────────────────────────────────────────
  anjali: {
    name: "Anjali", category: "double", meaning: "Salutation",
    formation: "Two Pataka hands with the palms joined.",
    uses: ["Salutation to gods (above the head)", "To elders (at the face)", "To others (at the chest)"],
  },
  kapotham: {
    name: "Kapota (Kapotham)", category: "double", meaning: "Pigeon",
    formation: "Anjali with the hands hollowed: fingertips and wrists touching, palms apart.",
    uses: ["Respectful conversation", "Agreement", "Humility"],
  },
  karkatta: {
    name: "Karkata (Karkatta)", category: "double", meaning: "Crab",
    formation: "The fingers of both hands interlocked.",
    uses: ["A crowd", "Blowing a conch", "Stretching the limbs", "Bending a branch"],
  },
  swastikam: {
    name: "Svastika (Swastikam)", category: "double", meaning: "Cross",
    formation: "Two Pataka hands crossed at the wrists.",
    uses: ["Crocodile", "Fearlessness", "Argument", "Praise"],
  },
  dola: {
    name: "Dola", category: "double", meaning: "Swing",
    formation: "Two Pataka hands hanging loosely beside the thighs.",
    uses: ["Beginning of a dance", "Hurry", "Sadness"],
  },
  pushpaputa: {
    name: "Pushpaputa", category: "double", meaning: "Flower basket",
    formation: "Two Sarpashirsha hands joined along the little-finger side, forming a cup.",
    uses: ["Offering flowers", "Arati", "Receiving fruit", "Evening offering (sandhya)"],
  },
  utsanga: {
    name: "Utsanga", category: "double", meaning: "Embrace",
    formation: "Arms crossed at the chest, each Mrigashirsha hand holding the opposite upper arm.",
    uses: ["Embrace", "Shyness", "Showing armlets", "Teaching children"],
  },
  shivalinga: {
    name: "Shivalinga", category: "double", meaning: "Shiva's linga",
    formation: "Right hand in Shikhara placed on the left hand held in Ardhachandra.",
    uses: ["The Shiva linga"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  katakavardhana: {
    name: "Katakavardhana", category: "double", meaning: "Linked bracelets",
    formation: "Two Katakamukha hands crossed at the wrists.",
    uses: ["Coronation", "Worship", "Marriage"],
  },
  kartariswastika: {
    name: "Kartarisvastika (Kartariswastika)", category: "double", meaning: "Crossed scissors",
    formation: "Two Kartarimukha hands crossed at the wrists.",
    uses: ["Branches", "Mountain peaks", "Trees"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  sakata: {
    name: "Shakata (Sakata)", category: "double", meaning: "Cart",
    formation: "Two Bhramara hands held facing each other with the middle fingers and thumbs stretched.",
    uses: ["Demons (rakshasas)"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  shanka: {
    name: "Shankha (Shanka)", category: "double", meaning: "Conch",
    formation: "The left thumb is wrapped by the fingers of the right fist; the right thumb touches the left fingertips.",
    uses: ["Conch shell", "Vishnu"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  chakra: {
    name: "Chakra", category: "double", meaning: "Discus",
    formation: "Two Ardhachandra hands placed across each other, palm to palm.",
    uses: ["Discus (Sudarshana chakra)"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  samputa: {
    name: "Samputa", category: "double", meaning: "Casket",
    formation: "Chakra with the fingers curved so the hands close like a box.",
    uses: ["Concealing something", "A box or casket"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  pasha: {
    name: "Pasha", category: "double", meaning: "Noose",
    formation: "Two Suchi hands with the index fingers hooked into each other.",
    uses: ["Quarrel", "Chain", "Noose"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  kilaka: {
    name: "Kilaka", category: "double", meaning: "Bond",
    formation: "Two Mrigashirsha hands with the little fingers hooked together.",
    uses: ["Affection", "Conversation between lovers"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  matsya: {
    name: "Matsya", category: "double", meaning: "Fish",
    formation: "One hand placed on the back of the other, thumbs and little fingers spread out like fins.",
    uses: ["Fish", "Matsya avatar of Vishnu"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  kurma: {
    name: "Kurma", category: "double", meaning: "Tortoise",
    formation: "One hand over the other with the middle fingers bent in and the thumbs and little fingers stretched out like legs.",
    uses: ["Tortoise", "Kurma avatar of Vishnu"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  varaha: {
    name: "Varaha", category: "double", meaning: "Boar",
    formation: "Two Mrigashirsha hands, one on the other, with the thumbs and little fingers interlocked.",
    uses: ["Boar", "Varaha avatar of Vishnu"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  garuda: {
    name: "Garuda", category: "double", meaning: "Eagle",
    formation: "Two Ardhachandra hands crossed at the wrists, palms facing the body, thumbs interlocked.",
    uses: ["Garuda, Vishnu's eagle"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  nagabandha: {
    name: "Nagabandha", category: "double", meaning: "Serpent bond",
    formation: "Two Sarpashirsha hands crossed at the wrists.",
    uses: ["A pair of serpents", "A bower of creepers"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  khatva: {
    name: "Khatva", category: "double", meaning: "Cot",
    formation: "Two Chatura hands held side by side, the index fingers pointing down like the legs of a cot.",
    uses: ["Cot", "Palanquin"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  berunda: {
    name: "Bherunda (Berunda)", category: "double", meaning: "Two-headed bird",
    formation: "Two Kapittha hands joined at the wrists.",
    uses: ["A pair of birds", "The Bherunda bird"],
    ns: "Not among the Natyashastra's 13 combined hands.",
  },
  avahittha: {
    name: "Avahittha", category: "double", meaning: "Dissimulation",
    formation: "Two Alapadma hands held at the chest, then lowered slowly.",
    uses: ["Love play", "A ball game", "Longing", "Weakness"],
  },
};
