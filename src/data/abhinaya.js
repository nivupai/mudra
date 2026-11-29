// Abhinaya reference data beyond hastas: head, eyes, neck, face, body,
// movement vocabulary, and the rasa/bhava system.
//
// Sources:
//   AD = Abhinaya Darpana (as commonly taught in Bharatanatyam classes)
//   NS = Natyashastra, Manomohan Ghosh tr. Vol. I (the same text the
//        "Nāṭyaśāstra" page searches). Chapter refs are to that edition.
// Descriptions are condensed paraphrases; check the source for full wording.
//
// Shape: SECTIONS[] -> { id, title, sanskrit, intro, groups[] }
//        group      -> { title, source, note?, items[] }
//        item       -> { name, meaning?, how?, uses? }   (uses: string)

const head = {
  id: "head",
  title: "Head",
  sanskrit: "Shiro Bheda",
  intro:
    "Head movements set the mood around every hasta. Bharatanatyam classes learn the nine of the Abhinaya Darpana; the Natyashastra describes thirteen.",
  groups: [
    {
      title: "Nine head movements",
      source: "AD",
      items: [
        { name: "Sama", meaning: "Level", how: "Head held still, neither raised nor bent.", uses: "Beginning a dance, prayer, pride, indifference" },
        { name: "Udvahita", meaning: "Raised", how: "Head lifted up.", uses: "Flag, moon, sky, mountains, anything tall" },
        { name: "Adhomukha", meaning: "Face down", how: "Head bowed down.", uses: "Shame, sorrow, bowing, looking at the ground" },
        { name: "Alolita", meaning: "Rolling", how: "Head rolled in a circle.", uses: "Sleepiness, intoxication, fainting, loud laughter" },
        { name: "Dhuta", meaning: "Shaken", how: "Head turned from side to side.", uses: "Refusal, disbelief, surprise, looking sideways" },
        { name: "Kampita", meaning: "Nodding", how: "Head nodded up and down quickly.", uses: "Anger, 'stop!', questioning, calling, threatening" },
        { name: "Paravritta", meaning: "Turned away", how: "Face turned to one side.", uses: "Turning away, anger, shyness" },
        { name: "Utkshipta", meaning: "Tossed up", how: "Head turned to one side and lifted.", uses: "'Come here', lifting something, encouragement" },
        { name: "Parivahita", meaning: "Swaying", how: "Head swayed side to side like a whisk.", uses: "Approval, praise, delight, thinking" },
      ],
    },
    {
      title: "Thirteen head gestures",
      source: "NS VIII.17–36",
      items: [
        { name: "Akampita", how: "Moved slowly up and down.", uses: "Hinting, teaching, asking, giving an order" },
        { name: "Kampita", how: "Akampita done fast and repeatedly.", uses: "Anger, argument, asserting, threatening" },
        { name: "Dhuta", how: "Turned slowly side to side.", uses: "Unwillingness, sadness, forbidding" },
        { name: "Vidhuta", how: "Dhuta done fast.", uses: "Cold, terror, fever" },
        { name: "Parivahita", how: "Turned alternately to each side.", uses: "Surprise, joy, remembering, playfulness" },
        { name: "Udvahita", how: "Turned upwards once.", uses: "Pride, showing height, looking up" },
        { name: "Avadhuta", how: "Turned down once.", uses: "A message, invoking a deity, beckoning" },
        { name: "Anchita", how: "Neck slightly bent to one side.", uses: "Sickness, swooning, worry, sorrow" },
        { name: "Nihanchita", how: "Shoulders raised, neck bent to one side.", uses: "Pride, charm, playful or jealous anger" },
        { name: "Paravritta", how: "Face turned away.", uses: "Turning away, looking back" },
        { name: "Utkshipta", how: "Face slightly raised.", uses: "Lofty objects, divine weapons" },
        { name: "Adhogata", how: "Face looking down.", uses: "Shame, bowing, sorrow" },
        { name: "Parilolita", how: "Moved all around.", uses: "Fainting, intoxication, drowsiness" },
      ],
    },
  ],
};

