import { useState, useRef, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
//  BACK-END DATA  (edit desc / traits / tags / powers here — read-only in UI)
// ═══════════════════════════════════════════════════════════════════════════════

const ORIGINS = [
  { label:"Alien", desc:"You hail from beyond Earth — a world with different physics, biology, and culture.", tags:["Alien Heritage","Extreme Appearance"], traits:[], powers:[] },
  { label:"Alien: Kree", desc:"You are Kree — a militaristic alien race. Blue-skinned variants are common.", tags:["Alien Heritage","Extreme Appearance"], traits:["Breathe Different","Enhanced Physique"], powers:[] },
  { label:"Alien: Shi'ar", desc:"You are Shi'ar — a proud, avian-descended galactic empire.", tags:["Alien Heritage","Extreme Appearance"], traits:["Enhanced Physique"], powers:[] },
  { label:"Alien: Skrull", desc:"You are Skrull — a shape-shifting alien race with a long history with Earth.", tags:["Alien Heritage","Extreme Appearance"], traits:[], powers:["Disguise","Extended Reach","Flexible Bones","Shapeshift","Slip Free"] },
  { label:"Atlantean", desc:"You are from Atlantis — born for the depths, stronger in water, able to breathe beneath the waves.", tags:["Amphibious","Extreme Appearance"], traits:["Breathe Different","Enhanced Physique"], powers:["Heightened Senses","Speed Swim"] },
  { label:"Deviant", desc:"You are a Deviant — the chaotic counterpart to the Eternals, created by the Celestials.", tags:["Extreme Appearance","Hunted"], traits:[], powers:[] },
  { label:"Eternal", desc:"You are an Eternal — a near-immortal race created by the Celestials to protect Earth.", tags:["Eternally Immortal","Mahd Wy'ry"], traits:[], powers:[] },
  { label:"High Tech", desc:"Your abilities come from technology. Strip it away and you're human — but with it, unstoppable.", tags:[], traits:["Tech Reliance"], powers:[] },
  { label:"High Tech: Android", desc:"You are a constructed artificial being — synthetic human, robot, or emergent AI.", tags:["A.I.","Extreme Appearance"], traits:["Tech Reliance"], powers:[] },
  { label:"High Tech: Battle Suit", desc:"Your power is a powered armor system — tech, alien salvage, or custom-built genius.", tags:["Extreme Appearance"], traits:["Tech Reliance"], powers:[] },
  { label:"High Tech: Cybernetics", desc:"Your body has been enhanced or replaced with mechanical components.", tags:["Extreme Appearance"], traits:["Tech Reliance"], powers:[] },
  { label:"High Tech: Pym Particles", desc:"You harness Pym Particles to grow or shrink at will.", tags:[], traits:["Tech Reliance"], powers:["Grow","Shrink"] },
  { label:"Inhuman", desc:"Terrigen Mist exposure triggered your Terrigenesis, unlocking a unique power.", tags:["Inhuman Genes"], traits:[], powers:[] },
  { label:"Magic", desc:"Your power comes from arcane forces — learned, inherited, or granted.", tags:["Allspeak","Supernatural"], traits:[], powers:[] },
  { label:"Magic: Chaos Magic", desc:"You wield Chaos Magic — the most unpredictable and powerful form of sorcery.", tags:["Allspeak","Chaotic","Supernatural"], traits:[], powers:[] },
  { label:"Magic: Demonic", desc:"Your magic is drawn from infernal sources — demonic pacts, cursed bloodlines.", tags:["Allspeak","Cursed","Supernatural"], traits:[], powers:[] },
  { label:"Magic: Sorcery", desc:"You practice formal sorcery — the disciplined study of mystical forces.", tags:["Allspeak","Sorcerous","Supernatural"], traits:[], powers:[] },
  { label:"Monstrous", desc:"You are monstrous in nature — not merely in appearance, but in what you are.", tags:[], traits:["Monster"], powers:[] },
  { label:"Monstrous: Vampire", desc:"You are undead — sustained by blood. Ancient power is yours, but so are ancient weaknesses. Cannot choose other powers unless you have another origin.", tags:["Alternate Forms: Bat/Mist/Wolf","Deceased","Imageless"], traits:["Anathema: Garlic/Holy Symbols/Sunshine","Bloodthirsty","Monster","Weaknesses: Silver/Wood"], powers:["Animal Communication: Bats/Rodents","Command","Healing Factor","Leech Life","Mighty 1","Sturdy 2","Telepathic Link"] },
  { label:"Monstrous: Werewolf", desc:"You carry the curse of lycanthropy — a beast within that emerges under the moon. Cannot choose other powers unless you have another origin.", tags:["Alternate Form: Werewolf/Wolf","Extreme Appearance","Lunar Transformation"], traits:["Berserker","Monster","Weakness: Silver"], powers:["Evasion","Healing Factor","Heightened Senses","Mighty 1","Sturdy 2"] },
  { label:"Mutant", desc:"Born with the X-gene, your powers manifested naturally — often traumatically.", tags:["Hounded","Krakoan","X-Gene"], traits:[], powers:[] },
  { label:"Mythic", desc:"You are a being from myth — a god, demigod, or mythological creature.", tags:["Supernatural"], traits:[], powers:[] },
  { label:"Mythic: Asgardian", desc:"You hail from Asgard — the realm of Norse gods. You carry the strength of the Aesir.", tags:["Supernatural","Worshipped"], traits:["God Heritage","Enhanced Physique"], powers:[] },
  { label:"Mythic: Olympian", desc:"You are of Olympus — the realm of Greek gods. Divine heritage and immortal power.", tags:["Supernatural","Worshipped"], traits:["God Heritage","Enhanced Physique"], powers:[] },
  { label:"Special Training", desc:"No powers — just relentless training and iron will. Power sets: Martial Arts, Melee Weapons, Ranged Weapons, Shield Bearer, Tactics, basic human powers.", tags:[], traits:["Determination"], powers:[] },
  { label:"Spirit of Vengeance", desc:"You are a Ghost Rider — Spirit of Vengeance bonded to a host. Should be Rank 4+. Select most other powers from Magic: Demonic and Elemental Control: Hellfire.", tags:["Alternate Form: Ghost Rider","Cursed","Supernatural"], traits:[], powers:["Elemental Protection 2","Environmental Protection","Healing Factor","Hellfire Chains","Mighty 2","Penance Stare","Possess Vehicle","Sense Sins"] },
  { label:"Symbiote", desc:"You are bonded with an alien symbiote — living, parasitic, powerful, and complex.", tags:[], traits:["Anathema: Extreme Heat/Extreme Sonics"], powers:["Environmental Protection","Mighty 1"] },
  { label:"Unknown", desc:"Your origins are a mystery — even to you.", tags:["Mysterious"], traits:[], powers:[] },
  { label:"Weird Science", desc:"Your abilities come from strange, fringe science — on the edge of the possible.", tags:[], traits:["Weird"], powers:[] },
  { label:"Weird Science: Gamma Mutate", desc:"Gamma radiation exposure triggered a transformation reflecting your psychology.", tags:["Extreme Appearance","Green Door","Immunity: Gamma Radiation","Radioactive"], traits:["Weird"], powers:[] },
  { label:"Symbiote: Knull", desc:"The character has bonded with one of the Klyntar, a race of alien symbiotes created by Knull and long under his influence (unlike the Venom symbiote and its offspring). The character goes up one rank.", tags:[], traits:["Anathema: Lightning/Anti-Venom","Berserker"], powers:["Disguise","Environmental Protection","Healing Factor","Mighty 1"] },
  { label:"Symbiote: Venom", desc:"The character has bonded with the Venom symbiote or a descendant of it. The character goes up two ranks.", tags:[], traits:["Anathema: Extreme Heat/Sonics/Anti-Venom","Berserker","Symbiotic Spider-Blinding"], powers:["Disguise","Environmental Protection","Healing Factor","Mighty 1","Webcasting","Wallcrawling"] },
  { label:"Alien Brood", desc:"The character is a member of the Brood, one of the most feared alien species in the galaxy. Only Queens can implant a Brood embryo. Minimum Rank 2. Queens control powers through a universal hivemind.", tags:["Alien Heritage","Extreme Appearance","Villainous"], traits:["Fearless","Hive Mind","Venomous"], powers:["Additional Limbs","Flight 1","Mighty 1","Sturdy 1"] },
  { label:"Alien: Marginalian", desc:"The character is a Marginal — a legless, hermaphroditic species from Marginalia, a space between universes. Minimum Rank 3.", tags:["Alien Heritage","Extreme Appearance"], traits:["Weird"], powers:["Dimensional Portal","Dimensional Travel","Dimensional Travel Other","Dimensional Travel Together","Grow 2","Healing Factor","Levitation","Shrink 2","Sturdy 2","Uncanny 2"] },
  { label:"Alien: Technarch", desc:"The character is a member of the Technarchy — artificially intelligent techno-organic beings who use the Transmode virus to infect creatures and take over planets. Minimum Rank 3.", tags:["A.I.","Alien Heritage","Extreme Appearance","Powerful"], traits:["Enduring Constitution","Fresh Eyes","Infector"], powers:["Brain Drain","Disguise","Environmental Protection","Extended Reach 1","Flexible Bones 1","Leech Life","Shape-Shift"] },
  { label:"Monstrous: Mummudrai", desc:"The character is a Mummudrai — an evil twin spirit from the Astral Plane. Those that survive can copy DNA and fashion physical forms for themselves.", tags:[], traits:["Monster"], powers:["DNA Manipulation"] },
  { label:"Mutant: Artificial", desc:"The character's power springs from DNA manipulation or a natural condition making them appear to be a mutant. They were not born with an X-gene.", tags:["Hounded","Mutant Associate"], traits:[], powers:[] },
  { label:"Mutant: External", desc:"The character is a member of a rare subspecies of immortal mutants stretching back thousands of years. The Externals formed a group called the High Lords roughly a thousand years ago.", tags:["Externally Immortal","Hounded","X-Gene"], traits:["External Awareness"], powers:[] },
];

const OCCUPATIONS = [
  { label:"Adventurer", desc:"Hero work is your full-time job.", tags:["Black Market Access"], traits:["Fearless","Connections: Super Heroes or Villains"], powers:[] },
  { label:"Assassin", desc:"You are a professional — trained, precise, and ruthless.", tags:["Streetwise","Villainous"], traits:["Connections: Criminal","Signature Attack"], powers:[] },
  { label:"Criminal", desc:"You operate outside the law — by design.", tags:["Black Market Access","Streetwise"], traits:["Connections: Criminal"], powers:[] },
  { label:"Educator", desc:"You teach — students, the public, or anyone who will listen.", tags:[], traits:["Connections: Community","Font of Information","Presence"], powers:[] },
  { label:"Engineer", desc:"You build things — from gadgets to infrastructure.", tags:["Lab Access"], traits:["Gearhead","Inventor"], powers:[] },
  { label:"Entertainer", desc:"You perform — and you know how to work a crowd.", tags:[], traits:["Famous","Presence","Public Speaking"], powers:[] },
  { label:"Health Care Worker", desc:"You save lives — in hospitals, in the field, wherever needed.", tags:[], traits:["Clinician","First Aid"], powers:[] },
  { label:"Investigator", desc:"You find the truth — through interviews, surveillance, or instinct.", tags:[], traits:["Connections: Police","Interrogation","Investigation"], powers:[] },
  { label:"Journalist", desc:"You report the truth — even when powerful people want it buried.", tags:[], traits:["Audience","Connections: Sources","Pundit"], powers:[] },
  { label:"Law Enforcer", desc:"You uphold the law — badge, authority, and backup.", tags:["Authority","Backup"], traits:["Interrogation","Investigation"], powers:[] },
  { label:"Lawyer", desc:"You argue, negotiate, and navigate legal systems.", tags:[], traits:["Dealmaker","Legal Eagle","Public Speaking"], powers:[] },
  { label:"Leader", desc:"You lead — organizations, teams, nations, or movements.", tags:["Authority","Powerful"], traits:["Presence"], powers:[] },
  { label:"Military", desc:"Trained to fight, operate in teams, and execute under pressure.", tags:[], traits:["Battle Ready","Connections: Military","Situational Awareness"], powers:[] },
  { label:"Outsider", desc:"You don't fit — that distance gives you a clarity others lack.", tags:[], traits:["Connections: Outsiders","Fresh Eyes","Stranger"], powers:[] },
  { label:"Scientist", desc:"The pursuit of knowledge drives you. Your lab is your second home.", tags:["Lab Access"], traits:["Inventor","Scientific Expertise"], powers:[] },
  { label:"Spy", desc:"Secrets are your currency. You operate in shadows by design.", tags:["Black Market Access"], traits:["Connections: Espionage","Leverage"], powers:[] },
  { label:"Student", desc:"Still learning — about the world, your powers, and yourself.", tags:["Mentor","Obligation: School"], traits:["Quick Learner"], powers:[] },
  { label:"Tycoon", desc:"You have money — real money. Influence and resources most can't imagine.", tags:["Rich"], traits:["Connections: Celebrities","Famous"], powers:[] },
];

const TRAITS = [
  { label:"Aggressive", desc:"You hit first and ask questions later. Restraint is someone else's problem." },
  { label:"Anathema: Extreme Heat/Extreme Sonics", desc:"Extreme heat and sonic attacks are acutely dangerous to you and your bond." },
  { label:"Anathema: Garlic/Holy Symbols/Sunshine", desc:"Garlic, holy symbols, and sunlight cause you genuine harm. These aren't myths." },
  { label:"Audience", desc:"You have a platform — readers, viewers, or followers who trust your voice." },
  { label:"Battle Ready", desc:"You are always prepared for violence. Threat assessment is second nature." },
  { label:"Berserker", desc:"When pushed past a threshold, you enter a destructive, focused killing state." },
  { label:"Bloodthirsty", desc:"The hunger for blood is real and constant. You manage it — but it is always there." },
  { label:"Brave", desc:"Fear is real — you act anyway. Others take their cue from your example." },
  { label:"Breathe Different", desc:"Your respiratory system is adapted for an environment other than Earth's atmosphere." },
  { label:"Cautious", desc:"You never rush in. Every angle is assessed before you commit." },
  { label:"Charismatic", desc:"People are drawn to you. You can move a crowd, win over an enemy, or calm a panic." },
  { label:"Clinician", desc:"You apply medical knowledge with precision — diagnosis, treatment, triage." },
  { label:"Compassionate", desc:"The suffering of others weighs on you. You cannot walk away from someone in need." },
  { label:"Connections: Celebrities", desc:"You move in circles of fame and influence. Doors open when you call." },
  { label:"Connections: Community", desc:"You are embedded in a local community that trusts and supports you." },
  { label:"Connections: Criminal", desc:"You know people in the underworld — fences, fixers, bosses, and enforcers." },
  { label:"Connections: Espionage", desc:"You have contacts across intelligence agencies — and you know their secrets." },
  { label:"Connections: Military", desc:"You have allies inside military organizations who owe you or respect you." },
  { label:"Connections: Outsiders", desc:"You have found your people among the fringe, the displaced, the forgotten." },
  { label:"Connections: Police", desc:"You have contacts inside law enforcement who share information and resources." },
  { label:"Connections: Sources", desc:"You have a network of tipsters, leakers, and informants who feed you leads." },
  { label:"Connections: Super Heroes or Villains", desc:"You have real relationships in the cape-and-cowl world. Favors can be called in." },
  { label:"Cynical", desc:"You've been burned too many times to take things at face value." },
  { label:"Dealmaker", desc:"You negotiate. Contracts, compromises, and arrangements are your specialty." },
  { label:"Determined", desc:"Once you set your mind to something, no obstacle is permanent." },
  { label:"Determination", desc:"Your will is your power. No mutations, no gadgets — just the refusal to quit." },
  { label:"Empathetic", desc:"You read people with uncanny accuracy. Their pain is almost your own." },
  { label:"Enhanced Physique", desc:"Your body exceeds the human baseline in strength, endurance, and resilience." },
  { label:"Famous", desc:"The public knows your face. This opens doors — and complicates secret identities." },
  { label:"Fearless", desc:"You genuinely lack the instinct to back down. Sometimes that's a problem." },
  { label:"First Aid", desc:"You can stabilize injuries in the field. People survive because you were there." },
  { label:"Font of Information", desc:"You are a walking encyclopedia on your subject matter. People ask you for answers." },
  { label:"Fresh Eyes", desc:"As an outsider, you notice what insiders overlook. Your perspective is genuinely different." },
  { label:"Gearhead", desc:"Machines, tools, and systems speak to you. You understand them intuitively." },
  { label:"God Heritage", desc:"Divine blood flows in your veins. You are not merely powerful — you are mythic." },
  { label:"Haunted", desc:"Something in your past has never let go. It shapes every decision you make." },
  { label:"Hotshot", desc:"You're good and you know it. You'll take the risky shot because you'll make it." },
  { label:"Humorous", desc:"Jokes are how you cope, connect, and disarm. Even in the worst moments." },
  { label:"Idealistic", desc:"You believe the world can be better. That belief is your greatest strength and weakness." },
  { label:"Impulsive", desc:"You act. Then you think. Results vary." },
  { label:"Interrogation", desc:"You know how to get answers — through patience, pressure, or psychology." },
  { label:"Investigation", desc:"You piece together evidence, spot patterns, and follow leads to the truth." },
  { label:"Inventor", desc:"You can build things others cannot imagine, often from whatever is at hand." },
  { label:"Legal Eagle", desc:"You know the law deeply — and how to work it in your favor or someone else's." },
  { label:"Leverage", desc:"You have information, evidence, or dirt that can be used to control or motivate others." },
  { label:"Loyal", desc:"Your people are your people. Full stop. You do not abandon them." },
  { label:"Methodical", desc:"Step by step. Process over instinct. You trust the plan." },
  { label:"Monster", desc:"You are classified as a monster — by society, by history, or by what you've done." },
  { label:"Noble", desc:"Honor and integrity aren't ideals for you — they're habits." },
  { label:"Optimistic", desc:"You see the best in people and situations. Sometimes naively. Always sincerely." },
  { label:"Presence", desc:"When you enter a room, people notice. You command attention without effort." },
  { label:"Public Speaking", desc:"You can move an audience, hold a crowd, and make your case under pressure." },
  { label:"Pundit", desc:"You are a recognized voice on your beat. Your opinion shapes public discourse." },
  { label:"Quick Learner", desc:"New skills, systems, and environments click for you faster than they should." },
  { label:"Reckless", desc:"You take risks others consider insane. Occasionally this is genius." },
  { label:"Resourceful", desc:"You make do. Give you five minutes and whatever's on hand — you'll figure it out." },
  { label:"Scientific Expertise", desc:"You have deep knowledge in one or more scientific fields beyond the layperson's grasp." },
  { label:"Secretive", desc:"You guard yourself carefully. Trust is given rarely and withdrawn quickly." },
  { label:"Selfless", desc:"Your needs come last. You'd take a hit for a stranger without thinking." },
  { label:"Signature Attack", desc:"You have a practiced, devastating strike that defines your combat style." },
  { label:"Situational Awareness", desc:"You read environments and people instinctively. Ambushes rarely catch you off guard." },
  { label:"Stoic", desc:"You don't show what you feel. Whether that's strength or a wall is debatable." },
  { label:"Stranger", desc:"You are visibly not from here — that creates both distance and opportunity." },
  { label:"Stubborn", desc:"You do not change your mind easily. This is often a virtue. Often." },
  { label:"Tech Reliance", desc:"Your abilities depend on technology. Lose the tech, and you may lose everything." },
  { label:"Vengeful", desc:"You don't forget wrongs done to you or those you love. Grudges are long." },
  { label:"Weakness: Silver", desc:"Silver causes you disproportionate harm. Enemies who know will exploit it." },
  { label:"Weaknesses: Silver/Wood", desc:"Silver and wooden stakes can harm or kill you in ways nothing else can." },
  { label:"Weird", desc:"Something about you is just... strange. Science doesn't explain it. You've stopped trying." },
  { label:"Witty", desc:"Sharp, fast, clever. You always have the line. Your enemies hate it." },
  { label:"Anathema: Lightning/Anti-Venom", desc:"Lightning and Anti-Venom cause you genuine harm beyond their normal effects." },
  { label:"Anathema: Extreme Heat/Sonics/Anti-Venom", desc:"Extreme heat, sonic attacks, and Anti-Venom are acutely dangerous to you and your symbiotic bond." },
  { label:"Enduring Constitution", desc:"Your body is built for endurance well beyond normal biological limits." },
  { label:"External Awareness", desc:"You have a telepathic link with all other Externals — knowing their location, when they are first killed, when an External kills another, and able to telepathically call for them. For Externals only." },
  { label:"Hive Mind", desc:"Connected to others of your kind by a telepathic network with unlimited range and members. When given orders by the leader, make an EGO vs. TN 18 check or follow them. On a Fantastic success, permanently break free. For Brood only." },
  { label:"Infector", desc:"You can infect a target with a disease chosen when the trait is taken. Examples: Brood Implantation, Techno-Organic Virus, Transmode Virus." },
  { label:"Magic Item Reliance", desc:"You rely on a magically empowered item for your powers. You may lose those powers to avoid unconsciousness or demoralization, but the item can be taken away or lost." },
  { label:"Suspicious", desc:"You are naturally suspicious of people hiding something. Logic checks to convince you of a false identity are made with trouble." },
  { label:"Symbiotic Spider-Blinding", desc:"While bonded to a symbiote, you cannot be detected by the Spider-Sense of any character previously bonded to the same symbiote. This effect passes to the symbiote's offspring." },
  { label:"Unusual Size", desc:"Your regular size is beyond the normal range. Choose a permanent size: microscopic, miniature, tiny, little, huge, gigantic, titanic, or gargantuan. Apply Resize Effects table modifiers permanently." },
  { label:"Venomous", desc:"When you use sharp Melee Weapons powers and score a Fantastic success, you may cause the target to be poisoned rather than bleeding." },
];

const TAGS = [
  { label:"A.I.", desc:"You are an artificial intelligence — your mind runs on code, not neurons." },
  { label:"Acrobat", desc:"Your body moves in ways that defy expectation — flips, vaults, impossible angles." },
  { label:"Alien Heritage", desc:"Your biology, culture, and origin are extraterrestrial. Earth is not your native world." },
  { label:"Alternate Form: Ghost Rider", desc:"You transform into the Ghost Rider — a blazing skeletal Spirit of Vengeance." },
  { label:"Alternate Form: Werewolf/Wolf", desc:"You can take the form of a werewolf or wolf. Control over when varies." },
  { label:"Alternate Forms: Bat/Mist/Wolf", desc:"You can shift between humanoid form and bat, mist, or wolf." },
  { label:"Amphibious", desc:"You are equally at home in water as on land, with no need for breathing apparatus." },
  { label:"Authority", desc:"You hold a recognized position of power that others must respect." },
  { label:"Backup", desc:"When things go wrong, you can call for reinforcements who will actually show up." },
  { label:"Berserker", desc:"When pushed past a limit, you enter a focused destructive state." },
  { label:"Black Market Access", desc:"You know how to acquire things through unofficial channels." },
  { label:"Brawler", desc:"You fight dirty, close, and hard. Technique is secondary to impact." },
  { label:"Chaotic", desc:"Chaos magic bends reality around you. Probability doesn't quite work the same near you." },
  { label:"Cursed", desc:"You carry a supernatural curse — a burden that empowers and damns in equal measure." },
  { label:"Deceased", desc:"You are technically dead — undead. This has legal, spiritual, and social implications." },
  { label:"Durable", desc:"You absorb punishment that would destroy others." },
  { label:"Eternally Immortal", desc:"You do not age and cannot die by conventional means." },
  { label:"Extreme Appearance", desc:"Your appearance is visibly inhuman in a way that makes blending in difficult." },
  { label:"Fast", desc:"Your reaction time and movement speed exceed the human baseline." },
  { label:"Flying", desc:"You can move freely through three dimensions under your own power." },
  { label:"Green Door", desc:"You have a connection to the Below-Place, the realm of the One Below All." },
  { label:"Hounded", desc:"As a mutant, anti-mutant forces actively target you." },
  { label:"Hunted", desc:"Someone or something is actively pursuing you. You cannot fully relax anywhere." },
  { label:"Imageless", desc:"Mirrors and cameras cannot capture your image." },
  { label:"Immunity: Gamma Radiation", desc:"Gamma radiation cannot harm you. In fact, it may do the opposite." },
  { label:"Inhuman Genes", desc:"Your latent Inhuman DNA marks you as distinct — and puts you on certain watchlists." },
  { label:"Krakoan", desc:"You are a citizen of Krakoa — bound by its laws, protected by its resources." },
  { label:"Lab Access", desc:"You have access to a laboratory with proper scientific equipment." },
  { label:"Leader", desc:"Others follow your direction naturally. You see the field and communicate it." },
  { label:"Lunar Transformation", desc:"The full moon forces your transformation whether you want it to or not." },
  { label:"Mahd Wy'ry", desc:"The Eternal's madness — accumulated insanity from reliving too many centuries." },
  { label:"Marksman", desc:"At range, you rarely miss. This is precision, not luck." },
  { label:"Martial Artist", desc:"You have mastered one or more fighting systems at an elite level." },
  { label:"Mentor", desc:"You have a mentor — a more experienced figure who guides and occasionally bails you out." },
  { label:"Mysterious", desc:"Your origins are unknown — to others and possibly to yourself." },
  { label:"Mystic", desc:"You perceive and interact with magical forces others cannot detect." },
  { label:"Obligation: School", desc:"You have real obligations at school — classes, curfews, expectations." },
  { label:"Powerful", desc:"You command resources, people, or systems at a scale most heroes cannot." },
  { label:"Powerhouse", desc:"Raw destructive output. You can end encounters by sheer force." },
  { label:"Radioactive", desc:"Your body emits radiation. This affects equipment and prolonged contact." },
  { label:"Rich", desc:"You have significant personal wealth that can be deployed to solve problems." },
  { label:"Shapeshifter", desc:"Your form is fluid — faces, bodies, even sizes can change." },
  { label:"Sorcerous", desc:"You are recognized by magical entities and wards as a practitioner of sorcery." },
  { label:"Speedster", desc:"You move at superhuman velocity. Distance is not a barrier." },
  { label:"Stealthy", desc:"You can move unseen and unheard through almost any environment." },
  { label:"Strategist", desc:"You see several moves ahead. Plans within plans." },
  { label:"Streetwise", desc:"You know how the street works — gangs, territory, codes, and where the bodies are buried." },
  { label:"Strong", desc:"You lift and strike with force well beyond the human maximum." },
  { label:"Supernatural", desc:"You are marked by supernatural forces — your nature is beyond the merely physical." },
  { label:"Tech Specialist", desc:"You operate, build, and improvise with technology at expert level." },
  { label:"Tracker", desc:"You can follow a trail across any terrain, physical or digital." },
  { label:"Versatile", desc:"You don't specialize. You adapt. Broad coverage of skills and approaches." },
  { label:"Villainous", desc:"You are known and regarded as a villain by authorities, heroes, or the public." },
  { label:"Wall-Crawler", desc:"Vertical and inverted surfaces are just floors to you." },
  { label:"Worshipped", desc:"Mortals worship your kind. This creates expectations, obligations, and power." },
  { label:"X-Gene", desc:"You carry the mutant X-gene. Detectable by Cerebro and similar technology." },
  { label:"Allspeak", desc:"You can understand and be understood in all languages. Granted to all Mystic origin characters." },
  { label:"Brood Implantation", desc:"You carry or have been affected by a Brood embryo — the terrifying reproductive method of the Brood species." },
  { label:"Clone", desc:"You are a genetic duplicate of another being, with all the identity complications that entails." },
  { label:"Externally Immortal", desc:"You are one of the External mutants — a rare subspecies of immortals stretching back thousands of years." },
  { label:"Media Awareness", desc:"You have an unusual awareness of your own existence in media or fiction." },
  { label:"Mental Health Conditions", desc:"You live with one or more mental health conditions that affect your day-to-day experience." },
  { label:"Mobility Issues", desc:"You have physical limitations on movement that affect how you navigate the world." },
  { label:"Mutant Associate", desc:"You are closely associated with mutant culture and politics, though you may not carry the X-gene." },
  { label:"Patron", desc:"You have a powerful sponsor who provides support, resources, or protection — with expectations in return." },
  { label:"Signature Item", desc:"You are known for a particular item that defines part of your identity or capabilities." },
  { label:"Techno-Organic Virus", desc:"You carry or have been infected by the techno-organic virus, transforming biological matter into living machinery." },
  { label:"Transmode Virus", desc:"You carry the Transmode virus — the Technarch method of infection that transforms hosts into Phalanx-compatible material." },
  { label:"Worthy", desc:"You have been found worthy to wield a powerful enchanted weapon or item, such as Mjolnir." },
];

const POWER_SETS = [
  { label:"Basic", desc:"Mastery over one or more natural elements — fire, water, earth, air, or esoteric variants." },
  { label:"Elemental Control", desc:"Mastery over one or more natural elements — fire, water, earth, air, or esoteric variants." },
  { label:"Illusion", desc:"You create convincing false sensory experiences in others' minds." },
  { label:"Intangibility", desc:"You can pass through solid matter by shifting your physical state." },
  { label:"Martial Arts Mastery", desc:"Your fighting style has been honed to a superhuman level of execution." },
  { label:"Psionics / Telepathy", desc:"You read, influence, or overwrite the minds of others." },
  { label:"Magic", desc:"You read, influence, or overwrite the minds of others." },
  { label:"Chaos", desc:"You read, influence, or overwrite the minds of others." },
  { label:"Demonic", desc:"You read, influence, or overwrite the minds of others." },
  { label:"Resize", desc:"You can grow to enormous scale or shrink to sub-atomic size." },
  { label:"Sorcery", desc:"You shape reality through arcane formulae, rituals, and sheer mystical will." },
  { label:"Spider-Powers", desc:"The proportional attributes of a spider — wall-crawling, webbing, uncanny reflexes." },
  { label:"Stealth & Infiltration", desc:"You move and operate without detection, specializing in access and evasion." },
  { label:"Super-Speed", desc:"You move, react, and think at velocities that make the world feel frozen." },
  { label:"Super-Strength", desc:"Your physical power exceeds the maximum human threshold by orders of magnitude." },
  { label:"Symbiote Abilities", desc:"The alien bond grants adaptive shapeshifting, tendrils, and unsettling resilience." },
  { label:"Telekinesis", desc:"You move and manipulate objects and people with mental force alone." },
  { label:"Teleportation", desc:"You relocate instantly across short or vast distances." },
  { label:"Time Manipulation", desc:"You perceive, slow, reverse, or navigate the flow of time." },
  { label:"Melee Weapons", desc:"A curated arsenal of technology and hardware that you operate at expert level." },
  { label:"Ranged Weapons", desc:"" },
  { label:"Plasticity", desc:"" },
  { label:"Phasing", desc:"" },
  { label:"Power Control", desc:"" },
  { label:"Shield Bearer", desc:"" },
  { label:"Tactics", desc:"" },
  { label:"Telepathy", desc:"" },
  { label:"Weather Control", desc:"" },
  { label:"Healing", desc:"Powers dedicated to mending injuries, restoring vitality, and reversing the damage of battle." },
  { label:"Luck", desc:"You bend probability — granting fortune to allies and heaping misfortune on enemies." },
  { label:"Sixth Sense", desc:"Perception beyond the normal senses — detecting powers, sensing the past, and glimpsing the future." },
  { label:"Translation", desc:"Your mind is a universal interpreter — reading body language, decoding languages, and detecting lies." },
];

const POWERS = [

  { label:"", desc:"", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Accuracy 1", desc:"+1 to Agility multiplier and non combat agility checks", prereqSet:"", prereqRank:0, action:"", duration:"Permanent", cost:"0" },
  { label:"Accuracy 2", desc:"+2 to accuaracy ", prereqSet:"", prereqRank:2, action:"", duration:"Permanent", cost:"0" },
  { label:"Accuracy 3", desc:"+3 to accuracy", prereqSet:"", prereqRank:3, action:"", duration:"Permanent", cost:"0" },
  { label:"Accuracy 4", desc:"+4 to accuracy", prereqSet:"", prereqRank:4, action:"", duration:"Permanent", cost:"0" },
  { label:"Additional Limbs", desc:"Additional appendage like a tail or arms, gets an edge in melee and agility", prereqSet:"", prereqRank:0, action:"", duration:"Permanent", cost:"0" },
  { label:"Advance", desc:"Character can advance allies in the battlefield", prereqSet:"", prereqRank:4, action:"", duration:"1 round", cost:"15" },
  { label:"Animal Communication: Bats/Rodents", desc:"You can communicate with and command bats and rodents.", prereqSet:"", prereqRank:0, action:"Standard", duration:"Concentration", cost:"0" },
  { label:"Adamantium Claws", desc:"Retractable blades of the world's most indestructible metal.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Astral Projection", desc:"Your consciousness leaves your body to travel the astral plane.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"Focus" },
  { label:"Bio-Electric Blast", desc:"You discharge concentrated bioelectric energy in directed bursts.", prereqSet:"", prereqRank:0, action:"Action", duration:"Instant", cost:"0" },
  { label:"Camouflage", desc:"You blend with your surroundings, becoming nearly invisible to the naked eye.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Command", desc:"You can issue mental commands to others, compelling obedience.", prereqSet:"", prereqRank:0, action:"Action", duration:"Scene", cost:"Focus" },
  { label:"Cosmic Awareness", desc:"You perceive threats, events, and beings at a cosmic scale before they arrive.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Danger Sense", desc:"A subconscious alarm warns you of threats fractions of a second before they manifest.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Dark Force Manipulation", desc:"You command the Darkforce dimension — tendrils of solid shadow and null-energy.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Disguise", desc:"You can alter your appearance to convincingly mimic another person.", prereqSet:"", prereqRank:0, action:"Action", duration:"Scene", cost:"0" },
  { label:"Duplication", desc:"You create physical copies of yourself, each capable of independent action.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"Focus" },
  { label:"Echolocation", desc:"Precise spatial awareness through reflected sound — effective even in total darkness.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Electrical Generation", desc:"You produce and direct powerful electrical charges from your body.", prereqSet:"", prereqRank:0, action:"Action", duration:"Instant", cost:"0" },
  { label:"Elemental Protection 2", desc:"You are protected from a category of elemental damage at a significant level.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Energy Absorption", desc:"Incoming energy attacks are absorbed and can be stored or redirected.", prereqSet:"", prereqRank:0, action:"Reaction", duration:"Instant", cost:"0" },
  { label:"Environmental Protection", desc:"You can survive in hostile environments that would kill an unprotected human.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Evasion", desc:"You can avoid attacks with preternatural speed and instinct.", prereqSet:"", prereqRank:0, action:"Reaction", duration:"Instant", cost:"0" },
  { label:"Extended Reach", desc:"You can stretch your limbs beyond their normal length to strike or grasp at range.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Fire Control", desc:"You generate, shape, and direct fire with precision.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Flexible Bones", desc:"Your skeleton can bend and compress, allowing you to fit through impossible spaces.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Force Blasts", desc:"Concussive or cutting waves of force, projected at range.", prereqSet:"", prereqRank:0, action:"Action", duration:"Instant", cost:"0" },
  { label:"Gravity Control", desc:"You alter local gravity — crushing, lifting, or flinging targets at will.", prereqSet:"Elemental Control", prereqRank:2, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Grow", desc:"You can increase your physical size dramatically, gaining proportional strength.", prereqSet:"Size Manipulation", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Healing Factor", desc:"Injuries close rapidly. You are very difficult to put down permanently.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Healing Touch", desc:"You channel restorative energy into others, closing wounds and curing ailments.", prereqSet:"", prereqRank:0, action:"Action", duration:"Instant", cost:"Focus" },
  { label:"Hellfire Chains", desc:"You wield supernatural chains of hellfire as both weapon and restraint.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Heightened Senses", desc:"Your senses operate beyond human norms — sharper sight, hearing, smell, or more.", prereqSet:"Enhanced Senses", prereqRank:1, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Ice Manipulation", desc:"You create and shape ice and cold, from frost to absolute-zero constructs.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Invisibility", desc:"You bend light around yourself to become undetectable by normal vision.", prereqSet:"Stealth & Infiltration", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Leech Life", desc:"Your touch drains vitality from others, sustaining and healing you.", prereqSet:"", prereqRank:0, action:"Action", duration:"Instant", cost:"0" },
  { label:"Lightning Reflexes", desc:"Your reaction time is so fast you can pluck arrows from the air.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Magnetic Control", desc:"You sense and control magnetic fields, moving ferrous metal with your mind.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Matter Manipulation", desc:"You alter the molecular structure of materials — hardening, softening, transforming.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"Focus" },
  { label:"Mighty 1", desc:"Your physical strikes carry supernatural force beyond your apparent size.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Mighty 2", desc:"Your strikes carry tremendous supernatural force, staggering even powerhouses.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Optic Blasts", desc:"Concentrated energy beams fire from your eyes with precision and force.", prereqSet:"Energy Projection", prereqRank:1, action:"Action", duration:"Instant", cost:"0" },
  { label:"Penance Stare", desc:"You force a target to experience the suffering they have caused others.", prereqSet:"", prereqRank:0, action:"Action", duration:"Instant", cost:"Focus" },
  { label:"Phasing", desc:"You shift out of physical sync with the world, passing through matter freely.", prereqSet:"Intangibility", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Plasma Generation", desc:"You produce superheated plasma — devastating at range or as a melee enhancer.", prereqSet:"Energy Projection", prereqRank:2, action:"Action", duration:"Instant", cost:"0" },
  { label:"Possess Vehicle", desc:"You can supernaturally bond with and control a vehicle, empowering it.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"Focus" },
  { label:"Possession", desc:"Your consciousness can override and inhabit the body of another being.", prereqSet:"Psionics / Telepathy", prereqRank:3, action:"Action", duration:"Concentration", cost:"Focus" },
  { label:"Precognition", desc:"Brief flashes of likely futures give you warning others simply don't have.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Psychic Shields", desc:"Your mind is fortified against psychic intrusion, influence, or detection.", prereqSet:"Psionics / Telepathy", prereqRank:1, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Quantum Tunneling", desc:"You pass through barriers at a quantum level — walls, shields, containment.", prereqSet:"Intangibility", prereqRank:2, action:"Action", duration:"Instant", cost:"0" },
  { label:"Radiation Control", desc:"You emit and shape ionizing radiation for offense, detection, or environmental effects.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Regeneration", desc:"Injuries repair themselves rapidly. Enough time and almost nothing is permanent.", prereqSet:"Healing Factor", prereqRank:1, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Repulsor Technology", desc:"Palm-mounted repulsor beams deliver concussive or penetrating force at range.", prereqSet:"Weapons & Gadgets", prereqRank:1, action:"Action", duration:"Instant", cost:"0" },
  { label:"Sense Sins", desc:"You can detect the sins of any being you encounter — their guilt made visible to you.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Shadow Manipulation", desc:"Darkness is a physical substance you can shape, harden, and weaponize.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Shapeshift", desc:"You can fundamentally alter your physical form — size, shape, and appearance.", prereqSet:"", prereqRank:0, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Shrink", desc:"You can reduce your physical size to sub-human or sub-atomic scale.", prereqSet:"Size Manipulation", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Slip Free", desc:"You can escape bonds, grapples, and containment by reshaping your body.", prereqSet:"", prereqRank:0, action:"Reaction", duration:"Instant", cost:"0" },
  { label:"Sonic Scream", desc:"A focused sonic blast that can shatter, disorient, or throw targets.", prereqSet:"", prereqRank:0, action:"Action", duration:"Instant", cost:"0" },
  { label:"Speed Swim", desc:"You move through water at extraordinary velocity, far exceeding any human swimmer.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Spider-Sense", desc:"A tingling alarm sense that responds to danger directed at you specifically.", prereqSet:"Spider-Powers", prereqRank:1, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Sturdy 2", desc:"You can absorb significant punishment before being seriously harmed.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Superhuman Durability", desc:"Your body resists damage that would be catastrophic for a normal human.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Superhuman Stamina", desc:"You can operate at peak capacity far longer than any human baseline.", prereqSet:"", prereqRank:0, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Symbiote Shapeshifting", desc:"The symbiote alters your body structure — tendrils, shields, disguises, blades.", prereqSet:"Symbiote Abilities", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Telekinetic Blasts", desc:"You fire concentrated bursts of telekinetic force like invisible artillery.", prereqSet:"Telekinesis", prereqRank:2, action:"Action", duration:"Instant", cost:"0" },
  { label:"Telepathic Link", desc:"You can form a psychic bond with a target, sensing their emotions and location.", prereqSet:"Psionics / Telepathy", prereqRank:1, action:"Action", duration:"Concentration", cost:"Focus" },
  { label:"Telepathic Suggestion", desc:"You plant thoughts or commands in a target's mind — subtle or overwhelming.", prereqSet:"Psionics / Telepathy", prereqRank:2, action:"Action", duration:"Scene", cost:"Focus" },
  { label:"Time Freeze", desc:"You halt time locally — targets are frozen while you act freely.", prereqSet:"Time Manipulation", prereqRank:3, action:"Action", duration:"Concentration", cost:"Focus" },
  { label:"Venom Blast", desc:"A bioelectric discharge delivered on contact — stunning, painful, potentially lethal.", prereqSet:"Symbiote Abilities", prereqRank:1, action:"Action", duration:"Instant", cost:"0" },
  { label:"Wall-Crawling", desc:"Microscopic adhesion lets you cling to and traverse any surface.", prereqSet:"Spider-Powers", prereqRank:1, action:"Passive", duration:"Permanent", cost:"0" },
  { label:"Web-Slinging", desc:"Organic or mechanical webbing for movement, restraint, and improvised tools.", prereqSet:"Spider-Powers", prereqRank:1, action:"Action", duration:"Instant", cost:"0" },
  { label:"Wind Control", desc:"You direct and amplify air currents — flight assist, deflection, suffocation.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },

  // ── Basic ──────────────────────────────────────────────────────────────────
  { label:"Iconic Item", desc:"The character is known for owning and using a unique and powerful item (e.g., Mjolnir). See Iconic Items section (pg. 102–109) for a list and build rules. The Narrator must approve any new iconic item. Can be taken more than once, each for a different item. Can replace Iconic Weapon if desired.", prereqSet:"", prereqRank:0, action:"", duration:"Permanent", cost:"0" },

  // ── Power Control ─────────────────────────────────────────────────────────
  { label:"Power Slider", desc:"The character has a single criterion affecting all their other powers on a spectrum. Boosted: ranges/areas/durations doubled, damage multiplier +1, Fantastic effects trigger on any success. Dampened: ranges/areas/durations halved, damage multiplier -1, no Fantastic successes. Boosted/dampened lasts one combat or one day. Criteria: Confidence, Faith, Media Popularity, Blood Curse, Bloodied, Great Need.", prereqSet:"Power Control", prereqRank:3, action:"", duration:"Permanent", cost:"0" },
  { label:"Swap Powers", desc:"Make an Ego attack against a visible target within 2 spaces per rank. On a success, swap all non-Swap Powers with the target's powers. Both characters can now use their new powers as if they always had them and must pay any costs normally.", prereqSet:"Power Control", prereqRank:3, action:"Standard or Reaction", duration:"Concentration", cost:"10" },

  // ── Elemental Control (new elements) ─────────────────────────────────────
  { label:"Chemical Control", desc:"You generate and direct corrosive chemical substances. On a successful attack the target is corroding.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Toxin Control", desc:"You generate and direct toxic substances. On a successful attack the target is poisoned.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },
  { label:"Swarm Control", desc:"You summon and direct a swarm of insects or similar creatures. On a successful attack the target is frightened.", prereqSet:"Elemental Control", prereqRank:1, action:"Action", duration:"Concentration", cost:"0" },

  // ── Healing ───────────────────────────────────────────────────────────────
  { label:"Let's Go", desc:"Eliminates the effects of a target losing all Health. Rather than falling unconscious, the target remains awake and mobile — movement actions only, no reactions or standard actions. Does not protect from death. Once activated, the target need not remain in reach. Ends automatically if Health rises above 0; on end, if still at 0 or less the target falls unconscious.", prereqSet:"Healing", prereqRank:2, action:"Standard or Reaction", duration:"Concentration", cost:"5" },
  { label:"Never Surrender", desc:"Eliminates the effects of a target losing all Focus. The target can function normally without trouble on actions, but cannot spend more Focus and can still be shattered. Ends automatically if Focus rises above 0; on end, if still at 0 or less the target becomes demoralized.", prereqSet:"Healing", prereqRank:2, action:"Standard", duration:"Concentration", cost:"5" },
  { label:"Healing Hands", desc:"Prereq: Let's Go. With a touch, heals a target creature. For every Focus spent the target regains 1 Health (up to maximum). Minimum 10 Focus; excess lost.", prereqSet:"Healing", prereqRank:3, action:"Standard", duration:"Instant", cost:"10" },
  { label:"Soothing Touch", desc:"Prereq: Never Surrender. With a touch, restores a target's Focus. For every Focus spent the target regains 1 Focus (up to maximum). Minimum 10 Focus; excess lost.", prereqSet:"Healing", prereqRank:3, action:"Standard", duration:"Instant", cost:"10" },
  { label:"Cure-All", desc:"Prereq: Healing Hands. With a touch, cure any temporary ailments a target suffers from. Make Ego vs. TN 12. On success the ailment ends immediately. On Fantastic success, treat like a recovery check — the target regains Health and Focus lost to the condition.", prereqSet:"Healing", prereqRank:4, action:"Standard", duration:"Instant", cost:"15" },
  { label:"Restore", desc:"Prereq: Soothing Touch. Bring a shattered target back. Make Ego vs. TN 20. On success, target restored to 1 Focus; Fantastic = full Focus. On any success, the character using this power is reduced to 1 Focus.", prereqSet:"Healing", prereqRank:5, action:"Standard", duration:"Instant", cost:"20" },
  { label:"Resurrect", desc:"Prereq: Healing Hands. Attempt to bring a recently dead target back to life. Must touch the body (must be relatively intact). Ego check vs. TN = 10 + 1 per hour dead. Success = restored to 1 Health; Fantastic = full Health. On any success, the character is reduced to 1 Focus.", prereqSet:"Healing", prereqRank:5, action:"Standard", duration:"Instant", cost:"20" },

  // ── Luck ──────────────────────────────────────────────────────────────────
  { label:"Jink You", desc:"Make a Melee check to touch the target. On success, target has trouble on all action checks for the duration. On Fantastic success, target also takes standard Melee damage. Pay 5 Focus at the start of each subsequent turn to maintain.", prereqSet:"Luck", prereqRank:2, action:"Standard", duration:"Concentration", cost:"5" },
  { label:"Lucky Me", desc:"The character gains an edge on all action checks while this power is in effect. Pay 5 Focus at the start of each subsequent turn to maintain.", prereqSet:"Luck", prereqRank:2, action:"Standard", duration:"Concentration", cost:"5" },
  { label:"Evil Eye", desc:"Prereq: Jink You. Choose a foe in line of sight within 5 spaces per rank. That foe has trouble on all action checks. No range limit once activated. Pay 5 Focus per turn to maintain.", prereqSet:"Luck", prereqRank:2, action:"Standard", duration:"Concentration", cost:"5" },
  { label:"Lucky You", desc:"Prereq: Lucky Me. Touch an ally. That ally gains an edge on all action checks while this power is in effect. Pay 5 Focus per turn to maintain.", prereqSet:"Luck", prereqRank:2, action:"Standard", duration:"Concentration", cost:"5" },
  { label:"Wish You Luck", desc:"Prereq: Lucky You. Choose an ally in line of sight within 5 spaces per rank. That ally gains an edge on all action checks. No range limit once activated. Pay 5 Focus per turn to maintain.", prereqSet:"Luck", prereqRank:2, action:"Standard", duration:"Concentration", cost:"5" },
  { label:"Jinx You All", desc:"Prereq: Evil Eye. Choose up to one foe per rank in line of sight. Those foes have trouble on all action checks. No range limit once activated. Pay 10 Focus per turn to maintain.", prereqSet:"Luck", prereqRank:3, action:"Standard", duration:"Concentration", cost:"10" },
  { label:"Lucky Us", desc:"Prereq: Wish You Luck. Choose up to one ally per rank in line of sight. The character and those allies gain an edge on all action checks. No range limit once activated. Pay 10 Focus per turn to maintain.", prereqSet:"Luck", prereqRank:3, action:"Standard", duration:"Concentration", cost:"10" },
  { label:"Charmed Life", desc:"The character gains an edge on any single action check each round. Does not stack with any other edges.", prereqSet:"Luck", prereqRank:4, action:"", duration:"Permanent", cost:"0" },
  { label:"Real Jinx", desc:"All characters who attempt to harm the character by direct action have trouble on their action checks. Does not stack with any other trouble.", prereqSet:"Luck", prereqRank:4, action:"", duration:"Permanent", cost:"0" },

  // ── Sixth Sense ───────────────────────────────────────────────────────────
  { label:"Detect Supers", desc:"The character can sense anyone within a certain distance who has superpowers.", prereqSet:"Sixth Sense", prereqRank:0, action:"Standard", duration:"Concentration", cost:"0" },
  { label:"Intuition", desc:"When faced with a decision, get a feeling about which choice is best in the long run. The Narrator indicates which way intuition leads — not infallible, often cryptic. What's best for the character may not be best for others.", prereqSet:"Sixth Sense", prereqRank:2, action:"Standard", duration:"Instant", cost:"5" },
  { label:"Microscopic Awareness", desc:"See and identify items normally requiring a microscope — fingerprints, a strand of hair, even a person's DNA. In the case of DNA, the character can identify a person and link them to close relatives. Range: 1 space per rank.", prereqSet:"Sixth Sense", prereqRank:2, action:"Standard", duration:"Concentration", cost:"5" },
  { label:"Postcognition 1", desc:"Sense what happened to a person, place, or item within reach in the past 6 hours. Person: from their POV using their senses. Place: using own senses in current position. Item: how it was used wherever it traveled. Can fast-forward and rewind.", prereqSet:"Sixth Sense", prereqRank:2, action:"Standard", duration:"Instant", cost:"5" },
  { label:"Precognition 1", desc:"Prereq: Intuition. Sense what may happen to a person, place, or item within reach in the next 24 hours. Ask the Narrator one question; receive a brief, honest, possibly cryptic answer. These are hints only — not fated outcomes.", prereqSet:"Sixth Sense", prereqRank:2, action:"Standard", duration:"Instant", cost:"5" },
  { label:"Danger Sense (Sixth Sense)", desc:"Prereq: Precognition 1. Even without a Fantastic initiative result, the character always gets a turn during the bonus round of any combat, even if no one else can act in the bonus round.", prereqSet:"Sixth Sense", prereqRank:2, action:"", duration:"Permanent", cost:"0" },
  { label:"Postcognition 2", desc:"Prereq: Postcognition 1. Functions as Postcognition 1 but the time window is 24 hours instead of 6.", prereqSet:"Sixth Sense", prereqRank:3, action:"Standard", duration:"Instant", cost:"10" },
  { label:"Precognition 2", desc:"Prereq: Precognition 1. Functions as Precognition 1 but looks ahead 1 week instead of 24 hours.", prereqSet:"Sixth Sense", prereqRank:3, action:"Standard", duration:"Instant", cost:"10" },
  { label:"Cosmic Awareness (Sixth Sense)", desc:"Prereq: Microscopic Awareness. The character can sense selected things at any distance, as long as the target is in the same universe.", prereqSet:"Sixth Sense", prereqRank:4, action:"Standard", duration:"Concentration", cost:"15" },
  { label:"Postcognition 3", desc:"Prereq: Postcognition 2. Functions as Postcognition 1 but can target any 24-hour period within the past year.", prereqSet:"Sixth Sense", prereqRank:4, action:"Standard", duration:"Instant", cost:"10" },
  { label:"Precognition 3", desc:"Prereq: Precognition 2. Functions as Precognition 1 but looks ahead 1 month instead of 1 week.", prereqSet:"Sixth Sense", prereqRank:4, action:"Standard", duration:"Instant", cost:"15" },
  { label:"Postcognition 4", desc:"Prereq: Postcognition 3. Functions as Postcognition 1 but can target any 1-week period within the last century.", prereqSet:"Sixth Sense", prereqRank:5, action:"Standard", duration:"Instant", cost:"20" },
  { label:"Precognition 4", desc:"Prereq: Precognition 3. Functions as Precognition 1 but looks ahead 1 year instead of 1 month.", prereqSet:"Sixth Sense", prereqRank:5, action:"Standard", duration:"Instant", cost:"20" },

  // ── Spider-Powers ─────────────────────────────────────────────────────────
  { label:"Venom Bash", desc:"Make a bare-handed Melee attack. On a success it does Health damage. On a Fantastic success it does double damage and if the target takes at least 1 Health damage they are also stunned for one round.", prereqSet:"Spider-Powers", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Razorwebs", desc:"Prereq: Webcasting. Make an Agility attack on an enemy at up to 10 spaces. On a success the webbing does Health damage. On a Fantastic success the attack also causes bleeding.", prereqSet:"Spider-Powers", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Stick Around", desc:"Prereq: Wallcrawling. Cause two things to be stuck to each other (as Wallcrawling sticks a character to surfaces) within 1 space per rank. Breaking the bond requires a non-combat Melee vs. TN 16 check. The character can end it voluntarily at any time.", prereqSet:"Spider-Powers", prereqRank:2, action:"Standard or Reaction", duration:"Concentration", cost:"10" },
  { label:"Venom Sword", desc:"Prereq: Venom Blast. Create a sword from bioelectricity. Targets any enemy within reach, adding +2 to Melee damage multiplier. On a Fantastic success, double damage and target is stunned for one round if they take any damage. Does not stack with other such bonuses.", prereqSet:"Spider-Powers", prereqRank:2, action:"Standard or Reaction", duration:"Concentration", cost:"5" },
  { label:"Repulse", desc:"Prereq: Stick Around. Force something touching or nearly touching the character away (reverse of Stick Around). A resisting character must make non-combat Melee vs. TN 16. If used to Hover, maximum altitude is 1 space. Adds 1 space to Jump Speed per rank.", prereqSet:"Spider-Powers", prereqRank:3, action:"Standard, movement, or reaction", duration:"Instant", cost:"5" },
  { label:"Venom Burst", desc:"Prereq: Venom Bash. Pound the ground, arching bioelectricity outward. Make a single Melee check against the Melee defense of all foes within 5 spaces. On a success, affected targets are knocked prone. On a Fantastic success, they also take half Health damage.", prereqSet:"Spider-Powers", prereqRank:3, action:"Standard", duration:"Instant", cost:"10" },

  // ── Teleportation ─────────────────────────────────────────────────────────
  { label:"Telespot", desc:"Prereq: Teleport 1. As a standard action, deploy teleportals to attack or affect targets within 10 spaces per rank using the same action. As a reaction to a physical attack, deflect it: non-Fantastic attacks are deflected automatically; to redirect, make Agility vs. new target's Agility defense — success applies original damage, Fantastic doubles it, failure hits the character instead.", prereqSet:"Teleportation", prereqRank:2, action:"Standard or Reaction", duration:"Instant", cost:"5" },
  { label:"Swap Places", desc:"Swap places with another person visible within 2 spaces per rank. When the effect ends, both swap back. If the target is unwilling, make an Ego check vs. the target's Vigilance defense.", prereqSet:"Teleportation", prereqRank:0, action:"Standard or Reaction", duration:"Concentration", cost:"0" },
  { label:"Swap Items", desc:"Prereq: Swap Places. Swap items on the character with items on another person visible within 2 spaces per rank. Can include weapons, clothing, or anything on but not attached to the other person. When the effect ends, swapped items return. If the target is unwilling, make an Ego check vs. the target's Vigilance defense.", prereqSet:"Teleportation", prereqRank:0, action:"Standard or Reaction", duration:"Concentration", cost:"0" },
  { label:"Swap Status", desc:"Prereq: Swap Items. Swap status with a visible target within 2 spaces per rank. Can swap all or selectively: Lost Health, Lost Focus, any Condition, Occupation, Traits, or Tags. If the target is unwilling, make an Ego check vs. the target's Vigilance defense.", prereqSet:"Teleportation", prereqRank:2, action:"Standard or Reaction", duration:"Concentration", cost:"5" },

  // ── Telepathy ─────────────────────────────────────────────────────────────
  { label:"Copy Psyche", desc:"Prereq: Information Upload. The character can copy the mind of a person with whom they have established a telepathic link and store it in their own mind.", prereqSet:"Telepathy", prereqRank:4, action:"", duration:"Instant", cost:"15" },

  // ── Translation ───────────────────────────────────────────────────────────
  { label:"Understand Body Language", desc:"When encountering a culture's body language for the first time, make Logic vs. TN 13 (edge if any version of that culture's language is known). On success, understand and emulate it. On Fantastic success, permanently understood. Also reveals intent of species using other communication forms.", prereqSet:"Translation", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Understand Sign Language", desc:"When encountering an unknown sign language for the first time, make Logic vs. TN 13 (edge if another version is known). On success, understand and sign in it. On Fantastic success, permanently understood — never need to check again.", prereqSet:"Translation", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Understand Spoken Language", desc:"When encountering an unknown spoken language for the first time, make Logic vs. TN 13 (edge if another version is known). On success, understand and speak it. On Fantastic success, permanently understood — never need to check again.", prereqSet:"Translation", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Understand Unusual Communication", desc:"When encountering a form of communication not based on hearing, vision, or code (e.g., scent, touch), make Logic vs. TN 13 (edge if any other communication form is known). On success, understand and use it. On Fantastic success, permanently understood.", prereqSet:"Translation", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Understand Written Language", desc:"When encountering an unknown written language for the first time, make Logic vs. TN 13 (edge if another version is known). On success, read and write the language. On Fantastic success, permanently understood — never need to check again.", prereqSet:"Translation", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Understand Code", desc:"Prereq: Understand Written Language. When encountering an unknown code for the first time, make Logic vs. TN 13 (edge if any version of the base language is known). On success, understand and communicate in the code. On Fantastic success, permanently understood. Also works on digital data.", prereqSet:"Translation", prereqRank:0, action:"Standard", duration:"Instant", cost:"0" },
  { label:"Detect Lie", desc:"Prereq: Understand Body Language. When someone communicates in a form the character can understand, make Ego check vs. the communicator's Ego defense. On success, know if they are lying. On Fantastic success, also know why. Only works on communicators who know they are lying.", prereqSet:"Translation", prereqRank:2, action:"Standard or Reaction", duration:"Instant", cost:"5" },
  { label:"Indecipherable", desc:"Prereq: Understand Spoken Language + Understand Unusual Communication. The character has constructed an internal language only they can understand. They think entirely in this language, rendering them effectively immune to telepathic powers like Mind Reading or Mind Interrogation.", prereqSet:"Translation", prereqRank:3, action:"", duration:"Permanent", cost:"0" },

  // ── Narrative Powers ──────────────────────────────────────────────────────
  { label:"Absorption", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Reality Manipulation", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Corrupting Touch", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Magic Masks", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Cannot Lose", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"DNA Manipulation", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Duplicate Self", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Instant Evolution", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
  { label:"Restart", desc:"narrative power", prereqSet:"", prereqRank:0, action:"", duration:"", cost:"0" },
];

// ═══════════════════════════════════════════════════════════════════════════════
//  CONSTANTS & HELPERS
// ═══════════════════════════════════════════════════════════════════════════════

const ABILITY_MIN  = -3;
const abilityMax   = rank => 3 + rank;
const totalPP      = rank => 4 * rank;
const totalAP      = (rank, extraAP) => 5 * rank + extraAP;
const RANK_LABELS  = ["","Basic","Marvel","Amazing","Superior","Ultimate","Omega"];

// All 6 ability rows for the table
const ABILITY_ROWS = [
  { id:"melee",      label:"Melee",      hasDmg:true  },
  { id:"agility",    label:"Agility",    hasDmg:true  },
  { id:"resilience", label:"Resilience", hasDmg:true },
  { id:"vigilance",  label:"Vigilance",  hasDmg:true },
  { id:"ego",        label:"Ego",        hasDmg:true  },
  { id:"logic",      label:"Logic",      hasDmg:true  },
];
// The 6 abilities that appear in the DAMAGE section
const DMG_ABILITIES = ABILITY_ROWS.filter(a => a.hasDmg);

function autoGrantsFor(originLabel, occLabel) {
  const o = ORIGINS.find(x => x.label === originLabel);
  const c = OCCUPATIONS.find(x => x.label === occLabel);
  return {
    traits: [...new Set([...(o?.traits??[]),...(c?.traits??[])])],
    tags:   [...new Set([...(o?.tags??[]),  ...(c?.tags??[])])],
    powers: [...new Set([...(o?.powers??[]),...(c?.powers??[])])],
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
//  CSS
// ═══════════════════════════════════════════════════════════════════════════════

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Barlow+Condensed:wght@400;600;700&family=Barlow:wght@400;500&display=swap');
  :root {
    --red:#E3001B;--gold:#FFD000;--dark:#0A0A0A;
    --panel:#161616;--panel2:#1f1f1f;--panel3:#242424;
    --border:#2e2e2e;--text:#EFEFEF;--muted:#666;--green:#00c87a;--blue:#4a9eff;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:var(--dark);color:var(--text);font-family:'Barlow',sans-serif;min-height:100vh;}
  input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;}
  input[type=number]{-moz-appearance:textfield;}
  ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:var(--panel);}::-webkit-scrollbar-thumb{background:#333;border-radius:3px;}
  textarea{resize:vertical;font-family:'Barlow',sans-serif;}
  .app-wrap{min-height:100vh;background:radial-gradient(ellipse at 10% 20%,rgba(227,0,27,0.04),transparent 50%),radial-gradient(ellipse at 90% 80%,rgba(255,208,0,0.03),transparent 50%),var(--dark);padding:24px 16px 48px;}
  .app-header{text-align:center;margin-bottom:22px;}
  .app-title{font-family:'Bangers',cursive;font-size:clamp(2rem,7vw,4rem);letter-spacing:0.06em;color:var(--red);text-shadow:3px 3px 0 #fff,6px 6px 0 #000;line-height:1;}
  .app-subtitle{font-family:'Barlow Condensed',sans-serif;font-size:0.8rem;letter-spacing:0.3em;text-transform:uppercase;color:var(--gold);margin-top:4px;}
  .title-divider{height:3px;background:linear-gradient(90deg,transparent,var(--red) 30%,var(--gold) 50%,var(--red) 70%,transparent);margin:12px auto 0;max-width:480px;border-radius:2px;}
  .name-bar{max-width:1060px;margin:0 auto 16px;display:flex;gap:12px;flex-wrap:wrap;}
  .name-field{display:flex;flex-direction:column;}
  .name-lbl{font-family:'Barlow Condensed',sans-serif;font-size:0.62rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--muted);margin-bottom:3px;}
  .name-inp{background:var(--panel);border:1px solid var(--border);border-bottom:2px solid var(--red);border-radius:3px 3px 0 0;color:var(--text);font-family:'Bangers',cursive;font-size:1.4rem;letter-spacing:0.06em;padding:7px 12px;outline:none;}
  .name-inp::placeholder{color:var(--muted);}
  .name-inp:focus{border-bottom-color:var(--gold);}
  .pane-grid{max-width:1060px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  @media(max-width:680px){.pane-grid{grid-template-columns:1fr;}.name-bar{flex-direction:column;}}
  .pane{background:var(--panel);border:1px solid var(--border);border-radius:4px;overflow:visible;display:flex;flex-direction:column;}
  .pane-hdr{padding:10px 16px;display:flex;align-items:center;gap:8px;overflow:hidden;border-radius:4px 4px 0 0;}
  .pane-title{font-family:'Bangers',cursive;font-size:1.2rem;letter-spacing:0.08em;color:#fff;}
  .pane-body{padding:14px 16px;flex:1;}
  .micro-lbl{font-family:'Barlow Condensed',sans-serif;font-size:0.62rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--muted);margin-bottom:6px;}
  .section-hdr{background:var(--red);padding:4px 10px;font-family:'Bangers',cursive;font-size:0.9rem;letter-spacing:0.1em;color:#fff;border-radius:2px;margin-bottom:0;}
  .row-div{height:1px;background:linear-gradient(90deg,var(--border),transparent);margin:10px 0;}
  .desc-box{background:var(--panel3);border:1px solid var(--border);border-left:2px solid;border-radius:0 3px 3px 0;padding:8px 12px;font-family:'Barlow',sans-serif;font-size:0.78rem;color:var(--muted);line-height:1.55;margin-top:6px;margin-bottom:4px;font-style:italic;}
  @keyframes fadeIn{from{opacity:0;transform:translateY(-3px);}to{opacity:1;transform:translateY(0);}}

  /* Ability table */
  .ab-table{width:100%;border-collapse:collapse;margin-bottom:0;}
  .ab-table th{font-family:'Barlow Condensed',sans-serif;font-size:0.56rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);padding:3px 4px;text-align:center;border-bottom:1px solid var(--border);}
  .ab-table th.lh{text-align:left;padding-left:2px;}
  .ab-table td{padding:3px 4px;border-bottom:1px solid rgba(255,255,255,0.04);vertical-align:middle;}
  .ab-score-cell{display:flex;align-items:center;justify-content:center;}
  .ab-auto{font-family:'Bangers',cursive;font-size:1.05rem;color:var(--gold);text-align:center;letter-spacing:0.04em;}
  .ab-nc{display:flex;align-items:center;gap:2px;justify-content:center;}
  .ab-nc-val{font-family:'Bangers',cursive;font-size:0.95rem;color:var(--text);min-width:22px;text-align:right;}
  .ab-nc-bonus{width:32px;background:var(--panel2);border:1px solid var(--border);border-radius:2px;color:var(--blue);font-family:'Bangers',cursive;font-size:0.82rem;padding:1px 3px;text-align:center;outline:none;}
  .ab-nc-bonus:focus{border-color:var(--blue);}

  /* Damage section */
  .dmg-section{margin-top:12px;}
  .dmg-row{display:grid;grid-template-columns:56px 1fr;gap:0;align-items:stretch;margin-bottom:6px;border:1px solid var(--border);border-radius:3px;overflow:hidden;}
  .dmg-label{background:var(--red);display:flex;align-items:center;justify-content:center;font-family:'Bangers',cursive;font-size:0.85rem;letter-spacing:0.08em;color:#fff;writing-mode:vertical-rl;text-orientation:mixed;transform:rotate(180deg);padding:6px 0;}
  .dmg-body{background:var(--panel2);padding:6px 9px;display:flex;flex-direction:column;gap:4px;}
  .dmg-inputs{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}
  .dmg-inp-group{display:flex;flex-direction:column;align-items:center;gap:2px;}
  .dmg-inp-lbl{font-family:'Barlow Condensed',sans-serif;font-size:0.55rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--muted);}
  .dmg-inp{width:38px;background:var(--panel3);border:1px solid var(--border);border-radius:2px;color:var(--text);font-family:'Bangers',cursive;font-size:0.9rem;padding:2px 4px;text-align:center;outline:none;}
  .dmg-inp:focus{border-color:var(--gold);}
  .dmg-inp.active{border-color:var(--gold);color:var(--gold);}
  .dmg-formula{font-family:'Barlow Condensed',sans-serif;font-size:0.7rem;color:var(--muted);display:flex;align-items:center;gap:4px;margin-top:2px;}
  .dmg-formula .dmarvel{color:var(--red);font-weight:700;font-size:0.8rem;}
  .dmg-formula .mult{color:var(--gold);font-family:'Bangers',cursive;font-size:1rem;}
  .dmg-formula .ability{color:var(--text);font-family:'Bangers',cursive;font-size:1rem;}
  .dmg-active-bonus{font-size:0.58rem;padding:1px 5px;border-radius:3px;font-family:'Barlow Condensed',sans-serif;letter-spacing:0.06em;}

  /* Vitals strip */
  .vitals-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;}
  .vital-box{background:var(--panel2);border:1px solid var(--border);border-radius:3px;padding:5px 8px;}
  .vital-lbl{font-family:'Barlow Condensed',sans-serif;font-size:0.54rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--muted);margin-bottom:2px;}
  .vital-val{font-family:'Bangers',cursive;font-size:1.05rem;color:var(--gold);letter-spacing:0.04em;}
  .vital-inp{width:100%;background:transparent;border:none;border-bottom:1px solid var(--border);color:var(--gold);font-family:'Bangers',cursive;font-size:1rem;outline:none;padding:1px 2px;}
  .vital-inp::placeholder{color:var(--muted);font-size:0.8rem;}
  .vital-sub{font-family:'Barlow Condensed',sans-serif;font-size:0.58rem;color:var(--muted);margin-top:1px;}

  /* Budget bar */
  .budget-wrap{background:var(--panel2);border:1px solid var(--border);border-radius:3px;padding:7px 10px;margin-bottom:10px;}

  /* Chip styles */
  .chip-auto-green{display:flex;align-items:center;border-radius:20px;border:1px solid rgba(0,200,122,0.5);background:rgba(0,200,122,0.08);overflow:hidden;cursor:pointer;}
  .chip-auto-green .lbl{padding:3px 8px 3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:0.74rem;color:var(--green);letter-spacing:0.03em;}
  .chip-auto-green .src{padding:2px 8px;font-family:'Barlow Condensed',sans-serif;font-size:0.58rem;color:rgba(0,200,122,0.55);border-left:1px solid rgba(0,200,122,0.2);letter-spacing:0.05em;text-transform:uppercase;}
  .chip-auto-blue{display:flex;align-items:center;border-radius:20px;border:1px solid rgba(74,158,255,0.5);background:rgba(74,158,255,0.08);overflow:hidden;cursor:pointer;}
  .chip-auto-blue .lbl{padding:3px 8px 3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:0.74rem;color:var(--blue);letter-spacing:0.03em;}
  .chip-auto-blue .src{padding:2px 8px;font-family:'Barlow Condensed',sans-serif;font-size:0.58rem;color:rgba(74,158,255,0.5);border-left:1px solid rgba(74,158,255,0.2);letter-spacing:0.05em;text-transform:uppercase;}
  .chip-manual-red{display:flex;align-items:center;border-radius:20px;border:1px solid var(--red);background:rgba(227,0,27,0.1);overflow:hidden;}
  .chip-manual-red .lbl{padding:3px 8px 3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:0.74rem;color:var(--red);letter-spacing:0.03em;cursor:pointer;}
  .chip-manual-red .rmv{padding:3px 8px 3px 4px;color:rgba(227,0,27,0.45);cursor:pointer;font-size:0.6rem;border-left:1px solid rgba(227,0,27,0.2);}
  .chip-manual-gold{display:flex;align-items:center;border-radius:20px;border:1px solid var(--gold);background:rgba(255,208,0,0.08);overflow:hidden;}
  .chip-manual-gold .lbl{padding:3px 8px 3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:0.74rem;color:var(--gold);letter-spacing:0.03em;cursor:pointer;}
  .chip-manual-gold .rmv{padding:3px 8px 3px 4px;color:rgba(255,208,0,0.4);cursor:pointer;font-size:0.6rem;border-left:1px solid rgba(255,208,0,0.2);}
  .chip-origin-power{display:flex;align-items:center;border-radius:20px;border:1px solid rgba(74,158,255,0.4);background:rgba(74,158,255,0.06);overflow:hidden;cursor:pointer;}
  .chip-origin-power .lbl{padding:3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:0.72rem;color:var(--blue);letter-spacing:0.03em;}

  @media print{.no-print{display:none!important;}body{background:white;}.app-wrap{background:white;padding:0;}}
`;

// ═══════════════════════════════════════════════════════════════════════════════
//  SHARED PRIMITIVES
// ═══════════════════════════════════════════════════════════════════════════════

function Pill({ color="var(--red)" }) {
  return <div style={{ width:4,height:20,background:color,borderRadius:2,flexShrink:0 }}/>;
}

function Stepper({ value, onChange, min, max, color="var(--gold)", size="normal" }) {
  const s=size==="small"; const d=s?20:24;
  return (
    <div style={{ display:"flex",alignItems:"center",gap:s?5:6 }}>
      <button onClick={()=>onChange(Math.max(min,value-1))} disabled={value<=min}
        style={{ width:d,height:d,borderRadius:"50%",border:"1px solid var(--border)",background:"var(--panel2)",color:"var(--text)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center",padding:0,opacity:value<=min?0.3:1 }}>−</button>
      <span style={{ fontFamily:"'Bangers',cursive",fontSize:s?"1rem":"1.2rem",color,minWidth:s?20:28,textAlign:"center",lineHeight:1 }}>{value}</span>
      <button onClick={()=>onChange(Math.min(max,value+1))} disabled={value>=max}
        style={{ width:d,height:d,borderRadius:"50%",border:"1px solid var(--border)",background:"var(--panel2)",color:"var(--text)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center",padding:0,opacity:value>=max?0.3:1 }}>+</button>
    </div>
  );
}

function BudgetBar({ spent, total, label, color }) {
  const pct=total>0?Math.min(100,(spent/total)*100):0; const over=spent>total;
  return (
    <>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
        <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.66rem",letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--muted)" }}>{label}</span>
        <span style={{ fontFamily:"'Bangers',cursive",fontSize:"0.9rem",color:over?"var(--red)":color }}>{spent} / {total}{over?" ⚠":""}</span>
      </div>
      <div style={{ height:4,background:"var(--panel3)",borderRadius:3,overflow:"hidden" }}>
        <div style={{ height:"100%",width:`${pct}%`,background:over?"var(--red)":`linear-gradient(90deg,${color},${color}cc)`,borderRadius:3,transition:"width 0.3s" }}/>
      </div>
    </>
  );
}

function DescBox({ label, desc, color }) {
  return (
    <div className="desc-box" style={{ borderLeftColor:color,animation:"fadeIn 0.15s ease" }}>
      <strong style={{ color:"var(--text)",fontStyle:"normal",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:"0.05em" }}>{label}</strong>
      <br/>{desc}
    </div>
  );
}

function AutoChip({ label, source, colorClass, onFocus }) {
  return (
    <div className={colorClass} onClick={onFocus} title="Click to view description">
      <span className="lbl">🔒 {label}</span>
      {source&&<span className="src">{source}</span>}
    </div>
  );
}

// ── Single-select dropdown ─────────────────────────────────────────────────────
function SingleSelectDropdown({ label, options, value, onChange, accentColor="var(--gold)" }) {
  const [open,setOpen]=useState(false); const [show,setShow]=useState(false);
  const ref=useRef();
  useEffect(()=>{ const h=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false);}; document.addEventListener("mousedown",h); return()=>document.removeEventListener("mousedown",h); },[]);
  const item=options.find(o=>o.label===value);
  return (
    <div style={{ marginBottom:14 }} ref={ref}>
      <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.67rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--gold)",marginBottom:6 }}>{label}</div>
      {value&&(
        <div style={{ marginBottom:6 }}>
          <div style={{ display:"flex",alignItems:"center",borderRadius:20,border:`1px solid ${accentColor}`,background:"rgba(255,208,0,0.08)",width:"fit-content",overflow:"hidden" }}>
            <span style={{ padding:"3px 10px",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.8rem",color:"var(--gold)" }}>{value}</span>
            {item?.desc&&<span onClick={()=>setShow(s=>!s)} style={{ padding:"3px 6px",color:"rgba(255,208,0,0.45)",cursor:"pointer",fontSize:"0.6rem",borderLeft:"1px solid rgba(255,208,0,0.2)" }}>ℹ</span>}
            <span onClick={()=>{onChange(null);setShow(false);}} style={{ padding:"3px 8px 3px 5px",color:"rgba(255,208,0,0.45)",cursor:"pointer",fontSize:"0.6rem",borderLeft:"1px solid rgba(255,208,0,0.2)" }}>✕</span>
          </div>
          {show&&item?.desc&&<DescBox label={value} desc={item.desc} color={accentColor}/>}
        </div>
      )}
      <div onClick={()=>setOpen(o=>!o)}
        style={{ background:"var(--panel2)",border:`1px solid ${open?accentColor:value?accentColor:"var(--border)"}`,borderRadius:3,padding:"7px 11px",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.82rem",color:value?"var(--muted)":"var(--text)",opacity:value?0.7:1 }}>
        <span>{value?"Change…":`Select ${label.toLowerCase()}…`}</span>
        <span style={{ color:"var(--muted)",fontSize:"0.65rem" }}>{open?"▲":"▼"}</span>
      </div>
      {open&&(
        <div style={{ position:"absolute",zIndex:100,width:"100%",background:"#1e1e1e",border:`1px solid ${accentColor}`,borderTop:"none",borderRadius:"0 0 3px 3px",maxHeight:220,overflowY:"auto",boxShadow:"0 8px 24px rgba(0,0,0,0.7)" }}>
          {options.map(opt=>(
            <div key={opt.label} onClick={()=>{onChange(opt.label);setOpen(false);setShow(false);}}
              style={{ padding:"7px 12px",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:8,background:value===opt.label?"rgba(255,208,0,0.08)":"transparent",fontFamily:"'Barlow',sans-serif",fontSize:"0.82rem",color:value===opt.label?"var(--gold)":"var(--text)",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
              <div style={{ width:13,height:13,borderRadius:"50%",border:`1.5px solid ${value===opt.label?"var(--gold)":"var(--border)"}`,background:value===opt.label?"var(--gold)":"transparent",flexShrink:0,marginTop:2 }}/>
              <div>
                <div>{opt.label}</div>
                {opt.desc&&<div style={{ fontSize:"0.7rem",color:"var(--muted)",marginTop:2,lineHeight:1.35 }}>{opt.desc.substring(0,80)}{opt.desc.length>80?"…":""}</div>}
                {(opt.traits?.length||opt.tags?.length||opt.powers?.length)>0&&(
                  <div style={{ marginTop:3,display:"flex",flexDirection:"column",gap:2 }}>
                    {opt.traits?.length>0&&<div style={{ fontSize:"0.67rem",color:"var(--green)" }}>Traits: {opt.traits.join(", ")}</div>}
                    {opt.tags?.length>0&&<div style={{ fontSize:"0.67rem",color:"var(--blue)" }}>Tags: {opt.tags.join(", ")}</div>}
                    {opt.powers?.length>0&&<div style={{ fontSize:"0.67rem",color:"rgba(74,158,255,0.7)" }}>Powers: {opt.powers.join(", ")}</div>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  PANE 1 — ABILITIES & DAMAGE
// ═══════════════════════════════════════════════════════════════════════════════

function AbilitiesPane({ rank, onRankChange, scores, onScore, budget, spentAP, ncBonuses, onNcBonus, dmgPwr, onDmgPwr, dmgWpn, onDmgWpn }) {

  const health     = scores.resilience * 30;
  const focus      = scores.vigilance  * 30;
  const [healthDR,  setHDR]  = useState("");
  const [focusDR,   setFDR]  = useState("");
  const [karma,     setKarma]= useState("");
  const [initMod,   setInit] = useState("");
  const [runSpd,    setRun]  = useState("");
  const [climbSpd,  setClimb]= useState("");
  const [swimSpd,   setSwim] = useState("");
  const [jumpHt,    setJump] = useState("");

  const remainAP = budget - spentAP;

  // Damage multiplier = rank + max(powerBonus, weaponBonus)
  const multiplier = id => {
    const pw = parseInt(dmgPwr[id])||0;
    const wp = parseInt(dmgWpn[id])||0;
    return rank + Math.max(pw, wp);
  };

  const VitalInp = ({ val, set, placeholder }) => (
    <input className="vital-inp" value={val} onChange={e=>set(e.target.value)}
      placeholder={placeholder} type="number"/>
  );

  const colHdr = (txt, title) => (
    <th title={title}>{txt}</th>
  );

  return (
    <div className="pane">
      <div className="pane-hdr" style={{ background:"linear-gradient(135deg,#1a0000,#2a0a0a)",borderBottom:"2px solid var(--red)" }}>
        <Pill color="var(--red)"/>
        <span className="pane-title">Abilities & Damage</span>
        <div style={{ marginLeft:"auto",display:"flex",alignItems:"center",gap:8 }}>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.56rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--muted)" }}>Rank</div>
            <div style={{ fontFamily:"'Bangers',cursive",fontSize:"0.8rem",color:"var(--muted)",lineHeight:1 }}>{RANK_LABELS[rank]}</div>
          </div>
          <Stepper value={rank} onChange={onRankChange} min={1} max={6} color="var(--red)" size="small"/>
        </div>
      </div>

      <div className="pane-body" style={{ overflowY:"auto" }}>

        {/* ── Budget bar ── */}
        <div className="budget-wrap">
          <BudgetBar spent={spentAP} total={budget}
            label={`Ability Points — ${remainAP>=0?remainAP+" left":"over "+Math.abs(remainAP)}`}
            color="var(--gold)"/>
          <div style={{ marginTop:4,fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--muted)" }}>
            Range −3 to +{abilityMax(rank)} · {budget} pts total
          </div>
        </div>

        {/* ── Vitals strip ── */}
        <div className="vitals-grid">
          {/* Health */}
          <div className="vital-box" style={{ borderBottom:"2px solid var(--red)" }}>
            <div className="vital-lbl">Health</div>
            <div className="vital-val">{health}</div>
            <div className="vital-sub">Resilience × 30</div>
            <div style={{ display:"flex",alignItems:"center",gap:4,marginTop:4 }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.54rem",color:"var(--muted)",letterSpacing:"0.1em",textTransform:"uppercase" }}>DR:</span>
              <VitalInp val={healthDR} set={setHDR} placeholder="—"/>
            </div>
          </div>
          {/* Focus */}
          <div className="vital-box" style={{ borderBottom:"2px solid var(--gold)" }}>
            <div className="vital-lbl">Focus</div>
            <div className="vital-val" style={{ color:"var(--gold)" }}>{focus}</div>
            <div className="vital-sub">Vigilance × 30</div>
            <div style={{ display:"flex",alignItems:"center",gap:4,marginTop:4 }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.54rem",color:"var(--muted)",letterSpacing:"0.1em",textTransform:"uppercase" }}>DR:</span>
              <VitalInp val={focusDR} set={setFDR} placeholder="—"/>
            </div>
          </div>
          {/* Karma / Initiative */}
          <div className="vital-box">
            <div className="vital-lbl">Karma</div>
            <VitalInp val={karma} set={setKarma} placeholder="—"/>
            <div style={{ height:6 }}/>
            <div className="vital-lbl">Initiative Mod</div>
            <VitalInp val={initMod} set={setInit} placeholder="—"/>
          </div>
          {/* Speed */}
          <div className="vital-box" style={{ gridColumn:"1/-1" }}>
            <div className="vital-lbl" style={{ marginBottom:4 }}>Speed</div>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6 }}>
              {[["Run",runSpd,setRun],["Climb",climbSpd,setClimb],["Swim",swimSpd,setSwim],["Jump",jumpHt,setJump]].map(([l,v,s])=>(
                <div key={l}>
                  <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.54rem",color:"var(--muted)",letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:2 }}>{l}</div>
                  <VitalInp val={v} set={s} placeholder="—"/>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── ABILITIES table ── */}
        <div className="section-hdr">ABILITIES</div>
        <table className="ab-table">
          <thead>
            <tr>
              <th className="lh" style={{ width:"30%" }}></th>
              {colHdr("Ability Score","The stat value the player sets")}
              {colHdr("Defense Score","Ability Score + 10 (auto)")}
              {colHdr("Non-Combat","Score + power bonus")}
            </tr>
          </thead>
          <tbody>
            {ABILITY_ROWS.map(a=>{
              const score   = scores[a.id];
              const defense = score + 10;
              const ncBonus = parseInt(ncBonuses[a.id])||0;
              const ncTotal = score + ncBonus;
              return (
                <tr key={a.id}>
                  <td>
                    <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.75rem",letterSpacing:"0.08em",textTransform:"uppercase",color:score<0?"#d07070":score>0?"var(--text)":"var(--muted)" }}>{a.label}</span>
                  </td>
                  <td>
                    <div className="ab-score-cell">
                      <Stepper value={score} onChange={v=>onScore(a.id,v)} min={ABILITY_MIN} max={abilityMax(rank)}
                        color={score<0?"#d07070":"var(--gold)"} size="small"/>
                    </div>
                  </td>
                  <td>
                    <div className="ab-auto">{defense}</div>
                  </td>
                  <td>
                    <div className="ab-nc">
                      <span className="ab-nc-val">{ncTotal}</span>
                      <span style={{ color:"var(--muted)",fontSize:"0.7rem" }}>+</span>
                      <input className="ab-nc-bonus" type="number" value={ncBonuses[a.id]}
                        onChange={e=>onNcBonus(a.id,e.target.value)} placeholder="0"
                        title="Enter power bonus to non-combat checks"/>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* ── DAMAGE section ── */}
        <div className="dmg-section">
          <div className="section-hdr" style={{ marginTop:12 }}>DAMAGE</div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--muted)",letterSpacing:"0.06em",padding:"4px 2px 6px",lineHeight:1.5 }}>
            dMarvel × (Rank + highest bonus) + Ability Score · Power or weapon bonus — whichever is higher, not both
          </div>
          {DMG_ABILITIES.map(a=>{
            const pw      = parseInt(dmgPwr[a.id])||0;
            const wp      = parseInt(dmgWpn[a.id])||0;
            const mult    = rank + Math.max(pw, wp);
            const score   = scores[a.id];
            const pwWins  = pw>0 && pw>=wp;
            const wpWins  = wp>0 && wp>pw;
            return (
              <div key={a.id} className="dmg-row">
                <div className="dmg-label">{a.label}</div>
                <div className="dmg-body">
                  <div className="dmg-inputs">
                    {/* Power bonus */}
                    <div className="dmg-inp-group">
                      <div className="dmg-inp-lbl">Power Bonus</div>
                      <input className={`dmg-inp${pwWins?" active":""}`} type="number" value={dmgPwr[a.id]}
                        onChange={e=>onDmgPwr(a.id,e.target.value)} placeholder="0"
                        title="Bonus to multiplier from powers"/>
                    </div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.65rem",color:"var(--muted)",alignSelf:"flex-end",paddingBottom:3 }}>vs</div>
                    {/* Weapon bonus */}
                    <div className="dmg-inp-group">
                      <div className="dmg-inp-lbl">Weapon Bonus</div>
                      <input className={`dmg-inp${wpWins?" active":""}`} type="number" value={dmgWpn[a.id]}
                        onChange={e=>onDmgWpn(a.id,e.target.value)} placeholder="0"
                        title="Bonus to multiplier from weapons"/>
                    </div>
                    {/* Active indicator */}
                    {(pwWins||wpWins)&&(
                      <span className="dmg-active-bonus"
                        style={{ background:pwWins?"rgba(74,158,255,0.1)":"rgba(255,208,0,0.1)",color:pwWins?"var(--blue)":"var(--gold)",border:`1px solid ${pwWins?"rgba(74,158,255,0.3)":"rgba(255,208,0,0.3)"}`,alignSelf:"flex-end",marginBottom:2 }}>
                        {pwWins?"⚡ power":"🗡 weapon"} used
                      </span>
                    )}
                  </div>
                  {/* Formula display */}
                  <div className="dmg-formula">
                    <span className="dmarvel">dMarvel</span>
                    <span style={{ color:"var(--muted)" }}>×</span>
                    <span className="mult">{mult}</span>
                    <span style={{ color:"var(--muted)",fontSize:"0.65rem" }}>(Rank {rank}{Math.max(pw,wp)>0?` + ${Math.max(pw,wp)}`:""})</span>
                    <span style={{ color:"var(--muted)" }}>+</span>
                    <span className="ability">{score>=0?score:score}</span>
                    <span style={{ color:"var(--muted)",fontSize:"0.6rem" }}>({a.label})</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  PANE 3 — TRAITS & TAGS
// ═══════════════════════════════════════════════════════════════════════════════

function TraitsTagsPane({ autoTraits, autoTags, manualTraits, setManualTraits, manualSlots, manualTags, setManualTags, tagsBaseMax, setTagsBaseMax }) {
  const [traitOpen,setTO]=useState(false); const [tagOpen,setTagO]=useState(false);
  const [focusedTrait,setFT]=useState(null); const [focusedTag,setFG]=useState(null);
  const trRef=useRef(); const tgRef=useRef();
  useEffect(()=>{
    const h=e=>{ if(trRef.current&&!trRef.current.contains(e.target))setTO(false); if(tgRef.current&&!tgRef.current.contains(e.target))setTagO(false); };
    document.addEventListener("mousedown",h); return()=>document.removeEventListener("mousedown",h);
  },[]);
  const availTraits=TRAITS.filter(t=>!autoTraits.includes(t.label)&&!manualTraits.includes(t.label));
  const atManMax=manualTraits.length>=manualSlots;
  const atTagMax=manualTags.length>=tagsBaseMax;
  const traitSrc=t=>{ const o=ORIGINS.find(x=>x.traits?.includes(t)); const c=OCCUPATIONS.find(x=>x.traits?.includes(t)); if(o&&c)return"Origin & Occ."; if(o)return"Origin"; if(c)return"Occupation"; return""; };
  const tagSrc=t=>{ const o=ORIGINS.find(x=>x.tags?.includes(t)); const c=OCCUPATIONS.find(x=>x.tags?.includes(t)); if(o&&c)return"Origin & Occ."; if(o)return"Origin"; if(c)return"Occupation"; return""; };
  const ftd=TRAITS.find(t=>t.label===focusedTrait); const fgd=TAGS.find(t=>t.label===focusedTag);

  const DropRow=({opt,onClick})=>(
    <div onClick={onClick} style={{ padding:"7px 12px",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:8,fontFamily:"'Barlow',sans-serif",fontSize:"0.82rem",color:"var(--text)",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ width:13,height:13,borderRadius:2,border:"1.5px solid var(--border)",background:"transparent",flexShrink:0,marginTop:2 }}/>
      <div><div>{opt.label}</div>{opt.desc&&<div style={{ fontSize:"0.7rem",color:"var(--muted)",marginTop:2,lineHeight:1.35 }}>{opt.desc.substring(0,80)}{opt.desc.length>80?"…":""}</div>}</div>
    </div>
  );
  const DropBtn=({open,onClick,empty,label,disabled})=>(
    <div onClick={onClick} style={{ background:"var(--panel2)",border:`1px solid ${open?"var(--red)":"var(--border)"}`,borderRadius:3,padding:"7px 11px",cursor:disabled?"default":"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.82rem",color:disabled?"var(--muted)":"var(--text)",opacity:disabled?0.6:1 }}>
      <span>{empty}</span><span style={{ color:"var(--muted)",fontSize:"0.65rem" }}>{open?"▲":"▼"}</span>
    </div>
  );

  return (
    <div className="pane">
      <div className="pane-hdr" style={{ background:"linear-gradient(135deg,#1a0000,#2a0a0a)",borderBottom:"2px solid var(--red)" }}>
        <Pill color="var(--red)"/><span className="pane-title">Traits & Tags</span>
      </div>
      <div className="pane-body">
        {/* Auto traits */}
        <div style={{ marginBottom:10 }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6 }}>
            <div className="micro-lbl" style={{ marginBottom:0 }}>Auto-Granted Traits</div>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--green)" }}>from origin & occupation</span>
          </div>
          {autoTraits.length===0?<div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.74rem",color:"var(--muted)",fontStyle:"italic" }}>Select an origin/occupation to auto-fill traits.</div>:(
            <div style={{ display:"flex",flexWrap:"wrap",gap:5 }}>
              {autoTraits.map(t=><AutoChip key={t} label={t} source={traitSrc(t)} colorClass="chip-auto-green" onFocus={()=>setFT(focusedTrait===t?null:t)}/>)}
            </div>
          )}
          {focusedTrait&&autoTraits.includes(focusedTrait)&&ftd&&<DescBox label={focusedTrait} desc={ftd.desc} color="var(--green)"/>}
        </div>
        <div className="row-div"/>
        {/* Manual traits */}
        <div ref={trRef} style={{ marginBottom:12,position:"relative" }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6 }}>
            <div className="micro-lbl" style={{ marginBottom:0 }}>Additional Traits <span style={{ color:"var(--muted)",marginLeft:4,fontSize:"0.6rem",textTransform:"none",letterSpacing:"normal" }}>({manualTraits.length}/{manualSlots})</span></div>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--muted)" }}>1/rank + PP exchanges</span>
          </div>
          {manualTraits.length>0&&(
            <div style={{ marginBottom:6 }}>
              <div style={{ display:"flex",flexWrap:"wrap",gap:5,marginBottom:4 }}>
                {manualTraits.map(t=><div key={t} className="chip-manual-red"><span className="lbl" onClick={()=>setFT(focusedTrait===t?null:t)}>{t}</span><span className="rmv" onClick={()=>{setManualTraits(a=>a.filter(x=>x!==t));if(focusedTrait===t)setFT(null);}}>✕</span></div>)}
              </div>
              {focusedTrait&&manualTraits.includes(focusedTrait)&&ftd&&<DescBox label={focusedTrait} desc={ftd.desc} color="var(--red)"/>}
            </div>
          )}
          <DropBtn open={traitOpen} onClick={()=>setTO(o=>!o)} disabled={atManMax} empty={manualSlots===0?"No manual slots yet":atManMax?`All ${manualSlots} slot${manualSlots!==1?"s":""} filled`:"Choose a trait…"}/>
          {traitOpen&&!atManMax&&(
            <div style={{ position:"absolute",zIndex:100,width:"100%",background:"#1e1e1e",border:"1px solid var(--red)",borderTop:"none",borderRadius:"0 0 3px 3px",maxHeight:200,overflowY:"auto",boxShadow:"0 8px 24px rgba(0,0,0,0.7)" }}>
              {availTraits.map(opt=><DropRow key={opt.label} opt={opt} onClick={()=>{setManualTraits(a=>[...a,opt.label]);setTO(false);}}/>)}
            </div>
          )}
        </div>
        <div className="row-div"/>
        {/* Auto tags */}
        <div style={{ marginBottom:10 }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6 }}>
            <div className="micro-lbl" style={{ marginBottom:0 }}>Auto-Granted Tags</div>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--blue)" }}>from origin & occupation</span>
          </div>
          {autoTags.length===0?<div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.74rem",color:"var(--muted)",fontStyle:"italic" }}>Select an origin/occupation to auto-fill tags.</div>:(
            <div style={{ display:"flex",flexWrap:"wrap",gap:5 }}>
              {autoTags.map(t=><AutoChip key={t} label={t} source={tagSrc(t)} colorClass="chip-auto-blue" onFocus={()=>setFG(focusedTag===t?null:t)}/>)}
            </div>
          )}
          {focusedTag&&autoTags.includes(focusedTag)&&fgd&&<DescBox label={focusedTag} desc={fgd.desc} color="var(--blue)"/>}
        </div>
        <div className="row-div"/>
        {/* Manual tags */}
        <div ref={tgRef} style={{ position:"relative" }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6 }}>
            <div className="micro-lbl" style={{ marginBottom:0 }}>Additional Tags</div>
            <div style={{ display:"flex",alignItems:"center",gap:5 }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--muted)" }}>max:</span>
              <Stepper value={tagsBaseMax} onChange={setTagsBaseMax} min={0} max={20} size="small" color="var(--gold)"/>
            </div>
          </div>
          {manualTags.length>0&&(
            <div style={{ marginBottom:6 }}>
              <div style={{ display:"flex",flexWrap:"wrap",gap:5,marginBottom:4 }}>
                {manualTags.map(t=><div key={t} className="chip-manual-gold"><span className="lbl" onClick={()=>setFG(focusedTag===t?null:t)}>{t}</span><span className="rmv" onClick={()=>{setManualTags(a=>a.filter(x=>x!==t));if(focusedTag===t)setFG(null);}}>✕</span></div>)}
              </div>
              {focusedTag&&manualTags.includes(focusedTag)&&fgd&&<DescBox label={focusedTag} desc={fgd.desc} color="var(--gold)"/>}
            </div>
          )}
          <div onClick={()=>setTagO(o=>!o)} style={{ background:"var(--panel2)",border:`1px solid ${tagOpen?"var(--gold)":"var(--border)"}`,borderRadius:3,padding:"7px 11px",cursor:atTagMax?"default":"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.82rem",color:atTagMax?"var(--muted)":"var(--text)",opacity:atTagMax?0.6:1 }}>
            <span>{atTagMax?`Max ${tagsBaseMax} additional tags`:"Add a tag…"}</span><span style={{ color:"var(--muted)",fontSize:"0.65rem" }}>{tagOpen?"▲":"▼"}</span>
          </div>
          {tagOpen&&!atTagMax&&(
            <div style={{ position:"absolute",zIndex:100,width:"100%",background:"#1e1e1e",border:"1px solid var(--gold)",borderTop:"none",borderRadius:"0 0 3px 3px",maxHeight:200,overflowY:"auto",boxShadow:"0 8px 24px rgba(0,0,0,0.7)" }}>
              {TAGS.filter(t=>!autoTags.includes(t.label)&&!manualTags.includes(t.label)).map(opt=>(
                <div key={opt.label} onClick={()=>{setManualTags(a=>[...a,opt.label]);setTagO(false);}} style={{ padding:"7px 12px",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:8,fontFamily:"'Barlow',sans-serif",fontSize:"0.82rem",color:"var(--text)",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
                  <div style={{ width:13,height:13,borderRadius:2,border:"1.5px solid var(--border)",background:"transparent",flexShrink:0,marginTop:2 }}/>
                  <div><div>{opt.label}</div>{opt.desc&&<div style={{ fontSize:"0.7rem",color:"var(--muted)",marginTop:2,lineHeight:1.35 }}>{opt.desc.substring(0,80)}{opt.desc.length>80?"…":""}</div>}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  PANE 4 — POWERS
// ═══════════════════════════════════════════════════════════════════════════════

function PowersPane({ rank, originPowers, powerSets, setPowerSets, psMax, setPsMax, powers, setPowers, powersMax, setPowersMax }) {
  const [psOpen,setPsO]=useState(false); const [powOpen,setPowO]=useState(false);
  const [fpS,setFPS]=useState(null); const [fpP,setFPP]=useState(null);
  const psRef=useRef(); const powRef=useRef();
  useEffect(()=>{
    const h=e=>{ if(psRef.current&&!psRef.current.contains(e.target))setPsO(false); if(powRef.current&&!powRef.current.contains(e.target))setPowO(false); };
    document.addEventListener("mousedown",h); return()=>document.removeEventListener("mousedown",h);
  },[]);

  const canSelect = p => {
    const setOk = !p.prereqSet || powerSets.includes(p.prereqSet);
    const rankOk = !p.prereqRank || rank >= p.prereqRank;
    return setOk && rankOk;
  };

  const avOrigin=originPowers.filter(p=>!powers.includes(p));
  const sortedPowers=[...POWERS].sort((a,b)=>{ const aO=originPowers.includes(a.label),bO=originPowers.includes(b.label); return aO&&!bO?-1:!aO&&bO?1:0; });
  const fpsd=POWER_SETS.find(p=>p.label===fpS);
  return (
    <div className="pane">
      <div className="pane-hdr" style={{ background:"linear-gradient(135deg,#1a1500,#1a1800)",borderBottom:"2px solid var(--gold)" }}>
        <Pill color="var(--gold)"/><span className="pane-title">Powers & Power Sets</span>
      </div>
      <div className="pane-body">
        <div style={{ marginBottom:8,fontFamily:"'Barlow',sans-serif",fontSize:"0.76rem",color:"var(--muted)",lineHeight:1.5 }}>
          Each power set and power costs <span style={{ color:"var(--gold)" }}>1 PP</span>. <span style={{ color:"var(--blue)" }}>Blue</span> = unlocked by origin. Basic is always free.
        </div>
        {avOrigin.length>0&&(
          <div style={{ marginBottom:10 }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--blue)",marginBottom:5 }}>Origin Powers Available (1 PP each):</div>
            <div style={{ display:"flex",flexWrap:"wrap",gap:5 }}>
              {avOrigin.map(p=>{ const pData=POWERS.find(x=>x.label===p); const ok=!pData||canSelect(pData); return (
                <div key={p} className="chip-origin-power"
                  onClick={()=>{ if(ok&&powers.length<powersMax)setPowers(a=>[...a,p]); }}
                  title={ok?"Click to select (costs 1 PP)":pData?.prereqSet?`Requires ${pData.prereqSet}${pData.prereqRank>1?` R${pData.prereqRank}`:""}`:undefined}
                  style={{ opacity:ok?1:0.4,cursor:ok?"pointer":"not-allowed" }}>
                  <span className="lbl">{ok?"+ ":"🔒 "}{p}</span>
                </div>
              );})}
            </div>
          </div>
        )}
        <div className="row-div"/>
        {/* Power Sets */}
        <div ref={psRef} style={{ marginBottom:14,position:"relative" }}>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6 }}>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.67rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--gold)" }}>Power Sets</span>
            <div style={{ display:"flex",alignItems:"center",gap:5 }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--muted)" }}>max:</span>
              <Stepper value={psMax} onChange={setPsMax} min={1} max={20} size="small" color="var(--gold)"/>
            </div>
          </div>
          <div style={{ display:"flex",flexWrap:"wrap",gap:5,marginBottom:6 }}>
            {/* Basic — always locked, always on */}
            <div className="chip-auto-green" style={{ cursor:"default" }}>
              <span className="lbl">🔒 Basic</span>
              <span className="src">Always</span>
            </div>
            {powerSets.map(s=><div key={s} className="chip-manual-gold"><span className="lbl" onClick={()=>setFPS(fpS===s?null:s)}>{s}</span><span className="rmv" onClick={()=>{setPowerSets(a=>a.filter(x=>x!==s));if(fpS===s)setFPS(null);}}>✕</span></div>)}
          </div>
          {fpS&&powerSets.includes(fpS)&&fpsd&&<DescBox label={fpS} desc={fpsd.desc} color="var(--gold)"/>}
          <div onClick={()=>setPsO(o=>!o)} style={{ background:"var(--panel2)",border:`1px solid ${psOpen?"var(--gold)":"var(--border)"}`,borderRadius:3,padding:"7px 11px",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.82rem",color:powerSets.length>=psMax?"var(--muted)":"var(--text)" }}>
            <span>{powerSets.length>=psMax?`Max ${psMax} selected`:"Add a power set…"}</span><span style={{ color:"var(--muted)",fontSize:"0.65rem" }}>{psOpen?"▲":"▼"}</span>
          </div>
          {psOpen&&powerSets.length<psMax&&(
            <div style={{ position:"absolute",zIndex:100,width:"100%",background:"#1e1e1e",border:"1px solid var(--gold)",borderTop:"none",borderRadius:"0 0 3px 3px",maxHeight:210,overflowY:"auto",boxShadow:"0 8px 24px rgba(0,0,0,0.7)" }}>
              {POWER_SETS.filter(p=>p.label!=="Basic"&&!powerSets.includes(p.label)).map(opt=>(
                <div key={opt.label} onClick={()=>{setPowerSets(a=>[...a,opt.label]);setPsO(false);}} style={{ padding:"7px 12px",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:8,fontFamily:"'Barlow',sans-serif",fontSize:"0.82rem",color:"var(--text)",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
                  <div style={{ width:13,height:13,borderRadius:2,border:"1.5px solid var(--border)",background:"transparent",flexShrink:0,marginTop:2 }}/>
                  <div><div>{opt.label}</div>{opt.desc&&<div style={{ fontSize:"0.7rem",color:"var(--muted)",marginTop:2,lineHeight:1.35 }}>{opt.desc.substring(0,80)}{opt.desc.length>80?"…":""}</div>}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="row-div"/>
        {/* Powers */}
        <div ref={powRef} style={{ position:"relative" }}>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6 }}>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.67rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--gold)" }}>Powers</span>
            <div style={{ display:"flex",alignItems:"center",gap:5 }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",color:"var(--muted)" }}>max:</span>
              <Stepper value={powersMax} onChange={setPowersMax} min={1} max={30} size="small" color="var(--gold)"/>
            </div>
          </div>
          {powers.length>0&&(
            <div style={{ marginBottom:8,display:"flex",flexDirection:"column",gap:6 }}>
              {powers.map(p=>{
                const isO=originPowers.includes(p);
                const pData=POWERS.find(x=>x.label===p);
                const accentColor=isO?"var(--blue)":"var(--red)";
                const accentBorder=isO?"rgba(74,158,255,0.45)":"rgba(227,0,27,0.5)";
                const accentBg=isO?"rgba(74,158,255,0.06)":"rgba(227,0,27,0.06)";
                return (
                  <div key={p} style={{ background:accentBg,border:`1px solid ${accentBorder}`,borderRadius:4,padding:"8px 10px" }}>
                    {/* Header */}
                    <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6 }}>
                      <span onClick={()=>setFPP(fpP===p?null:p)} style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.82rem",color:accentColor,cursor:"pointer",letterSpacing:"0.04em",fontWeight:600 }}>{p}</span>
                      <div style={{ display:"flex",alignItems:"center",gap:5 }}>
                        {pData?.prereqSet&&<span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.58rem",color:"var(--muted)",background:"var(--panel3)",padding:"1px 7px",borderRadius:10,letterSpacing:"0.05em",whiteSpace:"nowrap" }}>{pData.prereqSet}{pData.prereqRank>0?` R${pData.prereqRank}`:""}</span>}
                        <span onClick={()=>{setPowers(a=>a.filter(x=>x!==p));if(fpP===p)setFPP(null);}} style={{ color:"rgba(227,0,27,0.5)",cursor:"pointer",fontSize:"0.65rem",padding:"0 3px" }}>✕</span>
                      </div>
                    </div>
                    {/* Description (toggle) */}
                    {fpP===p&&pData?.desc&&(
                      <div style={{ fontFamily:"'Barlow',sans-serif",fontSize:"0.73rem",color:"var(--muted)",fontStyle:"italic",lineHeight:1.45,marginBottom:7,paddingBottom:7,borderBottom:"1px solid rgba(255,255,255,0.06)" }}>{pData.desc}</div>
                    )}
                    {/* Action / Duration / Cost — read-only, set in POWERS data */}
                    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:5 }}>
                      {[["action","Action"],["duration","Duration"],["cost","Cost"]].map(([field,lbl])=>(
                        <div key={field}>
                          <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.54rem",letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--muted)",marginBottom:2 }}>{lbl}</div>
                          <div style={{ background:"var(--panel3)",border:"1px solid var(--border)",borderRadius:2,color:pData?.[field]?"var(--text)":"var(--muted)",fontFamily:"'Barlow',sans-serif",fontSize:"0.75rem",padding:"3px 5px",fontStyle:pData?.[field]?"normal":"italic",minHeight:"1.6em" }}>
                            {pData?.[field]||"—"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <div onClick={()=>setPowO(o=>!o)} style={{ background:"var(--panel2)",border:`1px solid ${powOpen?"var(--red)":"var(--border)"}`,borderRadius:3,padding:"7px 11px",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.82rem",color:powers.length>=powersMax?"var(--muted)":"var(--text)" }}>
            <span>{powers.length>=powersMax?`Max ${powersMax} selected`:"Add a power…"}</span><span style={{ color:"var(--muted)",fontSize:"0.65rem" }}>{powOpen?"▲":"▼"}</span>
          </div>
          {powOpen&&powers.length<powersMax&&(
            <div style={{ position:"absolute",zIndex:100,width:"100%",background:"#1e1e1e",border:"1px solid var(--red)",borderTop:"none",borderRadius:"0 0 3px 3px",maxHeight:210,overflowY:"auto",boxShadow:"0 8px 24px rgba(0,0,0,0.7)" }}>
              {sortedPowers.filter(p=>!powers.includes(p.label)).map(opt=>{ const isO=originPowers.includes(opt.label); const ok=canSelect(opt); return(
                <div key={opt.label} onClick={()=>{ if(!ok)return; setPowers(a=>[...a,opt.label]);setPowO(false); }}
                  style={{ padding:"7px 12px",cursor:ok?"pointer":"not-allowed",display:"flex",alignItems:"flex-start",gap:8,background:!ok?"rgba(0,0,0,0.2)":isO?"rgba(74,158,255,0.05)":"transparent",fontFamily:"'Barlow',sans-serif",fontSize:"0.82rem",color:ok?"var(--text)":"var(--muted)",borderBottom:"1px solid rgba(255,255,255,0.04)",opacity:ok?1:0.5 }}>
                  <div style={{ width:13,height:13,borderRadius:2,border:`1.5px solid ${!ok?"var(--muted)":isO?"rgba(74,158,255,0.5)":"var(--border)"}`,background:isO&&ok?"rgba(74,158,255,0.2)":"transparent",flexShrink:0,marginTop:2 }}/>
                  <div>
                    <div style={{ color:!ok?"var(--muted)":isO?"var(--blue)":"var(--text)" }}>
                      {!ok&&"🔒 "}{opt.label}{isO&&ok&&<span style={{ marginLeft:5,fontSize:"0.62rem",color:"rgba(74,158,255,0.6)" }}>◆ origin</span>}
                    </div>
                    {opt.desc&&<div style={{ fontSize:"0.7rem",color:"var(--muted)",marginTop:2,lineHeight:1.35 }}>{opt.desc.substring(0,80)}{opt.desc.length>80?"…":""}</div>}
                    {opt.prereqSet&&<div style={{ fontSize:"0.62rem",color:ok?"rgba(255,208,0,0.55)":"var(--red)",marginTop:1 }}>
                      {ok?"✓":"✗"} Req: {opt.prereqSet}{opt.prereqRank>1?` (Rank ${opt.prereqRank}+)`:""}
                    </div>}
                    {opt.prereqRank>0&&!opt.prereqSet&&rank<opt.prereqRank&&<div style={{ fontSize:"0.62rem",color:"var(--red)",marginTop:1 }}>✗ Requires Rank {opt.prereqRank}+</div>}
                  </div>
                </div>
              );})}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  PP PANEL
// ═══════════════════════════════════════════════════════════════════════════════

function PPPanel({ rank, powerSetsCount, powersCount, extraAP, setExtraAP, extraTraits, setExtraTraits }) {
  const pp=totalPP(rank); const totalSpent=powerSetsCount+powersCount+extraAP+extraTraits;
  const remaining=pp-totalSpent; const thematic=Math.max(0,rank-powerSetsCount); const canAdd=remaining>0;
  return (
    <div style={{ background:"var(--panel)",border:"1px solid var(--border)",borderRadius:4,overflow:"hidden",maxWidth:1060,margin:"14px auto 0" }}>
      <div style={{ background:"linear-gradient(135deg,#081a08,#0a1a0a)",borderBottom:"2px solid var(--green)",padding:"10px 18px",display:"flex",alignItems:"center",flexWrap:"wrap",gap:10 }}>
        <Pill color="var(--green)"/>
        <span style={{ fontFamily:"'Bangers',cursive",fontSize:"1.2rem",letterSpacing:"0.08em",color:"#fff" }}>Power Points</span>
        <div style={{ marginLeft:"auto",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap" }}>
          {thematic>0&&<div style={{ padding:"4px 12px",background:"rgba(0,200,122,0.1)",border:"1px solid rgba(0,200,122,0.3)",borderRadius:3,fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.72rem",color:"var(--green)",letterSpacing:"0.06em" }}>★ Thematic Bonus +{thematic} (using {powerSetsCount} of {rank} sets)</div>}
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.6rem",letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--muted)" }}>Available</div>
            <div style={{ fontFamily:"'Bangers',cursive",fontSize:"1.6rem",lineHeight:1,color:remaining<0?"var(--red)":remaining===0?"var(--gold)":"var(--green)",letterSpacing:"0.05em" }}>{remaining} <span style={{ fontSize:"0.9rem",color:"var(--muted)" }}>/ {pp}</span></div>
          </div>
        </div>
      </div>
      <div style={{ padding:"14px 18px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:12 }}>
        <div style={{ background:"var(--panel2)",border:"1px solid var(--border)",borderRadius:3,padding:"11px 13px" }}>
          <div className="micro-lbl">PP Breakdown</div>
          {[["Power Sets",powerSetsCount,"var(--gold)"],["Powers",powersCount,"var(--gold)"],["→ Ability pts",extraAP,"var(--text)"],["→ Extra Traits",extraTraits,"var(--text)"]].map(([l,v,c])=>(
            <div key={l} style={{ display:"flex",justifyContent:"space-between",padding:"3px 0",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.74rem",color:"var(--muted)" }}>{l}</span>
              <span style={{ fontFamily:"'Bangers',cursive",fontSize:"0.95rem",color:c }}>{v}</span>
            </div>
          ))}
          <div style={{ display:"flex",justifyContent:"space-between",paddingTop:5,marginTop:2 }}>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.74rem",color:"var(--text)" }}>Total Spent</span>
            <span style={{ fontFamily:"'Bangers',cursive",fontSize:"1rem",color:totalSpent>pp?"var(--red)":"var(--text)" }}>{totalSpent}</span>
          </div>
        </div>
        <div style={{ background:"var(--panel2)",border:`1px solid ${extraAP>0?"rgba(255,208,0,0.3)":"var(--border)"}`,borderRadius:3,padding:"11px 13px" }}>
          <div className="micro-lbl">PP → Ability Points</div>
          <div style={{ fontFamily:"'Barlow',sans-serif",fontSize:"0.75rem",color:"var(--muted)",lineHeight:1.45,marginBottom:10 }}>Each PP grants <span style={{ color:"var(--gold)" }}>+1 ability point</span>.</div>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.72rem",color:"var(--text)" }}>PP spent:</span>
            <Stepper value={extraAP} onChange={v=>{if(v<extraAP||canAdd)setExtraAP(Math.max(0,v));}} min={0} max={pp} color="var(--gold)" size="small"/>
          </div>
          {extraAP>0&&<div style={{ marginTop:8,padding:"4px 8px",background:"rgba(255,208,0,0.06)",border:"1px solid rgba(255,208,0,0.18)",borderRadius:3,fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.7rem",color:"var(--gold)" }}>+{extraAP} bonus ability pt{extraAP!==1?"s":""}</div>}
        </div>
        <div style={{ background:"var(--panel2)",border:`1px solid ${extraTraits>0?"rgba(227,0,27,0.3)":"var(--border)"}`,borderRadius:3,padding:"11px 13px" }}>
          <div className="micro-lbl">PP → Extra Trait</div>
          <div style={{ fontFamily:"'Barlow',sans-serif",fontSize:"0.75rem",color:"var(--muted)",lineHeight:1.45,marginBottom:10 }}>Each PP grants <span style={{ color:"var(--red)" }}>+1 trait slot</span>.</div>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.72rem",color:"var(--text)" }}>PP spent:</span>
            <Stepper value={extraTraits} onChange={v=>{if(v<extraTraits||canAdd)setExtraTraits(Math.max(0,v));}} min={0} max={pp} color="var(--red)" size="small"/>
          </div>
          {extraTraits>0&&<div style={{ marginTop:8,padding:"4px 8px",background:"rgba(227,0,27,0.06)",border:"1px solid rgba(227,0,27,0.18)",borderRadius:3,fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.7rem",color:"var(--red)" }}>+{extraTraits} trait slot{extraTraits!==1?"s":""}</div>}
        </div>
        <div style={{ background:"var(--panel2)",border:`1px solid ${thematic>0?"rgba(0,200,122,0.3)":"var(--border)"}`,borderRadius:3,padding:"11px 13px" }}>
          <div className="micro-lbl">Thematic Bonus</div>
          <div style={{ fontFamily:"'Barlow',sans-serif",fontSize:"0.75rem",color:"var(--muted)",lineHeight:1.45,marginBottom:8 }}>Fewer sets than rank earns <span style={{ color:"var(--green)" }}>Rank − Sets</span> bonus.</div>
          {[["Rank",rank],["Sets used",powerSetsCount]].map(([l,v])=>(
            <div key={l} style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.72rem",color:"var(--muted)" }}>{l}</span>
              <span style={{ fontFamily:"'Bangers',cursive",fontSize:"0.95rem",color:"var(--green)" }}>{v}</span>
            </div>
          ))}
          <div style={{ height:1,background:"var(--border)",margin:"5px 0" }}/>
          <div style={{ display:"flex",justifyContent:"space-between" }}>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.72rem",color:"var(--text)" }}>Bonus</span>
            <span style={{ fontFamily:"'Bangers',cursive",fontSize:"1.2rem",color:thematic>0?"var(--green)":"var(--muted)" }}>{thematic>0?`+${thematic}`:"—"}</span>
          </div>
        </div>
      </div>
      {remaining<0&&<div style={{ margin:"0 18px 14px",padding:"7px 12px",background:"rgba(227,0,27,0.07)",border:"1px solid var(--red)",borderRadius:3,fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.77rem",color:"var(--red)" }}>⚠ Over budget by {Math.abs(remaining)} PP at Rank {rank}. Remove selections or increase rank.</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  APP
// ═══════════════════════════════════════════════════════════════════════════════

const initZero = ids => Object.fromEntries(ids.map(id=>[id,"0"]));
const DMG_IDS  = DMG_ABILITIES.map(a=>a.id); // melee, agility, ego, logic

export default function App() {
  const [rank,setRank]         = useState(1);
  const [scores,setScores]     = useState(Object.fromEntries(ABILITY_ROWS.map(a=>[a.id,0])));
  const [extraAP,setExtraAP]   = useState(0);
  const [extraTraits,setExtraT]= useState(0);

  // Non-combat check bonuses (power bonus per ability)
  const [ncBonuses,setNcB] = useState(Object.fromEntries(ABILITY_ROWS.map(a=>[a.id,""])));
  // Damage bonuses: power bonus and weapon bonus per damage ability
  const [dmgPwr,setDmgPwr] = useState(initZero(DMG_IDS));
  const [dmgWpn,setDmgWpn] = useState(initZero(DMG_IDS));

  const [origin,setOriginRaw]       = useState(null);
  const [occupation,setOccRaw]      = useState(null);
  const [manualTraits,setManualT]   = useState([]);
  const [manualTags,setManualG]     = useState([]);
  const [tagsBaseMax,setTagsMax]    = useState(4);
  const [powerSets,setPowerSets]    = useState([]);
  const [psMax,setPsMax]            = useState(2);
  const [powers,setPowers]          = useState([]);
  const [powersMax,setPowersMax]    = useState(6);
  const { traits:autoTraits, tags:autoTags, powers:originPowers } = autoGrantsFor(origin, occupation);

  const setOrigin = val => {
    const {traits:nT,tags:nG}=autoGrantsFor(val,occupation);
    setManualT(a=>a.filter(t=>!nT.includes(t))); setManualG(a=>a.filter(t=>!nG.includes(t))); setOriginRaw(val);
  };
  const setOccupation = val => {
    const {traits:nT,tags:nG}=autoGrantsFor(origin,val);
    setManualT(a=>a.filter(t=>!nT.includes(t))); setManualG(a=>a.filter(t=>!nG.includes(t))); setOccRaw(val);
  };

  const manualSlots = rank + extraTraits;
  const budget      = totalAP(rank, extraAP);
  const spentAP     = Object.values(scores).reduce((a,b)=>a+b,0);

  const handleScore = (id,v) => setScores(s=>({...s,[id]:Math.max(ABILITY_MIN,Math.min(abilityMax(rank),v))}));
  const handleRankChange = r => {
    const cap=abilityMax(r);
    setScores(s=>Object.fromEntries(Object.entries(s).map(([k,v])=>[k,Math.min(v,cap)])));
    setRank(r);
  };
  const handleNcBonus = (id,v) => setNcB(b=>({...b,[id]:v}));
  const handleDmgPwr  = (id,v) => setDmgPwr(d=>({...d,[id]:v}));
  const handleDmgWpn  = (id,v) => setDmgWpn(d=>({...d,[id]:v}));

  return (
    <>
      <style>{css}</style>
      <div className="app-wrap">
        <div className="app-header no-print">
          <div className="app-title">Marvel Multiverse RPG</div>
          <div className="app-subtitle">Character Sheet</div>
          <div className="title-divider"/>
        </div>
        <div className="name-bar">
          <div className="name-field" style={{ flex:"2 1 240px" }}>
            <label className="name-lbl">Hero Name / Codename</label>
            <input className="name-inp" placeholder="e.g. Spider-Man…"/>
          </div>
          <div className="name-field" style={{ flex:"1 1 180px" }}>
            <label className="name-lbl">Real Name</label>
            <input className="name-inp" placeholder="e.g. Peter Parker…"/>
          </div>
        </div>

        <div className="pane-grid">
          {/* PANE 1 */}
          <AbilitiesPane
            rank={rank} onRankChange={handleRankChange}
            scores={scores} onScore={handleScore}
            budget={budget} spentAP={spentAP}
            ncBonuses={ncBonuses} onNcBonus={handleNcBonus}
            dmgPwr={dmgPwr} onDmgPwr={handleDmgPwr}
            dmgWpn={dmgWpn} onDmgWpn={handleDmgWpn}
          />
          {/* PANE 2 */}
          <div className="pane">
            <div className="pane-hdr" style={{ background:"linear-gradient(135deg,#1a1500,#1a1800)",borderBottom:"2px solid var(--gold)" }}>
              <Pill color="var(--gold)"/><span className="pane-title">Origin & Occupation</span>
            </div>
            <div className="pane-body">
              <div style={{ marginBottom:10,fontFamily:"'Barlow',sans-serif",fontSize:"0.77rem",color:"var(--muted)",lineHeight:1.5 }}>
                Each choice auto-grants its <span style={{ color:"var(--green)" }}>traits</span>, <span style={{ color:"var(--blue)" }}>tags</span>, and unlocks origin <span style={{ color:"var(--blue)" }}>powers</span>.
              </div>
              <div className="row-div"/>
              <div style={{ position:"relative" }}><SingleSelectDropdown label="Origin" options={ORIGINS} value={origin} onChange={setOrigin}/></div>
              <div style={{ position:"relative" }}><SingleSelectDropdown label="Occupation" options={OCCUPATIONS} value={occupation} onChange={setOccupation}/></div>
            </div>
          </div>
          {/* PANE 3 */}
          <TraitsTagsPane
            autoTraits={autoTraits} autoTags={autoTags}
            manualTraits={manualTraits} setManualTraits={setManualT}
            manualSlots={manualSlots}
            manualTags={manualTags} setManualTags={setManualG}
            tagsBaseMax={tagsBaseMax} setTagsBaseMax={setTagsMax}
          />
          {/* PANE 4 */}
          <PowersPane
            rank={rank}
            originPowers={originPowers}
            powerSets={powerSets} setPowerSets={setPowerSets} psMax={psMax} setPsMax={setPsMax}
            powers={powers} setPowers={setPowers} powersMax={powersMax} setPowersMax={setPowersMax}
          />
        </div>

        <PPPanel rank={rank} powerSetsCount={powerSets.length} powersCount={powers.length}
          extraAP={extraAP} setExtraAP={setExtraAP}
          extraTraits={extraTraits} setExtraTraits={setExtraT}/>

        <div style={{ maxWidth:1060,margin:"16px auto 0",textAlign:"right" }} className="no-print">
          <button onClick={()=>window.print()}
            style={{ fontFamily:"'Bangers',cursive",fontSize:"1rem",letterSpacing:"0.12em",padding:"10px 28px",background:"var(--gold)",color:"#000",border:"none",borderRadius:3,cursor:"pointer",boxShadow:"3px 3px 0 rgba(255,208,0,0.25)" }}>
            🖨 PRINT / SAVE AS PDF
          </button>
        </div>
      </div>
    </>
  );
}
