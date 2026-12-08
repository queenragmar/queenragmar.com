# STAGED Constellation expansion (Oct 24 2026). NOTHING here renders until its Reading Index is listed in POSTED_RI.
# Daily "Constellation content sync": when Reading Index NNN is posted on The Stacks or in the Library, add "NNN" to POSTED_RI,
# then run build_data.py + build_page.py and deploy. A star renders when its RI is posted AND its hub is live.
# A new hub switches on with its first RI (HUB first_ri). Links render only when both ends exist.
POSTED_RI={"018","019","020","021","022","023"}   # 018 posted Oct 23, 019 Oct 24, 020 Oct 25, 021 Oct 26, 022 Oct 27 (The Stacks; 022 per Mar), 023 Oct 28 (The Stacks p/DfCd6yDmzO3, confirmed by Mar)
RI_TITLES={'018': 'Books About Science We Lost and Rediscovered', '019': "Books About Things We Weren't Supposed to Find", '021': "Books About Mysteries Science Still Can't Solve", '022': "Books About Places You're Not Allowed to Go", '023': 'Books About Things That Are Real but Feel Fake'}
# (id, label, tint, desc, first_ri)
STAGED_HUBS=[
('medicine', 'Medicine & the Body', '#BE9B68', "Cures we found, lost and found again, and the body's own strange pharmacy.", '018'),
('unsolved', 'Unsolved Mysteries', '#C5A97E', "Questions science still can't answer, from why we yawn to why anything exists at all.", '021'),
('forbidden', 'Forbidden Places', '#AF9160', "Places you're not allowed to go, and the books that went anyway.", '022'),
]
# (id, label, hub, desc, sources)  -- each tagged by its RI in sources ['ri:NNN']
STAGED_STARS=[
('wayfinding', 'Polynesian wayfinding', 'exploration', 'In 1976 the canoe Hōkūleʻa sailed from Hawaiʻi to Tahiti with no instruments, guided by Micronesian navigator Mau Piailug.', ['ri:018']),  # RI018
('ramanujan', 'Ramanujan', 'limits', 'A self-taught genius from India wrote to Cambridge, changed mathematics and died at 32. His “lost notebook” is still being worked through.', ['ri:018']),  # RI018
('stradivari', 'The Stradivari mystery', 'culture', "Around 650 of his instruments survive, and people still X-ray and tree-ring date them. Whether they're truly unmatched is debated.", ['ri:018']),  # RI018
('greek-fire', 'Greek fire & ancient bioweapons', 'lostknowledge', "The Byzantines' liquid fire burned on water, and the recipe was guarded so closely it was lost. Nobody knows exactly what was in it.", ['ri:018']),  # RI018
('phage-therapy', 'Phage therapy', 'medicine', 'Viruses that eat bacteria: a century-old treatment the West mostly dropped for antibiotics, revived in 2016 to save a man from a superbug.', ['ri:018']),  # RI018
('penicillin', "Penicillin's second discovery", 'medicine', "Fleming spotted penicillin in 1928, then it mostly sat for a decade until Florey's Oxford team picked it back up.", ['ri:018']),  # RI018
('scurvy', 'Scurvy', 'medicine', 'Sailors kept discovering that citrus cured it, and the cure kept being forgotten. Stephen Bown estimates it killed around two million sailors.', ['ri:018']),  # RI018
('cultural-burning', 'Indigenous fire knowledge', 'earth', "Aboriginal cultural burning kept Australia's land healthy for thousands of years, was pushed aside, and is being brought back.", ['ri:018']),  # RI018
('americas-1491', 'The Americas before 1492', 'civilizations', 'Including Amazonian dark earth, soil people made fertile on purpose centuries ago that is still fertile today.', ['ri:018']),  # RI018
('light-ages', 'The Light Ages', 'lostknowledge', 'The “Dark Ages” gave us universities, eyeglasses and mechanical clocks, and monks who did astronomy.', ['ri:018']),  # RI018
('richard-iii', 'Richard III under a car park', 'history', 'Missing for 500 years, found in 2012 beneath a Leicester car park, confirmed by DNA in 2013.', ['ri:019']),  # RI019
('cairo-geniza', 'The Cairo Geniza', 'lostknowledge', 'A Cairo synagogue kept every scrap of writing for about a thousand years. In 1896 around 190,000 fragments went to Cambridge.', ['ri:019']),  # RI019
('otzi', 'Ötzi the Iceman', 'earth', 'Found by hikers in the Alps in 1991 and about 5,300 years old. Ten years later an X-ray found an arrowhead in his shoulder.', ['ri:019']),  # RI019
('mitrokhin', 'The Mitrokhin archive', 'history', 'A KGB archivist secretly copied files for 12 years, hid them under his dacha floor, and brought them to Britain in 1992.', ['ri:019']),  # RI019
('stasi-files', 'The Stasi files', 'history', "When the Wall fell, the secret police shredded their files and didn't finish. Some 16,000 sacks of torn paper are still being pieced together.", ['ri:019']),  # RI019
('ringelblum', 'The Warsaw Ghetto archive', 'lostknowledge', "Emanuel Ringelblum's secret group documented ghetto life and buried it in tin boxes and milk cans. Two caches were found; the third never has been.", ['ri:019']),  # RI019
('monuments-men', 'The Monuments Men', 'culture', 'In 1945 bombs were placed in an Austrian salt mine full of stolen art. Miners removed them, and a small Allied team brought the art home.', ['ri:019']),  # RI019
('gospel-judas', 'The Gospel of Judas', 'lostknowledge', "A 1,600-year-old manuscript sat crumbling in a Long Island safe-deposit box for 16 years. In it, Judas isn't the villain.", ['ri:019']),  # RI019
('tutankhamun-kv5', 'Tutankhamun & KV5', 'civilizations', "Carter's “wonderful things” in 1922, and in 1995 a forgotten tomb that turned out to be the Valley of the Kings' largest, with over 120 rooms.", ['ri:019']),  # RI019
('sutton-hoo', 'Sutton Hoo', 'civilizations', "In 1939 a self-taught excavator found an Anglo-Saxon ship burial full of treasure on Edith Pretty's land. She gave it to the British Museum.", ['ri:019']),  # RI019
('cave-painters', 'Lascaux & the cave painters', 'civilizations', "In 1940 teenagers found Lascaux's Ice Age paintings. It closed to the public in 1963 because visitors' breath was damaging it.", ['ri:019']),  # RI019
('origin-of-life', 'The origin of life', 'unsolved', 'Nobody knows how life started. Nick Lane bets on deep-sea vents, and every complex cell traces back to one single event.', ['ri:021']),  # RI021
('why-dream', 'Why we dream', 'unsolved', "We spend years of our lives dreaming and science still can't say for sure why.", ['ri:021']),  # RI021
('placebo', 'The placebo effect', 'medicine', 'Expecting relief can make the brain release its own chemicals. Why some people respond hugely and others barely at all is still open.', ['ri:021']),  # RI021
('yawning', 'Why we yawn', 'unsolved', "Snakes yawn, owls yawn, babies yawn in the womb at around 11 weeks, and nobody fully knows why, or why it's contagious.", ['ri:021']),  # RI021
('riemann', 'The Riemann hypothesis', 'unsolved', 'An 1859 guess about prime numbers, still unproven, with a $1 million prize waiting.', ['ri:021']),  # RI021
('antimatter', 'The missing antimatter', 'unsolved', "The Big Bang should have made equal matter and antimatter. Some matter survived, and physicists still can't explain why.", ['ri:021']),  # RI021
('cyclic-cosmology', 'Before the Big Bang?', 'unsolved', "Penrose proposes endless cycles, each universe's far future becoming the next Big Bang. Most physicists aren't convinced.", ['ri:021']),  # RI021
('panpsychism', 'Panpsychism', 'mind', "Philip Goff's contested answer to the hard problem: maybe consciousness is a feature of all matter.", ['ri:021']),  # RI021
('supernavigators', 'Animal supernavigators', 'animals', "Arctic terns fly around 70,000 km a year and birds seem to sense Earth's magnetic field. How, exactly, is still unsolved.", ['ri:021']),  # RI021
('great-silence', 'The great silence', 'aliens', "SETI has listened for decades and heard nothing. Paul Davies asks what that silence means, and what we'd say back.", ['ri:021']),  # RI021
('north-sentinel', 'North Sentinel Island', 'forbidden', 'Indian law bars anyone from the island and the sea around it. Its people have made clear they want to be left alone.', ['ri:022', 'tt:7701389258170371358']),  # RI022
('chernobyl-zone', "Chernobyl's exclusion zone", 'forbidden', 'Radioactive, off-limits, and full of wolves, moose, boar and birds taking the place back.', ['ri:022']),  # RI022
('vatican-archives', "The Vatican's sealed archives", 'forbidden', "Pius XII's wartime files stayed locked until March 2020. Historians are still reading what they show.", ['ri:022', 'tt:7714674309607869726']),  # RI022
('mount-athos', 'Mount Athos', 'forbidden', 'A Greek monastic peninsula where women have been barred for about a thousand years (female cats excepted).', ['ri:022']),  # RI022
('mecca', 'Mecca', 'forbidden', "Islam's holiest city, where only Muslims may enter, told by a writer who made the pilgrimage himself.", ['ri:022']),  # RI022
('north-korea', 'Inside North Korea', 'forbidden', "US passports can't be used to visit. Six people who escaped one city describe ordinary life inside.", ['ri:022']),  # RI022
('forbidden-lhasa', 'Forbidden Lhasa', 'forbidden', 'Closed to Westerners in the 1800s, so they tried disguises, fake pilgrimages and mapmakers counting steps on prayer beads.', ['ri:022']),  # RI022
('diego-garcia', 'Diego Garcia', 'forbidden', "A US-UK military base you can't visit. Britain removed the islands' entire population between 1968 and 1973 to make room for it.", ['ri:022']),  # RI022
('cixi', 'Empress Dowager Cixi', 'history', 'A former concubine who ran China for decades from inside the Forbidden City, sometimes from behind a screen.', ['ri:022']),  # RI022
('umwelt', "Umwelt: every animal's own world", 'animals', 'Each species senses a different slice of reality. Mantis shrimp have 12 kinds of color receptors and still read color differently, not better.', ['ri:023']),  # RI023
('bioluminescence', 'Bioluminescence', 'oceans', "Most animals in the open ocean make their own light. Edith Widder turned off the sub's lights and saw living fireworks.", ['ri:023']),  # RI023
('mind-parasites', 'Parasites that control minds', 'animals', 'A fluke makes an ant climb a blade of grass every evening and clamp on, waiting to be eaten by a sheep.', ['ri:023']),  # RI023
('venom', 'Venom', 'animals', "Creatures that turned chemistry into a weapon, including the male platypus's venomous spurs, and venoms that may become medicine.", ['ri:023']),  # RI023
('jellyfish', 'The jellyfish world', 'oceans', 'Brainless, squishy and wildly successful, including the one that can turn itself back into a polyp and start over.', ['ri:023']),  # RI023
('slime-mold', 'More-than-human intelligence', 'mind', 'A slime mold on a map of Tokyo grew a network that looked a lot like the real rail system. No brain. What is intelligence?', ['ri:023']),  # RI023
('weird-life', 'Weird life', 'aliens', 'Microbes in boiling vents and brutal radiation, and the hypothesis of a “shadow biosphere” nobody has detected yet.', ['ri:023']),  # RI023
('exoplanets', 'Exoplanets', 'aliens', 'Planets with two suns, giants that orbit in days, and worlds drifting with no star at all.', ['ri:023']),  # RI023
('strange-elements', "The periodic table's stories", 'culture', 'Gallium melts in your hand, so chemists once pranked each other with spoons that vanished in hot tea.', ['ri:023','tt:7705928679263571231']),  # RI023
('animal-myths', 'Animal myths we got wrong', 'animals', 'Three-toed sloths climb down about once a week just to poop. The truth is often weirder than the myth.', ['ri:023']),  # RI023
]
STAGED_LINKS=[
('navier-stokes', 'riemann'),
('wayfinding', 'longitude'),
('wayfinding', 'supernavigators'),
('ramanujan', 'godel'),
('ramanujan', 'self-taught-physics'),
('stradivari', 'collecting'),
('greek-fire', 'roman-concrete'),
('greek-fire', 'wartime-deception'),
('phage-therapy', 'medical-experiments'),
('penicillin', 'semmelweis'),
('scurvy', 'storms-at-sea'),
('scurvy', 'lost-explorers'),
('cultural-burning', 'nature-nervous-system'),
('americas-1491', 'aztecs'),
('americas-1491', 'maya'),
('light-ages', 'house-of-wisdom'),
('light-ages', 'heretics'),
('richard-iii', 'timelines'),
('cairo-geniza', 'dead-sea-scrolls'),
('cairo-geniza', 'lost-libraries'),
('otzi', 'mammoths'),
('otzi', 'fossils'),
('mitrokhin', 'cold-war-spies'),
('stasi-files', 'cold-war-spies'),
('stasi-files', 'research-censorship'),
('ringelblum', 'book-burning'),
('monuments-men', 'art-theft'),
('monuments-men', 'museums'),
('gospel-judas', 'dead-sea-scrolls'),
('tutankhamun-kv5', 'egypt'),
('tutankhamun-kv5', 'burial-oracles'),
('sutton-hoo', 'shipwrecks'),
('sutton-hoo', 'burial-oracles'),
('cave-painters', 'caves'),
('cave-painters', 'deep-time'),
('origin-of-life', 'astrobiology'),
('origin-of-life', 'deep-time'),
('why-dream', 'consciousness'),
('placebo', 'being-you'),
('placebo', 'why-dream'),
('yawning', 'being-you'),
('riemann', 'godel'),
('antimatter', 'big-bang'),
('antimatter', 'neutrinos'),
('cyclic-cosmology', 'penrose'),
('cyclic-cosmology', 'big-bang'),
('panpsychism', 'hard-problem'),
('panpsychism', 'consciousness'),
('supernavigators', 'pigeons'),
('great-silence', 'fermi-paradox'),
('north-sentinel', 'hidden-places'),
('chernobyl-zone', 'chernobyl'),
('chernobyl-zone', 'underland'),
('vatican-archives', 'heretics'),
('mount-athos', 'science-faith'),
('north-korea', 'bunkers'),
('forbidden-lhasa', 'everest'),
('diego-garcia', 'maps-power'),
('diego-garcia', 'area-51'),
('cixi', 'mongol-queens'),
('cixi', 'first-emperor'),
('umwelt', 'mantis-shrimp'),
('umwelt', 'perception-reality'),
('bioluminescence', 'deep-ocean'),
('bioluminescence', 'giant-squid'),
('mind-parasites', 'fungi'),
('mind-parasites', 'other-minds'),
('venom', 'electric-eel'),
('venom', 'platypus'),
('jellyfish', 'immortal-jellyfish'),
('slime-mold', 'other-minds'),
('slime-mold', 'fungi'),
('weird-life', 'tardigrades'),
('weird-life', 'astrobiology'),
('exoplanets', 'astrobiology'),
('strange-elements', 'radium-girls'),
('animal-myths', 'narwhals'),
]
# hub-to-hub links (medicine-animals restored; it was dropped from the preview)
STAGED_HUBLINKS=[
('medicine', 'society'),
('medicine', 'future'),
('unsolved', 'limits'),
('unsolved', 'cosmos'),
('unsolved', 'mind'),
('forbidden', 'extremes'),
('forbidden', 'history'),
('medicine', 'animals'),
]

def active(HUBS,S,LINKS,HUBLINKS,ri):
  """Return what to append given the current map. Called from build_data.py."""
  hubs=[h[:4] for h in STAGED_HUBS if h[4] in POSTED_RI]
  hid={h[0] for h in HUBS}|{h[0] for h in hubs}
  stars=[s for s in STAGED_STARS if all(k.split(':')[1] in POSTED_RI for k in s[4] if k.startswith('ri:')) and s[2] in hid]
  ids=hid|{s[0] for s in S}|{s[0] for s in stars}
  links=[l for l in STAGED_LINKS if l[0] in ids and l[1] in ids]
  hls=[l for l in STAGED_HUBLINKS if l[0] in hid and l[1] in hid]
  titles={k:v for k,v in RI_TITLES.items() if k in POSTED_RI}
  return hubs,stars,links,hls,titles