const eyes = {
  id: "eyes",
  title: "Eyes",
  sanskrit: "Drishti Bheda",
  intro:
    "The eyes carry most of abhinaya. The Abhinaya Darpana teaches eight eye movements; the Natyashastra builds 36 glances from separate movements of the eyeballs, lids and brows.",
  groups: [
    {
      title: "Eight eye movements",
      source: "AD",
      items: [
        { name: "Sama", meaning: "Level", how: "Looking straight ahead without moving the eyes.", uses: "Beginning a dance, wonder, a deity's image, deep thought" },
        { name: "Alokita", meaning: "Seeing", how: "Eyes wide open, rolled in a full circle.", uses: "Seeing everything, a potter's wheel" },
        { name: "Sachi", meaning: "Sidelong", how: "Looking from the corner of the eyes without turning the head.", uses: "A hint, an arrow, remembering" },
        { name: "Pralokita", meaning: "Side to side", how: "Eyes moved from side to side.", uses: "Both sides, moving from place to place, foolishness" },
        { name: "Nimilita", meaning: "Half-closed", how: "Eyes half-closed.", uses: "Meditation, prayer, salutation" },
        { name: "Ullokita", meaning: "Looking up", how: "Eyes raised upward.", uses: "Temple tower, sky, moon, recalling the past" },
        { name: "Anuvritta", meaning: "Following", how: "Quick up-and-down glances.", uses: "Anger, calling friends" },
        { name: "Avalokita", meaning: "Looking down", how: "Eyes lowered.", uses: "Reading, reflection, one's own body or shadow" },
      ],
    },
    {
      title: "Glances for the eight rasas",
      source: "NS VIII.44–51",
      items: [
        { name: "Kanta", meaning: "Love (Shringara)", how: "Brows contracted, a sidelong look born of joy." },
        { name: "Hasya", meaning: "Comic", how: "Lids contract by turns, eyeballs moving and partly visible." },
        { name: "Karuna", meaning: "Pathos", how: "Upper lid lowered, eyeball still, gaze on the nose tip, tears." },
        { name: "Raudri", meaning: "Fury", how: "Eyeballs rough, red and raised; lids still; brows knitted." },
        { name: "Vira", meaning: "Heroic", how: "Bright, wide open, steady, eyeballs centred." },
        { name: "Bhayanaka", meaning: "Terror", how: "Lids drawn up and fixed, eyeballs gleaming and turned up." },
        { name: "Bibhatsa", meaning: "Disgust", how: "Eye corners nearly covered, eyeballs disturbed, lashes still." },
        { name: "Adbhuta", meaning: "Wonder", how: "Lashes curved at the ends, eyeballs raised, eyes widened." },
      ],
    },
    {
      title: "Glances for the eight dominant states",
      source: "NS VIII.53–60",
      items: [
        { name: "Snigdha", meaning: "Love", how: "Moderately open, sweet, eyeballs still, tears of joy." },
        { name: "Hrishta", meaning: "Mirth", how: "Moving, slightly bent, eyeballs partly hidden, blinking." },
        { name: "Dina", meaning: "Sorrow", how: "Lower lid slightly fallen, moving very slowly." },
        { name: "Kruddha", meaning: "Anger", how: "Lids fixed and drawn up, eyeballs fixed and raised, brows knitted." },
        { name: "Dripta", meaning: "Energy", how: "Steady, wide open, eyeballs motionless." },
        { name: "Bhayanvita", meaning: "Fear", how: "Wide open, eyeballs trembling away from the centre." },
        { name: "Jugupsita", meaning: "Disgust", how: "Lids contracted, eyeballs turning away from the object." },
        { name: "Vismita", meaning: "Astonishment", how: "Fully open, eyeballs turned up, lids motionless." },
      ],
    },
    {
      title: "Glances for transitory states",
      source: "NS VIII.62–93",
      items: [
        { name: "Shunya", meaning: "Vacant", uses: "Anxiety, motionlessness" },
        { name: "Malina", meaning: "Pale", uses: "Discouragement, change of colour" },
        { name: "Shranta", meaning: "Tired", uses: "Weariness, depression" },
        { name: "Lajjanvita", meaning: "Bashful", uses: "Shame" },
        { name: "Glana", meaning: "Languid", uses: "Sickness, weakness" },
        { name: "Shankita", meaning: "Apprehensive", uses: "Apprehension" },
        { name: "Vishanna", meaning: "Dejected", uses: "Despair" },
        { name: "Mukula", meaning: "Half-closed in pleasure", uses: "Sleep, dreaming, happiness" },
        { name: "Kunchita", meaning: "Contracted", uses: "Envy, something hard to see, eye pain" },
        { name: "Abhitapta", meaning: "Distressed", uses: "Discouragement, sudden hurt" },
        { name: "Jihma", meaning: "Crooked, sly", uses: "Envy, stupor, laziness" },
        { name: "Lalita", meaning: "Amorous", uses: "Contentment, joy" },
        { name: "Vitarkita", meaning: "Conjecturing", uses: "Recollection, deliberation" },
        { name: "Ardhamukula", meaning: "Half-bud", uses: "Joy from a sweet smell or touch" },
        { name: "Vibhranta", meaning: "Confused", uses: "Agitation, hurry" },
        { name: "Vipluta", meaning: "Disturbed", uses: "Inconstancy, madness, death" },
        { name: "Akekara", meaning: "Half-shut", uses: "Looking far away, separation" },
        { name: "Vikosha", meaning: "Full-blown", uses: "Waking, arrogance, assurance" },
        { name: "Trasta", meaning: "Frightened", uses: "Fright" },
        { name: "Madira", meaning: "Intoxicated", uses: "Intoxication (light, medium, heavy)" },
      ],
    },
    {
      title: "Eyeball movements",
      source: "NS VIII.95–101",
      items: [
        { name: "Bhramana", how: "Circling.", uses: "Heroic, furious" },
        { name: "Valana", how: "Moving obliquely.", uses: "Heroic, furious, terrible" },
        { name: "Patana", how: "Relaxed, dropping.", uses: "Pathos" },
        { name: "Chalana", how: "Trembling.", uses: "General" },
        { name: "Sampravesha", how: "Drawn in.", uses: "Comic, disgust" },
        { name: "Vivartana", how: "Sidelong (kataksha).", uses: "Love" },
        { name: "Samudvritta", how: "Raised.", uses: "Heroic, furious" },
        { name: "Nishkrama", how: "Pushed out, wide.", uses: "Terrible, wonder" },
        { name: "Prakrita", how: "Natural.", uses: "All other states" },
      ],
    },
    {
      title: "Eyelids",
      source: "NS VIII.108–115",
      items: [
        { name: "Unmesha", how: "Opening.", uses: "Anger" },
        { name: "Nimesha", how: "Closing.", uses: "Anger" },
        { name: "Prasrita", how: "Opened wide.", uses: "Wonder, joy, heroism" },
        { name: "Kunchita", how: "Contracted.", uses: "Something unpleasant; a scent, taste or touch" },
        { name: "Sama", how: "Natural.", uses: "Love" },
        { name: "Vivartita", how: "Raised.", uses: "Anger" },
        { name: "Sphurita", how: "Throbbing.", uses: "Jealousy" },
        { name: "Pihita", how: "Closed, at rest.", uses: "Dreaming, fainting, smoke, rain" },
        { name: "Vitadita", how: "Struck.", uses: "Injury" },
      ],
    },
    {
      title: "Eyebrows",
      source: "NS VIII.116–125",
      items: [
        { name: "Utkshepa", how: "Raised, together or one at a time.", uses: "One brow: anger, seeing, hearing. Both: surprise, joy, rage" },
        { name: "Patana", how: "Lowered.", uses: "Envy, disgust, smiling, smelling" },
        { name: "Bhrukuti", how: "Knitted at the root.", uses: "Anger, dazzling light" },
        { name: "Chatura", how: "Slightly moved and extended, pleasingly.", uses: "Love, playfulness, pleasant touch" },
        { name: "Kunchita", how: "Slightly bent, one or both.", uses: "Affection, pretended moods" },
        { name: "Rechita", how: "One brow raised gracefully.", uses: "Dance" },
        { name: "Sahaja", how: "Natural.", uses: "Neutral states" },
      ],
    },
  ],
};

