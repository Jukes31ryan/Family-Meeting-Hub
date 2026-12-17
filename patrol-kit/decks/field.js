// FIELD PROBLEMS — chained scenarios across decks. Not a card deck: problems don't enter Shuffle All.
// Step = { ref:"card-id" }        reuse a deck card; graded into its SRS normally
//      | { type:"mc"|"scenario"|"order", deck, feeds:[card ids], ... }   inline; a miss demotes every fed card
// Inline steps add no new facts: each restates what the cards it feeds already teach (and inherits their source).
// OPSEC: generic settings only. No places, routes, landmarks, sensors or local procedure.
export default [
 {
  "id": "fp-roving-dusk",
  "title": "Roving Stop at Dusk",
  "situation": "Late afternoon on a rural two-lane road a few miles from the line. An overloaded sedan with rear windows covered passes you, slows sharply, and the driver avoids eye contact.",
  "steps": [
   {
    "narrative": "You want to stop it. A trainee riding with you says the passengers 'look foreign'.",
    "type": "scenario",
    "deck": "caselaw",
    "feeds": [
     "cl-brignoni",
     "cl-sc-roving"
    ],
    "setup": "Your factors: riding heavy, covered windows, abrupt slowing, avoiding eye contact, a road used to bypass the port. The trainee adds the occupants' appearance.",
    "q": "What is the legal basis for the stop, and how should appearance figure?",
    "choices": [
     "Reasonable suspicion from the articulable factors; appearance alone can never carry it",
     "No basis needed within 100 air miles",
     "Probable cause is required for any roving stop",
     "Appearance is enough near the border"
    ],
    "answer": 0,
    "explain": "Brignoni-Ponce: specific articulable facts amounting to reasonable suspicion. Apparent ancestry can be one factor, never the whole basis."
   },
   {
    "narrative": "Defense will later argue each factor has an innocent explanation.",
    "ref": "cl-sc-factors"
   },
   {
    "narrative": "A rear passenger keeps reaching under a jacket and won't show his hands.",
    "ref": "cl-sc-passenger"
   },
   {
    "narrative": "Four occupants admit entering illegally. The driver says he was 'just giving rides'.",
    "ref": "st-sc-driver"
   },
   {
    "narrative": "Back at the station, one of the four tells you the driver didn't know they'd crossed illegally. He's set to be removed tonight.",
    "ref": "cc-sc-witness"
   }
  ]
 },
 {
  "id": "fp-checkpoint",
  "title": "Checkpoint Secondary",
  "situation": "You're working an interior immigration checkpoint. A minivan is referred to secondary after the driver gives inconsistent answers about the trip.",
  "steps": [
   {
    "narrative": "Before the referral, a car crested the hill, braked hard and turned into a roadside lot short of the checkpoint.",
    "ref": "cl-sc-avoid"
   },
   {
    "narrative": "In secondary the driver declines a search of the cargo area.",
    "ref": "cl-sc-checkpoint-search"
   },
   {
    "narrative": "Documents check out, and you've finished every immigration and traffic task. A K-9 is 15 minutes out.",
    "ref": "cl-sc-dog"
   },
   {
    "narrative": "The front passenger's name returns a prior removal with no consent to reapply.",
    "ref": "st-sc-found-in"
   },
   {
    "narrative": "Records also show an aggravated-felony conviction before that removal.",
    "ref": "st-1326b"
   },
   {
    "narrative": "The passenger is now under arrest and you want to ask about the reentry.",
    "type": "scenario",
    "deck": "caselaw",
    "feeds": [
     "cl-miranda"
    ],
    "setup": "The passenger is handcuffed in your vehicle. You want to ask when and how they came back in.",
    "q": "What has to happen first?",
    "choices": [
     "Miranda warnings and a knowing, voluntary waiver",
     "Nothing; immigration questions are exempt",
     "Only a supervisor's approval",
     "A warrant"
    ],
    "answer": 0,
    "explain": "Custody plus interrogation: warn and get a valid waiver, or the statements can't be used at trial."
   }
  ]
 },
 {
  "id": "fp-farm-field",
  "title": "Farm Field Follow-Up",
  "situation": "A landowner reports people crossing a back field toward a barn. You follow tracks across private land a few miles from the boundary.",
  "steps": [
   {
    "narrative": "The tracks cross open fields past the farmhouse and toward the barn.",
    "ref": "st-sc-land"
   },
   {
    "narrative": "Two people step out from behind the barn. One twists away as you reach for an arm. Nothing suggests a weapon.",
    "ref": "uf-287-nondeadly"
   },
   {
    "narrative": "Both admit being unlawfully present. One has a bus ticket out of state for tonight. No warrant exists.",
    "ref": "st-sc-arrest-interior"
   },
   {
    "narrative": "You make the arrest.",
    "ref": "st-2878-c2iii"
   }
  ]
 },
 {
  "id": "fp-port-phone",
  "title": "Traveler's Phone",
  "situation": "You're assisting at a port of entry. A traveler arriving by land is in secondary. Answers about the trip don't line up.",
  "steps": [
   {
    "narrative": "Before the phone, you want to search the traveler's bag for documents that would show inadmissibility.",
    "ref": "st-1357-c"
   },
   {
    "narrative": "You want to scroll through the unlocked phone. There's no specific suspicion yet.",
    "ref": "cl-sc-phone-border"
   },
   {
    "narrative": "A colleague suggests a full forensic extraction instead.",
    "type": "scenario",
    "deck": "caselaw",
    "feeds": [
     "cl-alisigwe",
     "cl-cotterman"
    ],
    "setup": "Forensic extraction of the same phone, at the border, in the 2d Circuit.",
    "q": "Where does the law stand?",
    "choices": [
     "Undecided in the 2d Circuit. The 9th Circuit (persuasive) requires reasonable suspicion, so have it articulated",
     "Clearly allowed with no suspicion in the 2d Circuit",
     "Always requires a warrant",
     "Prohibited"
    ],
    "answer": 0,
    "explain": "Alisigwe decided manual searches only. Cotterman (9th Cir.) is persuasive, not binding here. Either way, CBP policy (Directive 3340-049B, Jan. 2026) requires supervisor approval and reasonable suspicion for an advanced search, unless there's a national security concern. Check the current directive first."
   },
   {
    "narrative": "Days later, a different subject is arrested inland and their phone is seized.",
    "ref": "cl-sc-phone-arrest"
   }
  ]
 },
 {
  "id": "fp-night-pursuit",
  "title": "Night Vehicle Flight",
  "situation": "After dark, a vehicle you've signaled to stop accelerates away on a winding rural road with oncoming traffic.",
  "steps": [
   {
    "narrative": "The driver passes on blind curves and forces an oncoming car onto the shoulder.",
    "ref": "uf-scott"
   },
   {
    "narrative": "The vehicle crashes into a ditch. The driver bails out and runs, unarmed as far as you can see.",
    "ref": "uf-garner"
   },
   {
    "narrative": "A passenger climbs out holding a knife. He keeps advancing on your partner, ignoring commands.",
    "ref": "uf-sc-knife"
   },
   {
    "narrative": "Afterward, review will look at the whole encounter, including the chase.",
    "ref": "uf-barnes"
   },
   {
    "narrative": "The passenger is injured.",
    "ref": "uf-dhs-aid"
   },
   {
    "narrative": "Now you write it up.",
    "ref": "uf-sc-report"
   }
  ]
 },
 {
  "id": "fp-open-field",
  "title": "Open Field, Locked Gate",
  "situation": "Before dawn you cut sign of two people crossing a posted, gated hayfield toward a farmstead. Snow on the ground, single digits.",
  "steps": [
   {
    "narrative": "The tracks go under a No Trespassing gate into the field, half a mile from the house.",
    "ref": "cl-sc-open-field"
   },
   {
    "narrative": "They lead to a barn about 60 yards from the house, outside its fence.",
    "ref": "cl-sc-barn"
   },
   {
    "narrative": "Your supervisor asks whether the farm rule in § 1357(e) applies out here.",
    "ref": "st-1357-e"
   },
   {
    "narrative": "Behind the barn you find both people. One is shaking, boots soaked. You get him out of the cold, start warming him and call for medical help. Later he's cleared and headed for a hold room.",
    "ref": "cc-medical-ask"
   }
  ]
 },
 {
  "id": "fp-papers",
  "title": "Papers That Don't Add Up",
  "situation": "A vehicle stop on a lawful basis. The front passenger hands over a permanent resident card. The driver is cooperative and answers your questions about the trip.",
  "steps": [
   {
    "narrative": "The card's security features are wrong and records show no such card was issued.",
    "ref": "st-sc-fake-card"
   },
   {
    "narrative": "The passenger then gives a false name and claims U.S. citizenship. Prints show otherwise.",
    "ref": "st-sc-false-name"
   },
   {
    "narrative": "You ask the driver, 'Can I search the car for anyone hiding or any IDs?' — 'Sure.' There's a locked hard case in the trunk.",
    "ref": "cl-sc-consent-scope"
   },
   {
    "narrative": "The passenger is arrested and handcuffed in your unit.",
    "ref": "cl-sc-gant"
   },
   {
    "narrative": "Before transport, the passenger says they're afraid to go back to their country.",
    "ref": "st-sc-fear"
   }
  ]
 },
 {
  "id": "fp-911",
  "title": "The 911 Call",
  "situation": "Dispatch relays a 911 call: a specific pickup just ran the caller off the road. Plate, color and direction given. You spot it minutes later.",
  "steps": [
   {
    "narrative": "The pickup is driving normally when you find it.",
    "ref": "cl-sc-911"
   },
   {
    "narrative": "A few roadside questions later, the driver is handcuffed and in your unit.",
    "ref": "cl-sc-custody"
   },
   {
    "narrative": "A passenger grabs a tire iron and swings it at you.",
    "ref": "st-18-111-mc"
   },
   {
    "narrative": "Your report on the force you used to stop the swing.",
    "ref": "uf-graham-order"
   }
  ]
 },
 {
  "id": "fp-lost-hiker",
  "title": "Overdue Hiker",
  "situation": "Dispatch relays a call: a hiker is overdue, last seen at a trailhead near the line. The temperature is dropping fast toward dark.",
  "steps": [
   {
    "narrative": "Before anyone heads in, you start the search estimate.",
    "ref": "trk-first2"
   },
   {
    "narrative": "She left about four hours ago, moving about 2.5 km/h. Nobody knows which way.",
    "ref": "trk-area-mc"
   },
   {
    "narrative": "At the trailhead, people are already milling around her car.",
    "ref": "trk-start"
   },
   {
    "narrative": "A tracker finds her prints leaving the trail, heading downhill.",
    "ref": "trk-sector-mc"
   }
  ]
 },
 {
  "id": "fp-night-field",
  "title": "Group in the Snow",
  "situation": "Near midnight, heavy snow falling. Fresh foot sign from the line crosses a hayfield toward a tree line. Your flashlight is your only light.",
  "steps": [
   {
    "narrative": "The prints are faint in the flashlight beam.",
    "ref": "trk-sun"
   },
   {
    "narrative": "New snow is filling the prints, but old tire ruts at the field gate are catching fresh sign.",
    "ref": "trk-snow"
   },
   {
    "narrative": "You need to know how many people you're following.",
    "ref": "trk-count-mc"
   },
   {
    "narrative": "At the tree line you catch up with the group. One man sits down in the snow and refuses to get up. No threats, no weapon.",
    "ref": "uf-sc-passive"
   },
   {
    "narrative": "A 10-year-old girl is with them. The woman holding her hand says she's her aunt.",
    "ref": "cc-sc-aunt"
   }
  ]
 },
 {
  "id": "fp-citizen-claim",
  "title": "Citizenship Claim",
  "situation": "On a lawful stop near the line, a passenger with no ID says he's a U.S. citizen. His answers about where he was born keep changing.",
  "steps": [
   {
    "narrative": "He says he's American. You keep questioning him about his right to be here.",
    "ref": "st-1357-a1"
   },
   {
    "narrative": "Records and his own later statement show he was born abroad, has no citizenship through a parent and never naturalized.",
    "ref": "st-sc-citizen-claim"
   },
   {
    "narrative": "He also wrote a false name on the form you gave him.",
    "ref": "st-18-1001"
   },
   {
    "narrative": "He's now cuffed in your unit. Earlier you'd only asked roadside questions.",
    "ref": "cl-berkemer"
   }
  ]
 },
 {
  "id": "fp-pickup-load",
  "title": "Loaded Pickup",
  "situation": "You stop a pickup with a heavy, tarped bed on a back road a few miles from the line. You have reasonable suspicion. The driver is a U.S. citizen.",
  "steps": [
   {
    "narrative": "When the driver opens the door you see a handgun and drug bundles on the floor.",
    "ref": "st-sc-drugs"
   },
   {
    "narrative": "You now have probable cause the bed holds more contraband.",
    "ref": "cl-carroll"
   },
   {
    "narrative": "Under the tarp, two people are hiding among the bundles. The driver was moving them inland.",
    "ref": "st-1324-ii"
   },
   {
    "narrative": "The driver's phone lights up on the seat after the arrest.",
    "ref": "cl-riley"
   }
  ]
 },
 {
  "id": "fp-checkpoint-run",
  "title": "Checkpoint Runner",
  "situation": "You're working an interior immigration checkpoint on a two-lane highway. Traffic is light.",
  "steps": [
   {
    "narrative": "A new agent asks how you can stop every car without suspicion.",
    "ref": "cl-martinez-fuerte"
   },
   {
    "narrative": "A sedan's driver refuses to get out and starts the engine. You could step in front of the bumper.",
    "ref": "uf-sc-veh-path"
   },
   {
    "narrative": "It swerves around the lane and speeds off. Your partner wants to shoot out the tires.",
    "ref": "uf-veh-disable"
   },
   {
    "narrative": "Local and federal units chase it well over the speed limit before it stops.",
    "ref": "st-sc-checkpoint-run"
   },
   {
    "narrative": "The driver jumps out and runs into the woods. You see nothing in his hands.",
    "ref": "cl-sc-flee"
   }
  ]
 },
 {
  "id": "fp-resisting",
  "title": "Hands Behind Your Back",
  "situation": "You're arresting a man on a farm road. He's bigger than you and agitated. Backup is ten minutes out.",
  "steps": [
   {
    "narrative": "Before going hands-on, you have a few seconds.",
    "ref": "uf-dhs-warning"
   },
   {
    "narrative": "He tenses and yanks his arm away.",
    "ref": "uf-287-grounds"
   },
   {
    "narrative": "Then he throws an elbow at your head. That goes past pulling away, and it may be a federal crime.",
    "ref": "st-18-111"
   },
   {
    "narrative": "Your partner arrives. The man is cuffed face-down, still struggling. Both of you press on his back and he says he can't breathe.",
    "ref": "uf-sc-prone"
   },
   {
    "narrative": "Sitting up now, cuffed and not resisting, he curses at you.",
    "ref": "uf-sc-cuffed"
   },
   {
    "narrative": "Your partner reaches for his neck to quiet him down.",
    "ref": "uf-dhs-choke"
   },
   {
    "narrative": "Later, review applies the governing case on force during an arrest.",
    "ref": "cl-graham"
   }
  ]
 },
 {
  "id": "fp-rocks",
  "title": "Rocks Over the Ditch",
  "situation": "At dusk you're on foot near the line checking sign along a drainage ditch. Voices on the far side, then a rock bangs off your truck.",
  "steps": [
   {
    "narrative": "Fist-sized rocks keep coming. Your truck and a concrete barrier are a few steps away.",
    "ref": "uf-sc-rocks"
   },
   {
    "narrative": "Your partner draws and asks if he can fire.",
    "ref": "uf-cbp-thrown"
   },
   {
    "narrative": "Another agent suggests a shot into the air to scatter them.",
    "ref": "uf-sc-warning-shot"
   },
   {
    "narrative": "A rock hits your partner in the head. He's bleeding.",
    "type": "mc",
    "deck": "statutes",
    "feeds": [
     "st-18-111"
    ],
    "q": "Assaulting an agent on duty and causing bodily injury falls under which § 111 tier?",
    "choices": [
     "(b): deadly or dangerous weapon or bodily injury, up to 20 years",
     "Simple assault, up to 1 year",
     "Physical contact, up to 8 years",
     "None; § 111 covers only firearms"
    ],
    "answer": 0,
    "explain": "§ 111(b) covers a deadly or dangerous weapon, or bodily injury: up to 20 years."
   },
   {
    "narrative": "Two throwers are caught. One has a cut hand from the arrest.",
    "ref": "uf-cbp-medical"
   }
  ]
 },
 {
  "id": "fp-processing",
  "title": "After the Arrest",
  "situation": "You made a warrantless arrest under § 1357(a)(2) of a woman who crossed between ports. Processing starts back at the station.",
  "steps": [
   {
    "narrative": "You'd like to do her examination yourself. Another qualified agent is in the next room.",
    "ref": "st-2873-a"
   },
   {
    "narrative": "The clock is running on her custody decision.",
    "ref": "st-2873-d"
   },
   {
    "narrative": "She also faces a criminal charge, so a judge has to weigh in.",
    "ref": "cl-riverside"
   },
   {
    "narrative": "She's from a country on the mandatory notification list.",
    "ref": "cc-consular-list"
   },
   {
    "narrative": "She has no valid documents and says she's afraid to go back.",
    "ref": "st-1225-b1"
   },
   {
    "narrative": "A colleague tells her she'll never see her kids again unless she waives and talks.",
    "ref": "st-2878-c2vii"
   }
  ]
 },
 {
  "id": "fp-interview",
  "title": "The Interview",
  "situation": "A smuggling suspect is in custody at the station. You've read him his Miranda rights in Spanish and sit down to interview him.",
  "steps": [
   {
    "narrative": "He nods and starts talking, but never says he waives anything.",
    "ref": "cl-berghuis"
   },
   {
    "narrative": "Forty minutes in, he says 'Maybe I should get a lawyer or something.'",
    "ref": "cl-sc-lawyer-maybe"
   },
   {
    "narrative": "An hour later he says plainly, 'I want a lawyer.'",
    "ref": "cl-edwards"
   },
   {
    "narrative": "The next morning a colleague wants to re-warn him and try again.",
    "ref": "cl-sc-reapproach"
   },
   {
    "narrative": "The colleague says another office questions first and warns afterward.",
    "ref": "cl-seibert"
   },
   {
    "narrative": "Defense later claims he was threatened into talking.",
    "ref": "st-2878-c2vii"
   }
  ]
 },
 {
  "id": "fp-abandoned-car",
  "title": "Abandoned Car",
  "situation": "A car is nose-down in a ditch on a dirt road near the line, doors open, engine still warm. A K-9 team and a tracker are on the way.",
  "steps": [
   {
    "narrative": "You're first on scene.",
    "ref": "trk-park"
   },
   {
    "narrative": "Two agents start walking around the car looking for footprints.",
    "ref": "trk-contam"
   },
   {
    "narrative": "The K-9 handler arrives and wants to deploy right away.",
    "ref": "trk-start"
   },
   {
    "narrative": "The sign line reaches a muddy ditch.",
    "ref": "trk-tt-primary"
   },
   {
    "narrative": "In the mud there's one clear print.",
    "ref": "trk-draw"
   },
   {
    "narrative": "The sign leads to a farmhouse. The owner has the group hidden in his garage.",
    "ref": "st-1324-iii"
   }
  ]
 },
 {
  "id": "fp-camp-scene",
  "title": "Protect the Scene",
  "situation": "A hunter was assaulted at a remote camp. Another unit arrested a suspect a mile away. You're first at the camp, and investigators are hours out.",
  "steps": [
   {
    "narrative": "Before anyone else shows up, think about what will ruin the sign.",
    "ref": "trk-contam-who"
   },
   {
    "narrative": "You need one way in and out. An obvious trail runs straight to the camp.",
    "ref": "trk-entry-sc"
   },
   {
    "narrative": "The camp itself is taped off.",
    "ref": "trk-outside"
   },
   {
    "narrative": "The suspect had a phone on him when he was arrested. Someone wants to scroll through it for photos of the camp.",
    "ref": "cl-riley"
   }
  ]
 },
 {
  "id": "fp-emergency-traffic",
  "title": "The Other Agent",
  "situation": "Midshift. An agent a few miles away calls for help with a fighting subject, and you respond.",
  "steps": [
   {
    "narrative": "You arrive. The other agent is still striking the subject, who is cuffed and face-down.",
    "ref": "uf-sc-intervene"
   },
   {
    "narrative": "Once it stops, the subject says his wrist hurts. You see no swelling or blood.",
    "ref": "uf-sc-aid"
   },
   {
    "narrative": "After the incident, you know what you saw.",
    "ref": "uf-cbp-report-improper"
   },
   {
    "narrative": "Months later, the subject's lawyer has you served with a subpoena.",
    "ref": "cc-touhy"
   }
  ]
 },
 {
  "id": "fp-french-family",
  "title": "Family at Dawn",
  "situation": "Before dawn in deep cold, you find a family at the edge of a field near the line: a mother and father, a young child, and the mother's sister, who looks pregnant.",
  "steps": [
   {
    "narrative": "First, the father says their 8-year-old wandered off an hour ago. You find small prints, then lose them on hard ground.",
    "ref": "trk-lost-stop"
   },
   {
    "narrative": "The boy is found safe. None of them have documents. The father says they're afraid to go back.",
    "ref": "st-sc-fear"
   },
   {
    "narrative": "The pregnant woman will be transported. Another agent reaches for restraints.",
    "ref": "cc-pregnant"
   },
   {
    "narrative": "At the station, you're getting the children settled.",
    "ref": "cc-minor-food"
   }
  ]
 },
 {
  "id": "fp-customs-goods",
  "title": "Goods in the Van",
  "situation": "On roving patrol near the line, you stop a minivan riding low on reasonable suspicion.",
  "steps": [
   {
    "narrative": "You suspect the van carries merchandise brought in contrary to law.",
    "ref": "st-482"
   },
   {
    "narrative": "Under a false floor are cartons of undeclared goods. The driver admits bringing them across between ports.",
    "ref": "st-sc-goods-vehicle"
   },
   {
    "narrative": "And the cartons themselves?",
    "ref": "st-1595a"
   },
   {
    "narrative": "The criminal charge for bringing them in.",
    "ref": "st-18-545"
   }
  ]
 },
 {
  "id": "fp-consent-search",
  "title": "Asking to Search",
  "situation": "Daytime on a two-lane highway near the line. You're riding with a state trooper, who stops a car for a burned-out headlight. You both suspect more but can't articulate it yet.",
  "steps": [
   {
    "narrative": "Is the headlight a valid reason for the trooper to stop the car, given what you both really suspect?",
    "ref": "cl-sc-pretext"
   },
   {
    "narrative": "You ask to search and he agrees. You never told him he could refuse.",
    "ref": "cl-schneckloth"
   },
   {
    "narrative": "You'd asked to search for drugs. A closed paper bag sits on the floor.",
    "ref": "cl-jimeno"
   },
   {
    "narrative": "Suppose he'd refused instead, and the trooper had finished the warning. You want to hold him for a dog.",
    "ref": "cl-rodriguez"
   }
  ]
 },
 {
  "id": "fp-pursuit-end",
  "title": "Calling It Off",
  "situation": "Late evening. A pickup you believe is carrying people who just crossed fails to yield and heads toward a small town.",
  "steps": [
   {
    "narrative": "It speeds into the town center, running lights, with pedestrians around.",
    "ref": "uf-sc-pursuit"
   },
   {
    "narrative": "Your partner wants to ram it. With people on the sidewalks, you say no. He brings up the Supreme Court's ramming case. What did it actually decide, and on what facts?",
    "ref": "cl-scott"
   },
   {
    "narrative": "You terminate. Later a deputy's roadblock stops it: the driver crashes into it.",
    "ref": "uf-veh-brower"
   },
   {
    "narrative": "Earlier in the chase, another officer shot the driver. He was hit but kept going.",
    "ref": "uf-torres"
   },
   {
    "narrative": "That officer is sued and claims qualified immunity.",
    "ref": "cl-mullenix"
   }
  ]
 },
 {
  "id": "fp-passenger-bolts",
  "title": "Passenger Bolts",
  "situation": "A lawful stop on a rural road at night. As you walk up, the rear passenger door flies open.",
  "steps": [
   {
    "narrative": "The passenger starts to run. Defense will later ask whether he was even seized by your stop.",
    "ref": "cl-brendlin"
   },
   {
    "narrative": "He keeps running toward the woods. You see no weapon.",
    "ref": "uf-cbp-escape"
   },
   {
    "narrative": "You grab his arm, he twists free and gets away.",
    "ref": "uf-sc-seizure"
   },
   {
    "narrative": "The front passenger starts to get out too.",
    "ref": "cl-wilson"
   },
   {
    "narrative": "A tracker arrives to find where the runner left the road.",
    "ref": "trk-perimeter"
   }
  ]
 },
 {
  "id": "fp-stream-track",
  "title": "Lost at the Stream",
  "situation": "Midmorning, a light dusting of snow. You've followed one subject's sign for two kilometers through hardwoods. It runs straight into a shallow stream.",
  "steps": [
   {
    "narrative": "At the water's edge the prints stop.",
    "ref": "trk-water"
   },
   {
    "narrative": "Nothing on the far bank where you expected it.",
    "ref": "trk-lost-stop"
   },
   {
    "narrative": "Then you go back.",
    "ref": "trk-lost-back-mc"
   },
   {
    "narrative": "You start circling for the exit.",
    "ref": "trk-perp"
   },
   {
    "narrative": "A print turns up downstream on the far bank.",
    "ref": "trk-lost-confirm"
   }
  ]
 },
 {
  "id": "fp-lawsuit",
  "title": "The Lawsuit",
  "situation": "Months after a takedown on a landowner's property, you're served with papers. He's suing you personally for damages.",
  "steps": [
   {
    "narrative": "His claim is excessive force under the Fourth Amendment.",
    "ref": "cl-sc-bivens"
   },
   {
    "narrative": "Your lawyer says immunity would be raised anyway.",
    "ref": "uf-pearson"
   },
   {
    "narrative": "What test decides whether you get immunity?",
    "ref": "cl-harlow"
   },
   {
    "narrative": "He argues your entry onto his land was unlawful, so any force afterward was excessive.",
    "ref": "uf-mendez"
   },
   {
    "narrative": "You'd entered his woods 10 miles from the line, nowhere near the house.",
    "ref": "st-1357-a3"
   },
   {
    "narrative": "He adds that you never read him Miranda warnings.",
    "ref": "cl-vega"
   },
   {
    "narrative": "Whose view will the court use to judge the force?",
    "ref": "uf-graham-perspective"
   }
  ]
 },
 {
  "id": "fp-bus-check",
  "title": "Bus Check",
  "situation": "You're doing a transportation check on an intercity bus stopped at a terminal near the line.",
  "steps": [
   {
    "narrative": "You walk the aisle asking where people are headed. You don't block the aisle or hold anyone's papers.",
    "ref": "cl-sc-bus"
   },
   {
    "narrative": "A rider asks if your citizenship questions mean he's under arrest.",
    "ref": "cl-delgado"
   },
   {
    "narrative": "He hands over a resident card that he knows is counterfeit.",
    "ref": "st-18-1546"
   },
   {
    "narrative": "A lawful permanent resident a few rows back left his card at home.",
    "ref": "st-1304e"
   },
   {
    "narrative": "Another rider admits crossing illegally and holds a ticket out of state tonight.",
    "ref": "st-1357-a2"
   }
  ]
 },
 {
  "id": "fp-old-order",
  "title": "The Old Order",
  "situation": "An adult is apprehended shortly after crossing between ports. Nothing about him stands out until the prints come back.",
  "steps": [
   {
    "narrative": "Prints match a man removed under a final order three years ago. He admits crossing last week and says nothing about fear.",
    "ref": "pr-sc-reinstate"
   },
   {
    "narrative": "He insists the old record is someone else's.",
    "ref": "pr-ri-identity"
   },
   {
    "narrative": "The case may also go for prosecution. What crime fits a removed alien found here again?",
    "ref": "st-1326a"
   },
   {
    "narrative": "Put the reinstatement steps in order before you start the paperwork.",
    "ref": "pr-ri-sequence"
   },
   {
    "narrative": "After the I-871 is served, he says he's afraid to go back.",
    "ref": "pr-sc-reinstate-fear"
   },
   {
    "narrative": "Your trainee asks if that means a credible fear referral.",
    "ref": "pr-ri-cf-vs-rf"
   }
  ]
 },
 {
  "id": "fp-no-papers",
  "title": "No Papers",
  "situation": "An adult with no documents is encountered and is amenable to expedited removal. No prior orders come back.",
  "steps": [
   {
    "narrative": "Which statute authorizes removal without a hearing here?",
    "ref": "st-1225-b1"
   },
   {
    "narrative": "Your trainee wants to add a criminal-grounds charge to the I-860.",
    "ref": "pr-er-charges"
   },
   {
    "narrative": "Lay out the record in order.",
    "ref": "pr-er-sequence"
   },
   {
    "narrative": "Halfway through the I-867B she says she's afraid of being harmed if sent back.",
    "ref": "pr-sc-er-fear"
   },
   {
    "narrative": "She's referred. What written disclosure goes with the referral?",
    "ref": "pr-er-m444"
   },
   {
    "narrative": "Weeks later the asylum officer finds no credible fear, and she won't mark a box on the I-869.",
    "ref": "pr-er-i869-i863"
   }
  ]
 },
 {
  "id": "fp-claims",
  "title": "Claims of Status",
  "situation": "Two adults in the same group are being processed for expedited removal. Each makes a claim that could change the paperwork.",
  "steps": [
   {
    "narrative": "He says he's a lawful permanent resident. You verify it, and DHS will pursue removal.",
    "ref": "pr-sc-status-verified"
   },
   {
    "narrative": "The woman swears she's a U.S. citizen. You can't verify it, and an ER order is entered.",
    "ref": "pr-sc-claimed-unverified"
   },
   {
    "narrative": "Records later show she was born abroad, has no citizenship through a parent and never naturalized.",
    "ref": "st-sc-citizen-claim"
   },
   {
    "narrative": "Your narrative of both encounters goes on one form that will follow each case.",
    "ref": "pr-cf-i213"
   }
  ]
 },
 {
  "id": "fp-two-kids",
  "title": "Two Kids, One Adult",
  "situation": "You apprehend a man with two children, 7 and 15, shortly after they cross between ports. None of them have documents.",
  "steps": [
   {
    "narrative": "He says he's their father. Nothing he has backs that up.",
    "ref": "cc-parent-doubt"
   },
   {
    "narrative": "You work out whether the children count as unaccompanied.",
    "ref": "cc-uac-def"
   },
   {
    "narrative": "Every minor entering custody gets their own rights form.",
    "ref": "pr-sc-minor"
   },
   {
    "narrative": "The notification clock is running.",
    "ref": "cc-uac-48"
   },
   {
    "narrative": "So is the transfer clock.",
    "ref": "cc-uac-72"
   },
   {
    "narrative": "The man turns out to have paid work moving people. He's facing a transporting charge.",
    "ref": "st-1324-ii"
   }
  ]
 },
 {
  "id": "fp-clocks",
  "title": "Four Clocks",
  "situation": "You arrest a man for a federal crime on a Friday night. He's also in the country illegally. The nearest judge is two hours away.",
  "steps": [
   {
    "narrative": "He's willing to talk, and it's been three hours.",
    "ref": "cc-corley"
   },
   {
    "narrative": "He was arrested without a warrant on the criminal charge.",
    "ref": "cl-riverside"
   },
   {
    "narrative": "The immigration side needs a custody decision too.",
    "ref": "st-2873-d"
   },
   {
    "narrative": "You also look at how long he can sit in a hold room.",
    "ref": "cc-72-hold"
   },
   {
    "narrative": "Four clocks are running. One duty is easy to forget: nobody has talked to him about his consulate yet.",
    "ref": "cc-consular-all"
   }
  ]
 },
 {
  "id": "fp-witness-stand",
  "title": "On the Stand",
  "situation": "Eight months after a smuggling arrest where you used force, the case goes to trial. You're the first witness.",
  "steps": [
   {
    "narrative": "The week before, you remember a passenger said something that helps the driver. It isn't in your report.",
    "ref": "cc-kyles"
   },
   {
    "narrative": "The prosecutor asks whether anything in your past affects your credibility.",
    "ref": "cc-giglio"
   },
   {
    "narrative": "On direct, you blank on what time the stop happened.",
    "ref": "cc-refresh"
   },
   {
    "narrative": "On cross, the defense asks for everything you wrote about it.",
    "ref": "cc-jencks"
   },
   {
    "narrative": "They go through your use-of-force narrative line by line.",
    "ref": "uf-sc-report"
   },
   {
    "narrative": "They ask why you stopped the car, taking your reasons one at a time.",
    "ref": "cl-sc-factors"
   }
  ]
 }
];
