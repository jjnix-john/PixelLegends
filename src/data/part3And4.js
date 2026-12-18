export const PART3_ANALYSES = [
  {
    id: 'iliad',
    badge: 'WORK 01 · ANCIENT GREECE',
    title: 'The Iliad',
    author: 'Homer',
    tradition: 'Ancient Greece (Classical Greek / Oral Epic Tradition)',
    period: 'c. 8th Century BCE',
    accent: '#ea580c',
    image: '/images/art/analysis-iliad.png',
    lenses: ['Formalism (New Criticism)', 'Mythological / Archetypal Criticism'],
    background: {
      titleAndAuthor: 'The Iliad, traditionally attributed to Homer.',
      tradition: 'Ancient Greece (Classical Greek / Oral Epic Tradition).',
      historicalContext:
        'Composed around the 8th century BCE, the epic draws from oral traditions recounting the Bronze Age Trojan War (circa 12th century BCE). It reflects the values of Archaic Greek society, particularly the heroic code, which prioritized honor (timē), personal glory (kleos), hospitality (xenia), and divine intervention in human affairs.',
      summary:
        "Set during the final year of the ten-year siege of Troy, the narrative focuses on the rage of the Greek warrior Achilles after King Agamemnon seizes his war prize, Briseis. Achilles withdraws from battle, leading to catastrophic Greek losses. Only after the Trojan prince Hector kills Achilles' close companion, Patroclus, does Achilles return to the battlefield, slaying Hector and desecrating his body before finally relenting and returning the corpse to Hector's father, King Priam.",
    },
    elements: {
      characters: [
        {
          name: 'Achilles',
          desc: 'The greatest Greek warrior, characterized as proud, wrathful, and deeply loyal to his companions, driven by the choice between a long, obscure life and a short, glorious one.',
        },
        {
          name: 'Hector',
          desc: "Troy's noble defender, characterized by civic duty, family devotion, and tragic awareness of his city's impending doom.",
        },
        {
          name: 'Agamemnon',
          desc: 'Commander of the Greek forces, depicted as arrogant, insecure, and overly reliant on his royal authority.',
        },
      ],
      setting:
        'The plains outside the walled city of Troy and the nearby Greek coastal encampment during the ninth year of the Trojan War, alongside Mount Olympus where the gods observe and interfere.',
      plotStructure:
        "Structured into 24 books in dactylic hexameter, the plot avoids chronicling the entire war, instead utilizing in media res (starting in the middle of the action) to trace the arc of Achilles' wrath—from its ignition, through its destructive consequences, to its eventual resolution through shared grief.",
      conflicts: [
        {
          type: 'Internal Conflict',
          desc: "Achilles' struggle between his wounded pride and his duty to his fellow Greeks, and later between his consuming grief and his capacity for mercy.",
        },
        {
          type: 'External Conflict',
          desc: 'The clash between the Achaean (Greek) and Trojan armies, the personal dispute between Achilles and Agamemnon, and the cosmic meddling of rival Olympian deities.',
        },
      ],
      theme:
        'The destructive nature of unchecked pride and wrath, the inevitability of mortality, the pursuit of immortal glory versus domestic peace, and the unifying power of human compassion in the face of shared suffering.',
      pointOfView:
        'Third-person omniscient narrator, invoking the Muse to recount events across both the mortal battlefield and the divine realm of Mount Olympus.',
    },
    aesthetics: {
      style:
        'Elevated, formal, and rhythmic, rooted in oral-formulaic composition. Homer employs repetitive epithets (such as "swift-footed Achilles" and "Hector, breaker of horses") and type-scenes (arming for battle, feasting) to aid oral recitation and lend ceremonial weight.',
      imagerySymbolism:
        'Vivid visual and auditory imagery dominates the battle scenes, contrasting the gleam of bronze armor with the visceral reality of wounds and dust. The Shield of Achilles (Book 18) acts as a central symbol, depicting a microcosm of human existence—cities at peace and at war, harvests, and dancing—reminding the audience of the broader life outside the battlefield.',
      toneMood:
        'The tone is solemn, grand, and deeply tragic, yet empathetic toward both sides. The mood shifts from tense and claustrophobic during debates to ferocious during combat, culminating in a mournful, cathartic stillness during the final funeral rites.',
      devices:
        "Extensive use of epic similes (extended comparisons comparing warriors to lions, wildfires, or mountain torrents), dramatic irony (the audience knows Troy will fall and Achilles will die young), and foreshadowing (Hector's farewell to his wife Andromache and son Astyanax).",
      passages: [
        {
          title: 'The Opening Invocation (Book 1)',
          text: "The narrator asks the Muse to sing of Achilles' destructive anger and its fatal toll on the Greeks, immediately establishing that the epic's true subject is not military conquest, but the human cost of pride.",
        },
        {
          title: "Priam's Supplication to Achilles (Book 24)",
          text: 'When King Priam kisses the hands of the man who killed his son and asks Achilles to remember his own aging father, both men weep together. This moment reveals that empathy and shared mortality can transcend even the bitterest hatred.',
        },
      ],
    },
    critical: {
      approaches: [
        {
          name: 'Formalism (New Criticism)',
          desc: "Examines the structural symmetry of the 24 books—such as how Book 1 begins with a father (Chryses) pleading for his child and being rejected, while Book 24 ends with a father (Priam) pleading for his child's body and being accepted. This ring composition underscores Achilles' moral transformation.",
        },
        {
          name: 'Mythological / Archetypal Criticism',
          desc: 'Views Achilles as the archetypal tragic hero whose greatest strength (unmatched martial prowess and fierce pride) is tied to his fatal vulnerability, while the journey from rage to reconciliation mirrors the universal human confrontation with death and grief.',
        },
      ],
      message:
        'Homer elevates both victors and vanquished to equal moral stature, suggesting that war strips away humanity unless tempered by compassion. As a foundational text of Western literature, The Iliad set the standard for epic storytelling and psychological depth in character development.',
    },
    cultural: {
      reflection:
        'The text preserves the aristocratic warrior ethos of ancient Greece, where social status depended on public recognition, tangible spoils of war, and adherence to sacred customs like guest-friendship and proper burial rites.',
      beliefs:
        'Polytheistic fatalism shapes the narrative; humans possess free will in how they meet their fate, yet their ultimate destinies are bound by cosmic order (moira) and the whims of anthropomorphic gods. Society is strictly patriarchal, with women largely relegated to domestic roles or treated as prizes of war.',
      crossCultural:
        "Modern readers from egalitarian or pacifist cultures often view Agamemnon's and Achilles' quarrel over war captives as petty or callous, rather than a legitimate defense of aristocratic honor. Similarly, contemporary audiences may see the gods' interference as diminishing human accountability, whereas ancient Greeks saw divine influence as an explanation for sudden bursts of courage or folly.",
    },
    evaluation: {
      meaningful:
        'Despite its ancient origins and mythic scale, the epic refuses to glorify war blindly, consistently pausing to mourn individual soldiers and highlight the grief of widows and parents.',
      lessons:
        'Unchecked ego and refusal to compromise can bring ruin to an entire community, while genuine reconciliation requires stepping outside personal grievance to recognize the humanity of an adversary.',
      relatable:
        "Modern readers continue to connect with Achilles' intense grief over losing a close friend, Hector's struggle to balance public duty with love for his family, and the universal fear of being forgotten after death.",
    },
  },
  {
    id: 'amontillado',
    badge: 'WORK 02 · AMERICAN GOTHIC',
    title: '"The Cask of Amontillado"',
    author: 'Edgar Allan Poe',
    tradition: 'United States (American Romanticism / Dark Romanticism & Gothic Fiction)',
    period: 'Published November 1846',
    accent: '#be123c',
    image: '/images/art/analysis-amontillado.png',
    lenses: ['Psychoanalytic Criticism', 'Deconstruction / Unreliable Narrator Analysis'],
    background: {
      titleAndAuthor: '"The Cask of Amontillado," by Edgar Allan Poe.',
      tradition: 'United States (American Romanticism / Dark Romanticism and Gothic Fiction).',
      historicalContext:
        "Published in November 1846 during the height of the American Romantic movement, the story reflects Poe's fascination with psychological terror, the macabre, and aristocratic European decay. In mid-19th-century America, fears of premature burial, secret societies (such as the Freemasons, referenced in the story), and the darker impulses of the human mind were prominent cultural anxieties.",
      summary:
        'The narrator, Montresor, vows revenge against his acquaintance, Fortunato, for an unspecified insult. During the chaos of the Italian carnival season, Montresor lures a drunken Fortunato into the damp, bone-lined catacombs beneath his palazzo under the pretext of tasting a rare cask of Amontillado sherry. Once inside a deep subterranean recess, Montresor chains Fortunato to the granite wall and bricks him up alive.',
    },
    elements: {
      characters: [
        {
          name: 'Montresor',
          desc: 'Cold, calculating, manipulative, and deeply unreliable. His aristocratic pride masks a pathological obsession with executing a "perfect" crime without personal risk.',
        },
        {
          name: 'Fortunato',
          desc: "Vain, gullible, and arrogant regarding his wine connoisseurship. His pride and intoxication blind him to Montresor's obvious hostility.",
        },
      ],
      setting:
        'An unnamed Italian city during the lively evening of Carnival, quickly descending into the cold, nitre-encrusted subterranean catacombs of the Montresor family palace.',
      plotStructure:
        "A tightly constructed linear confession narrated fifty years after the crime. The plot follows a steady downward physical and psychological descent—from the festive streets above into the depths of the earth—mirroring Fortunato's march toward death.",
      conflicts: [
        {
          type: 'External Conflict',
          desc: "Montresor's covert, lethal plot against an unsuspecting Fortunato.",
        },
        {
          type: 'Internal Conflict',
          desc: "Montresor's psychological need to justify his murder as an act of aristocratic justice, contrasted with the subtle ambiguity of whether his fifty-year-later confession reveals lingering guilt.",
        },
      ],
      theme:
        'The corrosive nature of unchecked vengeance, the blindness caused by vanity and pride, and the capacity of the human mind to rationalize cruelty.',
      pointOfView:
        "First-person narration by Montresor, creating an intimate yet unsettling perspective where the reader must look past the narrator's rationalizations to uncover the truth.",
    },
    aesthetics: {
      style:
        "Formal, precise, and chillingly restrained. Poe uses calculated phrasing, French and Latin expressions, and dark humor to contrast Montresor's polite exterior with his murderous intent.",
      imagerySymbolism:
        "Imagery: Sensory details of dampness, encrusted white nitre (potassium nitrate) on the walls, flickering torchlight, the jingling of bells on Fortunato's jester cap, and the clinking of a mason's trowel. Symbolism: Fortunato's motley jester costume symbolizes his foolishness; the Montresor family coat of arms (a golden foot crushing a serpent whose fangs are embedded in the heel) symbolizes mutual destruction through revenge; the Amontillado symbolizes the fatal lure of vanity.",
      toneMood:
        'The tone is detached, smug, and ironic, while the mood is claustrophobic, eerie, and suspenseful.',
      devices:
        'Masterful use of verbal irony (Montresor repeatedly expressing concern for Fortunato\'s cough and health while leading him to his death), dramatic irony (the reader recognizes the trap long before Fortunato does), and foreshadowing (the pun on being a "mason" while carrying a hidden trowel).',
      passages: [
        {
          title: "Montresor's Rules of Revenge (Opening Paragraph)",
          text: 'Montresor states that a wrong is unredressed if retribution overtakes the avenger, or if the avenger fails to make himself felt as such to the wrongdoer. This establishes his cold, methodical philosophy, showing that his goal is not merely killing Fortunato, but ensuring Fortunato knows who is destroying him.',
        },
        {
          title: 'The Final Latin Benediction ("In pace requiescat!")',
          text: 'Spoken fifty years after sealing the wall, this closing phrase ("May he rest in peace") carries biting irony—either serving as a final, unrepentant mockery of his victim or hinting that Montresor himself has found no peace after half a century.',
        },
      ],
    },
    critical: {
      approaches: [
        {
          name: 'Psychoanalytic Criticism',
          desc: "Focuses on Montresor's repressed psyche and projection. Because Montresor never specifies the \"thousand injuries\" or the \"insult\" Fortunato committed, the grievance appears exaggerated or imagined—a projection of Montresor's own declining aristocratic status onto the wealthy, socially respected Fortunato. His confession fifty years later suggests an unresolved subconscious need to unburden himself.",
        },
        {
          name: 'Deconstruction / Unreliable Narrator Analysis',
          desc: "Challenges Montresor's claim of total control and unpunished success. The cracks in his narrative—such as his admission that his heart grew sick (which he blames on the dampness of the catacombs)—subvert his image as an unfeeling mastermind, exposing the fragility of his self-justification.",
        },
      ],
      message:
        'Poe illustrates how obsession and wounded pride can erode human morality, turning a person into a monster who mistakes cruelty for honor. The story remains a benchmark of Gothic psychological horror and Poe\'s "unity of effect," where every detail contributes to a single emotional impression.',
    },
    cultural: {
      reflection:
        'Written during a period of rapid industrialization and social mobility in 19th-century America, the story uses a decaying Old World European setting to explore anxieties about lost aristocratic power, secret organizations, and irrational impulses lurking beneath civilized manners.',
      beliefs:
        'Reflects Catholic funerary traditions (family catacombs), the inversion of social norms during Carnival, and the historical tension between hereditary nobility (Montresor) and newly wealthy elites (Fortunato).',
      crossCultural:
        'Readers from cultures with strong historical traditions of family honor codes or blood feuds might recognize Montresor\'s invocation of his family motto (Nemo me impune lacessit—"No one provokes me with impunity") as a perversion of traditional honor systems. Conversely, readers from modern legalistic societies often focus immediately on the absence of motive and view Montresor strictly through the lens of clinical psychopathy rather than distorted aristocracy.',
    },
    evaluation: {
      meaningful:
        'Rather than relying on supernatural monsters, Poe locates true horror inside the ordinary human capacity for deceit, grudge-holding, and self-delusion.',
      lessons:
        'Harboring unspoken resentment can consume a person from within, while excessive pride and vanity make individuals easily manipulated by flattery.',
      relatable:
        'Readers readily recognize how easily people can be blinded by their own egos (like Fortunato) and how destructive quiet, festering resentment can become when left unchecked.',
    },
  },
];