const neck = {
  id: "neck",
  title: "Neck",
  sanskrit: "Griva Bheda",
  intro:
    "Neck movements give Bharatanatyam much of its grace. The Abhinaya Darpana teaches four; the Natyashastra lists nine and says the neck always follows the head.",
  groups: [
    {
      title: "Four neck movements",
      source: "AD",
      items: [
        { name: "Sundari", meaning: "Beautiful", how: "Neck glides horizontally from side to side.", uses: "Love, friendship, compassion, agreement" },
        { name: "Tirashchina", meaning: "Oblique", how: "Neck glides up and to the side on each side, like a snake.", uses: "A snake's movement" },
        { name: "Parivartita", meaning: "Turned", how: "Neck moves from side to side in a half-moon arc.", uses: "Love (shringara)" },
        { name: "Prakampita", meaning: "Trembling", how: "Neck moves forward and back like a pigeon's.", uses: "'You and I', a swing, a pigeon" },
      ],
    },
    {
      title: "Nine neck gestures",
      source: "NS VIII.166–173",
      items: [
        { name: "Sama", how: "Natural.", uses: "Meditation, chanting" },
        { name: "Nata", how: "Face bent down.", uses: "Putting on ornaments, arms around a neck" },
        { name: "Unnata", how: "Face turned up.", uses: "Looking up" },
        { name: "Tryasra", how: "Face turned sideways.", uses: "Carrying a load, sorrow" },
        { name: "Rechita", how: "Shaken or moved.", uses: "Feeling, churning, dance" },
        { name: "Kunchita", how: "Head bent down.", uses: "Bearing weight, protecting the neck" },
        { name: "Anchita", how: "Head turned back.", uses: "Arranging hair, looking very high" },
        { name: "Valita", how: "Face turned sideways.", uses: "Looking with the neck turned" },
        { name: "Vivritta", how: "Face to the front.", uses: "Returning to one's place" },
      ],
    },
  ],
};

const face = {
  id: "face",
  title: "Face",
  sanskrit: "Mukhaja Abhinaya",
  intro:
    "The Natyashastra gives the nose, cheeks, lips, chin and mouth their own movements, and says no gesture is charming without the right colour of the face.",
  groups: [
    {
      title: "Nose",
      source: "NS VIII.126–132",
      items: [
        { name: "Nata", how: "Nostrils held close.", uses: "Weeping softly" },
        { name: "Manda", how: "Nostrils at rest.", uses: "Discouragement, anxiety" },
        { name: "Vikrishta", how: "Nostrils flared.", uses: "Strong smells, anger, fear" },
        { name: "Socchvasa", how: "Drawing in air.", uses: "Sweet smells, deep breathing" },
        { name: "Vikunita", how: "Wrinkled.", uses: "Laughter, disgust, envy" },
        { name: "Svabhavika", how: "Natural.", uses: "Everything else" },
      ],
    },
    {
      title: "Cheeks",
      source: "NS VIII.132–137",
      items: [
        { name: "Kshama", how: "Sunken.", uses: "Sorrow" },
        { name: "Phulla", how: "Raised.", uses: "Joy" },
        { name: "Purna", how: "Puffed full.", uses: "Energy, arrogance" },
        { name: "Kampita", how: "Quivering.", uses: "Anger, joy" },
        { name: "Kunchita", how: "Drawn in.", uses: "Thrill of touch, cold, fear" },
        { name: "Sama", how: "Natural.", uses: "Everything else" },
      ],
    },
    {
      title: "Lower lip",
      source: "NS VIII.137–142",
      items: [
        { name: "Vivartana", how: "Narrowed.", uses: "Envy, pain, contempt" },
        { name: "Kampana", how: "Trembling.", uses: "Pain, cold, fear, anger" },
        { name: "Visarga", how: "Spread out.", uses: "Charm, painting the lips" },
        { name: "Viniguhana", how: "Drawn in.", uses: "Effort" },
        { name: "Sandashtaka", how: "Bitten.", uses: "Anger" },
        { name: "Samudgaka", how: "Pursed.", uses: "Pity, kissing, greeting" },
      ],
    },
    {
      title: "Chin",
      source: "NS VIII.143–149",
      items: [
        { name: "Kuttana", how: "Teeth grinding together.", uses: "Fear, cold, old age" },
        { name: "Khandana", how: "Lips meeting repeatedly.", uses: "Muttering prayers, speaking, eating" },
        { name: "Chinna", how: "Lips pressed tight.", uses: "Sickness, exertion, angry looks" },
        { name: "Chukkita", how: "Lips held wide apart.", uses: "Yawning" },
        { name: "Lehita", how: "Licking the lips.", uses: "Greed" },
        { name: "Sama", how: "Lips slightly parted.", uses: "Natural" },
        { name: "Dashta", how: "Lower lip bitten.", uses: "Angry effort" },
      ],
    },
    {
      title: "Mouth",
      source: "NS VIII.149–156",
      items: [
        { name: "Vidhuta", how: "Open obliquely.", uses: "Restraining, 'not so'" },
        { name: "Vinivritta", how: "Spread out.", uses: "Jealousy, contempt, shyness" },
        { name: "Nirbhugna", how: "Lowered.", uses: "Looking into depth" },
        { name: "Bhugna", how: "Slightly spread.", uses: "Shame, anxiety; natural to ascetics" },
        { name: "Vivrita", how: "Lips apart.", uses: "Laughter, sorrow, fear" },
        { name: "Udvahi", how: "Turned up.", uses: "Pride, 'go away', disregard" },
      ],
    },
    {
      title: "Colour of the face",
      source: "NS VIII.157–165",
      items: [
        { name: "Svabhavika", meaning: "Natural", uses: "Neutral moods" },
        { name: "Prasanna", meaning: "Bright", uses: "Wonder, laughter, love" },
        { name: "Rakta", meaning: "Reddened", uses: "Intoxication; heroic, furious, pathetic rasas" },
        { name: "Shyama", meaning: "Dark", uses: "Terrible and odious rasas" },
      ],
    },
  ],
};