export const PART4_ADAPTATION = {
  title: 'The Same Sun',
  subtitle: 'A poem in five voices, after José García Villa\'s "Footnote to Youth"',
  optionType: 'Option D · Poetry / Literary Transformation & Oral Recital',
  originalTitle: '"Footnote to Youth"',
  originalAuthor:
    'José García Villa (1908–1997), Filipino poet and short-story writer, named National Artist for Literature in 1973',
  heroImage: '/images/art/adaptation-same-sun.png',
  voiceCast: [
    { member: 'Elton', fullName: 'John Elton Geromo', memberId: 'elton', role: 'Young Dodong / Blas', color: '#f59e0b', firstStanza: 'I' },
    { member: 'Miggy', fullName: 'Francis Miguel Diano', memberId: 'miggy', role: 'The Father', color: '#64748b', firstStanza: 'II' },
    { member: 'Aaron', fullName: 'Aaron Cumahig', memberId: 'aaron', role: 'Teang', color: '#ec4899', firstStanza: 'III' },
    { member: 'Argee', fullName: 'Argee Boy Paquibot', memberId: 'argee', role: 'Dodong, Older', color: '#d97706', firstStanza: 'IV' },
    { member: 'Jaycee', fullName: 'Jaycee Kent Cabansag', memberId: 'jaycee', role: 'Dodong, the Father Now', color: '#a855f7', firstStanza: 'VI' },
  ],
  audioProduction: {
    src: '/audio/the-same-sun-master.mp3',
    totalDuration: 207.19,
    notes: 'AI-narrated title & closing chorus bookends + all five Pixel Legends members loudness-matched (-16 LUFS) with a custom sunset acoustic guitar & twilight ambience mix.',
    segments: {
      title: { start: 2.2, end: 8.42, label: 'Title (AI Narrator)', voiceActor: 'AI VOICE', memberId: null },
      I: { start: 9.92, end: 32.13, label: 'I. Dodong, Seventeen', voiceActor: 'ELTON', memberId: 'elton' },
      II: { start: 33.53, end: 62.71, label: 'II. The Father', voiceActor: 'MIGGY', memberId: 'miggy' },
      III: { start: 64.21, end: 97.22, label: 'III. Teang', voiceActor: 'AARON', memberId: 'aaron' },
      IV: { start: 98.72, end: 119.87, label: 'IV. Dodong, Older', voiceActor: 'ARGEE', memberId: 'argee' },
      V: { start: 121.57, end: 144.84, label: 'V. Blas', voiceActor: 'ELTON', memberId: 'elton' },
      VI: { start: 146.24, end: 172.33, label: 'VI. Dodong, the Father Now', voiceActor: 'JAYCEE', memberId: 'jaycee' },
      VII: { start: 173.93, end: 202.69, label: 'VII. Chorus', voiceActor: 'ALL', memberId: 'all' },
    },
    chorusLines: [
      { key: 'c1', speaker: 'JAYCEE', memberId: 'jaycee', color: '#f43f5e', start: 173.93, end: 175.43, lines: ['Youth is a footnote,'] },
      { key: 'c2', speaker: 'ARGEE', memberId: 'argee', color: '#f59e0b', start: 175.73, end: 178.53, lines: ['small print at the bottom of a long life,'] },
      { key: 'c3', speaker: 'AARON', memberId: 'aaron', color: '#38bdf8', start: 178.78, end: 180.52, lines: ['read too quickly,'] },
      { key: 'c4', speaker: 'MIGGY', memberId: 'miggy', color: '#10b981', start: 180.8, end: 183.91, lines: ['understood too late.'] },
      { key: 'c5', speaker: 'ELTON', memberId: 'elton', color: '#a855f7', start: 184.56, end: 190.19, lines: ['Now, says the young heart. Love must win now.'] },
      { key: 'c6', speaker: 'MIGGY', memberId: 'miggy', color: '#10b981', start: 190.64, end: 194.63, lines: ['And afterwards? asks the tired one.'] },
      {
        key: 'all',
        speaker: 'ALL (AI NARRATOR)',
        memberId: null,
        color: '#f59e0b',
        start: 195.33,
        end: 202.69,
        lines: [
          'The field does not answer.',
          'It only waits for the next boy',
          'with mud on his hands',
          'and a name on his lips.',
        ],
      },
    ],
  },
  stanzas: [
    {
      id: 'I',
      roman: 'I',
      heading: 'Dodong, Seventeen',
      speaker: 'DODONG',
      voiceActor: 'ELTON',
      memberId: 'elton',
      speakerColor: '#f59e0b',
      mirrorPair: 'V',
      mirrorLabel: 'MIRRORS PART V (BLAS)',
      lines: [
        'The sun goes down the color of a ripe mango',
        'over the field I have plowed since morning.',
        'My hands smell of mud and carabao,',
        'but tonight I will finally say it:',
        'I want to marry Teang.',
        'Seventeen is old enough to be a man.',
        'I say it to the dark on the way home,',
        'and the dark does not argue.',
      ],
    },
    {
      id: 'II',
      roman: 'II',
      heading: 'The Father',
      speaker: 'FATHER',
      voiceActor: 'MIGGY',
      memberId: 'miggy',
      speakerColor: '#64748b',
      mirrorPair: 'VI',
      mirrorLabel: 'MIRRORS PART VI (DODONG, THE FATHER NOW)',
      lines: [
        'My son says her name',
        "the way I once said his mother's,",
        'like a door he thinks opens only one way.',
        'I could tell him about the lean years,',
        'the rice that is never enough,',
        'the nights a man lies awake counting mouths.',
        'I open my mouth.',
        'Out comes nothing but my own youth,',
        'and I swallow it.',
        '"If that is what you want," I tell him.',
        'Silence is easier than a lesson.',
      ],
    },
    {
      id: 'III',
      roman: 'III',
      heading: 'Teang',
      speaker: 'TEANG',
      voiceActor: 'AARON',
      memberId: 'aaron',
      speakerColor: '#ec4899',
      mirrorPair: null,
      mirrorLabel: 'UNSPOKEN VOICE RESTORED',
      lines: [
        'They said a wife is a blessing to a house.',
        'No one said the house would keep growing',
        'while I kept growing smaller.',
        'One child, then another, then another,',
        'each one beautiful, each one heavier,',
        'until my body was a field',
        'plowed every season and never left to rest.',
        'Some nights I ask the ceiling',
        'who I would have been',
        'if I had waited one more year.',
        'The ceiling answers more than my husband does.',
      ],
    },
    {
      id: 'IV',
      roman: 'IV',
      heading: 'Dodong, Older',
      speaker: 'DODONG',
      voiceActor: 'ARGEE',
      memberId: 'argee',
      speakerColor: '#d97706',
      mirrorPair: null,
      mirrorLabel: 'THE WEIGHT OF YEARS',
      lines: [
        'The night my first son was born,',
        'I waited outside like a stranger.',
        'When they put him in my arms,',
        'I did not feel like a father.',
        'I felt like a boy holding something',
        'that would never stop needing.',
        'Now my back bends like the plow handle,',
        'my palms are cracked like paddies in March,',
        'and "seventeen" is a word',
        'I cannot say without tasting dust.',
      ],
    },
    {
      id: 'V',
      roman: 'V',
      heading: 'Blas',
      speaker: 'BLAS',
      voiceActor: 'ELTON',
      memberId: 'elton',
      speakerColor: '#38bdf8',
      mirrorPair: 'I',
      mirrorLabel: 'MIRRORS PART I (DODONG, 17)',
      lines: [
        'The sun goes down the color of a ripe mango',
        'over the field my father has plowed since morning.',
        'My hands smell of mud and carabao,',
        'but tonight I will finally say it:',
        'I want to marry Tona.',
        'Eighteen is old enough to be a man.',
        'I say it to the dark on the way home,',
        'and the dark does not argue.',
      ],
    },
    {
      id: 'VI',
      roman: 'VI',
      heading: 'Dodong, the Father Now',
      speaker: 'DODONG',
      voiceActor: 'JAYCEE',
      memberId: 'jaycee',
      speakerColor: '#a855f7',
      mirrorPair: 'II',
      mirrorLabel: 'MIRRORS PART II (THE FATHER)',
      lines: [
        'My son says her name',
        "the way I once said his mother's,",
        'like a door he thinks opens only one way.',
        'Now I know everything my father knew.',
        'One sentence could save him.',
        'I open my mouth.',
        'Out comes nothing but my own youth,',
        'and I swallow it.',
        '"If that is what you want," I tell him,',
        'and I pity him,',
        'and the same sun goes down on both of us.',
      ],
    },
    {
      id: 'VII',
      roman: 'VII',
      heading: 'Chorus',
      speaker: 'ALL',
      voiceActor: 'ALL',
      memberId: 'all',
      speakerColor: '#10b981',
      mirrorPair: null,
      mirrorLabel: 'CLOSING CHORUS',
      lines: [
        'Youth is a footnote,',
        'small print at the bottom of a long life,',
        'read too quickly,',
        'understood too late.',
        'Now, says the young heart. Love must win now.',
        'And afterwards? asks the tired one.',
        'The field does not answer.',
        'It only waits for the next boy',
        'with mud on his hands',
        'and a name on his lips.',
      ],
    },
  ],
  summary:
    "Dodong, a 17-year-old farm boy, tells his father that he wants to marry Teang. His father is reluctant but does not stop him. Married life soon becomes hard: Teang bears child after child, the family stays poor, and both of them grow tired and old before their time. Years later, Dodong's eldest son, Blas, comes to him wanting to marry young too. Dodong sees his own mistake about to repeat, but like his father, he does not forbid it. The story ends with Dodong's pity for youth, which rushes into love without knowing what comes afterwards.",
  culturalBackground: [
    {
      label: 'Time and place',
      text: 'A rural farming village in the Philippines during the American colonial period. Families lived off small plots of land, and children were expected to help in the fields.',
    },
    {
      label: 'Early marriage',
      text: 'Marrying young was common in rural communities, where adulthood came early and schooling often ended young.',
    },
    {
      label: 'Religion and large families',
      text: 'Catholic teaching discouraged birth control, so couples often had many children, which made poverty harder to escape.',
    },
    {
      label: 'Family values',
      text: "Respect for parents and close family ties (utang na loob, pakikisama) shaped how decisions were made. Parents and children often avoided open conflict, which helps explain the father's silence.",
    },
    {
      label: 'The author',
      text: 'Villa wrote in English during the early years of Philippine literature in English. The title calls youth a "footnote": a small note at the bottom of the page that is easy to skip, yet shapes how the whole page is read.',
    },
  ],
  concept:
    'Our poem, "The Same Sun," retells "Footnote to Youth" through the voices of the people inside it. Villa tells the story through a narrator who follows mostly Dodong. We let Dodong, his father, Teang, and Blas each speak for themselves. The poem is circular: the stanza where Blas announces his wedding repeats Dodong\'s opening stanza almost word for word, and the father\'s silence is repeated too. The shape of the poem becomes the story\'s message: the cycle repeats.',
  objectives: [
    'Preserve the central message: Youth rushes into love and adulthood, and the consequences last a lifetime.',
    "Give silent characters a voice: In the story, Teang's suffering and the father's thoughts are mostly unspoken. The poem lets them speak, so the reader sees the cost from every side.",
    'Make the cycle visible: Through mirrored stanzas that repeat almost word for word from one generation to the next.',
    "Offer a reinterpretation: The father's silence is read as a failure of responsibility, not only as respect for his son's choice.",
    'Show appreciation of language: Through imagery from Filipino farm life: the carabao, the plow, rice that is never enough, cracked paddies.',
  ],
  changesTable: [
    {
      original: 'Prose short story',
      ours: 'Seven-part poem',
      why: 'The assignment asks for a new form; poetry lets us compress years of life into a few strong images.',
    },
    {
      original: "A narrator follows Dodong's point of view",
      ours: 'Four characters speak for themselves, plus a chorus',
      why: "Teang's suffering and the father's reasons are mostly unspoken in the story. Giving them voices shows the cost of early marriage from every side.",
    },
    {
      original: 'Events told in order across many years',
      ours: 'Paired, mirrored stanzas (I with V, II with VI)',
      why: 'Repetition lets the reader see and hear the cycle, not just understand it.',
    },
    {
      original: "The father's reaction is brief and reluctant",
      ours: 'The father explains why he stays silent, then stays silent anyway',
      why: "We reinterpret the silence as a failure of responsibility, not only respect for his son's choice.",
    },
    {
      original: "Dodong's pity comes as an inner reflection",
      ours: 'His pity is spoken aloud, and the chorus turns it into a question: "And afterwards?"',
      why: "Speaking the pity aloud makes it the poem's turning point.",
    },
    {
      original: 'Few specific images of farm life',
      ours: 'New images: the ripe-mango sunset, the carabao, the plow handle, paddies cracked in March',
      why: 'These keep the poem rooted in the original Filipino rural setting.',
    },
  ],
  themesTable: [
    {
      theme: 'The impatience of youth',
      original: 'Dodong rushes to marry, believing it makes him a man',
      ours: '"Seventeen is old enough to be a man" in Part I, repeated by Blas in Part V',
      status: 'Preserved',
    },
    {
      theme: 'Consequences of early marriage',
      original: 'Poverty, many children, early ageing',
      ours: 'Teang\'s "field plowed every season"; Dodong\'s bent back and cracked palms',
      status: 'Preserved, with sharper imagery',
    },
    {
      theme: 'The cycle across generations',
      original: "Blas repeats his father's choice",
      ours: 'Mirrored stanzas (I with V, II with VI)',
      status: 'Preserved, made visible through structure',
    },
    {
      theme: "The parent's role",
      original: 'The father reluctantly allows the marriage',
      ours: 'The father knows the danger and chooses silence; "Silence is easier than a lesson"',
      status: 'Reinterpreted: silence as a failure of guidance',
    },
    {
      theme: "The woman's cost",
      original: "Teang's suffering is shown mostly through Dodong's eyes",
      ours: 'Teang speaks for herself and asks who she would have been',
      status: "Reinterpreted: the woman's point of view is placed at the centre",
    },
    {
      theme: 'Pity for youth',
      original: "Dodong's closing pity for the young",
      ours: 'The chorus: "Youth is a footnote ... read too quickly, understood too late"',
      status: 'Preserved, and connected to the title',
    },
  ],
  responsibilities: [
    { member: 'Jaycee Kent Cabansag', role: 'Group leader; poem drafting and final editing' },
    { member: 'Argee Boy Paquibot', role: 'Summary and cultural background; Works Cited' },
    { member: 'John Elton Geromo', role: 'Creative concept and adaptation objectives' },
    { member: 'Aaron Cumahig', role: 'Changes and themes tables' },
    { member: 'Francis Miguel Diano', role: 'Process documentation; compiling the final document' },
  ],
  processDocs: [
    {
      title: 'Discord Group Planning & Brainstorming Call',
      caption: 'All five Pixel Legends members collaborating live on Discord to plan the portfolio structure, divide literary roles, and draft "The Same Sun."',
      image: '/images/group-meeting.png',
    },
    {
      title: 'Collaborative Google Docs Shared Workspace',
      caption: 'Our shared Google Docs repository with organized individual tabs, Main Doc, Checklist, Appendices, and peer review drafts.',
      image: '/images/group-document.png',
    },
  ],
};