const body = {
  id: "body",
  title: "Body",
  sanskrit: "Anga",
  intro:
    "Chapter X of the Natyashastra covers the chest, sides, belly, waist and legs. The feet lead: the shanks and thighs follow them.",
  groups: [
    {
      title: "Chest",
      source: "NS X.1–9",
      items: [
        { name: "Abhugna", how: "Lowered, back high, shoulders slightly bent.", uses: "Despair, sorrow, fear, shame" },
        { name: "Nirbhugna", how: "Stiff, back depressed, shoulders raised.", uses: "Surprise, asserting the truth, pride" },
        { name: "Prakampita", how: "Heaving up and down.", uses: "Laughter, weeping, panic" },
        { name: "Udvahita", how: "Raised.", uses: "Deep breathing, looking at something lofty" },
        { name: "Sama", how: "Natural, with good posture (saushthava).", uses: "Natural pose" },
      ],
    },
    {
      title: "Sides",
      source: "NS X.10–17",
      items: [
        { name: "Nata", how: "Waist and one side slightly bent.", uses: "Approaching someone" },
        { name: "Unnata", how: "The other side raised.", uses: "Moving backwards" },
        { name: "Prasarita", how: "Both sides stretched.", uses: "Joy" },
        { name: "Vivartita", how: "Lower back turned round.", uses: "Turning about" },
        { name: "Apasrita", how: "Returned from Vivartita.", uses: "Returning" },
      ],
    },
    {
      title: "Belly",
      source: "NS X.18–20",
      items: [
        { name: "Kshama", how: "Thin, drawn in.", uses: "Laughter, weeping, yawning" },
        { name: "Khalva", how: "Bent, hollow.", uses: "Sickness, fatigue, hunger" },
        { name: "Purna", how: "Full.", uses: "Breathing out, overeating" },
      ],
    },
    {
      title: "Waist",
      source: "NS X.21–26",
      items: [
        { name: "Chinna", how: "Turned aside at the middle.", uses: "Exercise, hurry, looking round" },
        { name: "Nivritta", how: "Turned back to the front.", uses: "Turning round" },
        { name: "Rechita", how: "Moved in all directions.", uses: "General movement" },
        { name: "Kampita", how: "Moved obliquely up and down.", uses: "Comic or lowly characters walking" },
        { name: "Udvahita", how: "Both sides raised slowly.", uses: "Heavy people, graceful movement" },
      ],
    },
    {
      title: "Thighs",
      source: "NS X.27–33",
      items: [
        { name: "Kampana", how: "Heels raised and lowered repeatedly.", uses: "Fearful movement" },
        { name: "Valana", how: "Knees drawn inwards.", uses: "Walking at ease" },
        { name: "Stambhana", how: "Held still.", uses: "Agitation, despair" },
        { name: "Udvartana", how: "Knee drawn in and moved.", uses: "Exercise, dance" },
        { name: "Vivartana", how: "Heels drawn inwards.", uses: "Turning round in a hurry" },
      ],
    },
    {
      title: "Shanks",
      source: "NS X.34–40",
      items: [
        { name: "Avartita", how: "Left foot turned right, right foot left.", uses: "The jester's walk" },
        { name: "Nata", how: "Knee bent.", uses: "Standing and sitting postures" },
        { name: "Kshipta", how: "Thrown out.", uses: "Exercise, dance" },
        { name: "Udvahita", how: "Raised.", uses: "Quick walking" },
        { name: "Parivritta", how: "Turned back.", uses: "Dance" },
      ],
    },
    {
      title: "Feet",
      source: "NS X.41–51",
      items: [
        { name: "Udghattita", how: "On the balls of the feet, then heels strike the ground.", uses: "Footwork at medium or fast speed" },
        { name: "Sama", how: "Placed naturally on even ground.", uses: "Natural standing" },
        { name: "Agratalasanchara", how: "Heel raised, big toe forward, other toes bent.", uses: "Kicking, striking the ground, walking on toes" },
        { name: "Anchita", how: "Heel down, front of the foot raised, toes spread.", uses: "Turning, spins (bhramari)" },
        { name: "Kunchita", how: "Heel raised, toes and arch bent down.", uses: "Stately turns" },
      ],
    },
  ],
};

const movement = {
  id: "movement",
  title: "Movement",
  sanskrit: "Chari, Karana, Mandala",
  intro:
    "Movement builds in layers: a chari is one foot's movement, a karana combines both feet with the hands, three karanas make a khanda, three or four khandas a mandala, and strings of karanas make an angahara.",
  groups: [
    {
      title: "Standing positions (sthanas) for men",
      source: "NS XI.50–71",
      items: [
        { name: "Vaishnava", how: "Feet two and a half talas apart, one foot turned out, knee bent.", uses: "Ordinary conversation on stage" },
        { name: "Samapada" },
        { name: "Vaishakha" },
        { name: "Mandala" },
        { name: "Alidha" },
        { name: "Pratyalidha" },
      ],
    },
    {
      title: "Earthly charis (16)",
      source: "NS XI.7–28",
      note: "Samapada, Sthitavarta, Shakatasya, Adhyardhika, Chashagati, Vichyava, Edakakridita, Baddha, Urudvritta, Addita, Utsyandita, Janita, Syandita, Apasyandita, Samotsarita-matalli, Matalli.",
      items: [],
    },
    {
      title: "Aerial charis (16)",
      source: "NS XI.10–49",
      note: "Atikranta, Apakranta, Parshvakranta, Urdhvajanu, Suchi, Nupurapadika, Dolapada, Akshipta, Aviddha, Udvritta, Vidyudbhranta, Alata, Bhujangatrasita, Harinapluta, Danda, Bhramari.",
      items: [],
    },
    {
      title: "Mandalas (20)",
      source: "NS XII",
      note: "Aerial: Atikranta, Vichitra, Lalitasanchara, Suchividdha, Dandapada, Vihrita, Alata, Vamaviddha, Lalita, Kranta. Earthly: Bhramara, Askandita, Avarta, Samotsarita, Edakakridita, Addita, Shakatasya, Adhyardha, Pishtakutta, Chashagata.",
      items: [],
    },
    {
      title: "The 108 karanas",
      source: "NS IV.31–55",
      note: "Each karana unites a foot position, a hand position and a body movement; all 108 are carved on the gopurams of the Chidambaram temple. The list opens: Talapushpaputa, Vartita, Valitoru, Apaviddha, Samanakha, Lina, Svastikarechita, Mandalasvastika, Nikuttaka, Ardhanikuttaka…",
      items: [],
    },
    {
      title: "The four hand karanas",
      source: "NS IX.205–211",
      items: [
        { name: "Aveshtita", how: "Fingers fold inward one after another, starting from the index." },
        { name: "Udveshtita", how: "Fingers open outward one after another, starting from the index." },
        { name: "Vyavartita", how: "Fingers fold inward starting from the little finger." },
        { name: "Parivartita", how: "Fingers open outward starting from the little finger." },
      ],
    },
    {
      title: "The four rechakas",
      source: "NS IV.247–252",
      items: [
        { name: "Pada rechaka", how: "Moving side to side with wavering feet." },
        { name: "Kati rechaka", how: "Raising, turning and drawing back the waist." },
        { name: "Hasta rechaka", how: "Raising, throwing out, turning and drawing back the hand." },
        { name: "Griva rechaka", how: "Raising, lowering and bending the neck sideways." },
      ],
    },
  ],
};

const rasa = {
  id: "rasa",
  title: "Rasa & Bhava",
  sanskrit: "Rasa, Bhava",
  intro:
    "Rasa is the flavour the audience tastes. It arises when causes (vibhava), visible reactions (anubhava) and passing feelings (vyabhichari bhava) combine around a dominant state (sthayi bhava). The Natyashastra counts eight rasas; Shanta was added by later writers.",
  groups: [
    {
      title: "The four kinds of abhinaya",
      source: "NS VI.23, VIII.9",
      items: [
        { name: "Angika", meaning: "Gesture", how: "Movements of the limbs, face and body." },
        { name: "Vachika", meaning: "Speech", how: "Words, song, intonation." },
        { name: "Aharya", meaning: "Costume", how: "Dress, jewellery, make-up, props." },
        { name: "Sattvika", meaning: "Temperament", how: "Involuntary signs of feeling, like tears or trembling." },
      ],
    },
    {
      title: "The eight rasas",
      source: "NS VI.15–45",
      items: [
        { name: "Shringara", meaning: "Love", how: "Dominant state: rati (love). Colour: light green. Deity: Vishnu." },
        { name: "Hasya", meaning: "Comic", how: "Dominant state: hasa (mirth). Colour: white. Deity: the Pramathas." },
        { name: "Karuna", meaning: "Pathos", how: "Dominant state: shoka (sorrow). Colour: ash grey. Deity: Yama." },
        { name: "Raudra", meaning: "Fury", how: "Dominant state: krodha (anger). Colour: red. Deity: Rudra." },
        { name: "Vira", meaning: "Heroic", how: "Dominant state: utsaha (energy). Colour: light orange. Deity: Indra." },
        { name: "Bhayanaka", meaning: "Terror", how: "Dominant state: bhaya (fear). Colour: black. Deity: Kala." },
        { name: "Bibhatsa", meaning: "Disgust", how: "Dominant state: jugupsa (disgust). Colour: blue. Deity: Mahakala." },
        { name: "Adbhuta", meaning: "Wonder", how: "Dominant state: vismaya (astonishment). Colour: yellow. Deity: Brahma." },
      ],
    },
    {
      title: "The 33 transitory states (vyabhichari bhava)",
      source: "NS VI.18–21",
      note: "Nirveda (discouragement), Glani (weakness), Shanka (apprehension), Asuya (envy), Mada (intoxication), Shrama (weariness), Alasya (laziness), Dainya (depression), Chinta (anxiety), Moha (distraction), Smriti (recollection), Dhriti (contentment), Vrida (shame), Chapalata (inconstancy), Harsha (joy), Avega (agitation), Jadata (stupor), Garva (arrogance), Vishada (despair), Autsukya (impatience), Nidra (sleep), Apasmara (epilepsy), Supta (dreaming), Vibodha (awakening), Amarsha (indignation), Avahittha (dissimulation), Ugrata (cruelty), Mati (assurance), Vyadhi (sickness), Unmada (madness), Marana (death), Trasa (fright), Vitarka (deliberation).",
      items: [],
    },
    {
      title: "The eight sattvika states",
      source: "NS VI.22",
      note: "Stambha (paralysis), Sveda (sweating), Romancha (hair standing on end), Svarabheda (change of voice), Vepathu (trembling), Vaivarnya (change of colour), Ashru (tears), Pralaya (fainting).",
      items: [],
    },
  ],
};

export const SECTIONS = [head, eyes, neck, face, body, movement, rasa];
