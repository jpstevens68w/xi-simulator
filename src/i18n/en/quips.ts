// What each bloc says around the table when you point at an option on the event card (src/ui/bravo.tsx).
// Keyed by event text key (ev.textKey ?? ev.id), then choice id, then bloc. A bloc's own line is said
// when it supports or opposes the option; `aside` lines are wry remarks from blocs that do not care
// either way, and are optional. Every bloc in the room with a stake in an option needs a line here
// (tests/quips.test.ts). Lines are attributed to blocs, never to the real person in a seat.
// Presentation only: nothing here changes an effect or a vote.
//
// Voices: xi = your old colleagues, eager and a little anxious to please; tuanpai = Youth League
// technocrats who like procedure, provinces and "the grassroots"; jiang = Shanghai, business and
// banquets; princelings = red families with long memories; security = police, courts and oil, dry
// and faintly menacing; pla = old brass who measure everything in budgets, ships and pensions.

export type RoomBloc = 'xi' | 'tuanpai' | 'jiang' | 'princelings' | 'security' | 'pla';
export type ChoiceQuips = Partial<Record<RoomBloc, string>> & { aside?: Partial<Record<RoomBloc, string>> };

export const quips: Record<string, Record<string, ChoiceQuips>> = {
  // ---------------------------------------------------------------- 2012 Q4 / 2013
  eight_points: {
    ban: {
      tuanpai: 'Fine for Beijing. In the counties, the banquet IS the meeting.',
      jiang: 'No banquets? Then where exactly does business get done? Over instant noodles?',
      security: 'Our people entertain for operational reasons. Very sensitive operational reasons.',
      aside: { pla: 'Mess halls are not banquets. Please write that down.' },
    },
    remind: {
      jiang: 'A gentle reminder. Very elegant. The shrimp will be relieved.',
      security: 'Reminders are good. Everyone feels reminded, and nobody feels hunted.',
      aside: { princelings: 'A reminder. My father sent reminders too. With a regiment.' },
    },
  },
  tigers_flies: {
    both: {
      tuanpai: 'Investigations by campaign, not by law? We have seen where that goes.',
      jiang: 'Tigers and flies. And who, may I ask, decides which one is which?',
      princelings: 'At last. Sweep the house before the guests arrive.',
      security: 'Our ministry has many files. It would be a pity if they were read the wrong way round.',
      pla: 'The army disciplines its own. It does not need visitors from the discipline commission.',
    },
    flies: {
      jiang: 'Flies first, they say. Flies always become tigers in the second year.',
      security: 'Start small. Small has a way of becoming large.',
      aside: { pla: 'Flies do not hold ranks. Carry on.' },
    },
    committee: {
      jiang: 'A committee. The most reliable way to catch nothing at all.',
      princelings: 'A committee to study corruption. I am sure it will be well catered.',
      security: 'We will gladly sit on it. We sit on many things.',
    },
  },
  chinese_dream: {
    rejuvenation: {
      tuanpai: 'Rejuvenation is a fine word. Abroad they will hear a different one.',
      pla: 'Every great nation needs a dream. Ours should come with an aircraft carrier.',
    },
    prosperity: {
      tuanpai: 'A dream people can buy groceries with. Sensible.',
      aside: { pla: 'Prosperity. Will the dream include a new destroyer, or is that a separate dream?' },
    },
    committee: {
      aside: {
        jiang: 'Let the committee pick. Our slogan will be ready by the next Five-Year Plan.',
        tuanpai: 'A slogan by committee. It will have four characters and seven footnotes.',
      },
    },
  },
  airpocalypse: {
    war: {
      tuanpai: 'Finally, a war the people want us to win.',
      jiang: 'War on pollution means war on steel mills, and steel mills have friends.',
    },
    hide: {
      security: 'What is not measured cannot cause a disturbance.',
      aside: { tuanpai: 'The air will not read the data. The lungs will.' },
    },
    masks: {
      aside: {
        jiang: 'Patriotic masks. Shanghai can have them embroidered by Friday.',
        pla: 'Masks in camouflage, please. For the troops.',
      },
    },
  },
  embassy_monitor: {
    protest: {
      aside: { tuanpai: 'We could protest the monitor. Or we could open a window and protest that.' },
    },
    publish: {
      aside: { security: 'Honest data. An interesting experiment. We will monitor the monitor.' },
    },
  },
  sunnylands: {
    new_type: {
      aside: { jiang: 'A new type of relations. Bring the old type of golf clubs.' },
    },
    small_talk: {
      aside: { princelings: 'Golf carts. My father crossed the Yellow River. We discuss putting.' },
    },
    cyber: {
      pla: 'They complain about our hackers? Let us read them their own files. We have copies.',
      aside: { security: 'Our cyber people are very offended. Also very busy.' },
    },
  },
  cash_crunch: {
    hold: {
      tuanpai: 'Let the shadow banks feel the sun for once.',
      jiang: 'Teach them a lesson, by all means. Just not in Shanghai, during trading hours.',
    },
    inject: {
      jiang: 'Quietly is how money likes to move. Very wise.',
      aside: { tuanpai: 'Another quiet injection. The patient is getting very relaxed.' },
    },
    blame: {
      aside: { security: 'Foreign speculators. We keep a list. It is very flexible.' },
    },
  },
  trial: {
    liveblog: {
      security: 'Live? Trials are like sausages. The public should only see the verdict.',
      aside: { tuanpai: 'A trial on Weibo. Our transparency has never been more carefully edited.' },
    },
    closed: {
      security: 'Justice is best served in a small, quiet room.',
      aside: { jiang: 'Closed doors. Everyone has a cousin who would like it that way.' },
    },
  },
  new_silk_road: {
    grand: {
      jiang: 'Ports, railways, pipelines. Shanghai has a construction firm for every continent.',
      pla: 'Roads go both ways. Ports have berths. We approve.',
    },
    pilot: {
      aside: { jiang: 'A few pilots. Pilots are how big things start without anyone noticing.' },
    },
    domestic: {
      aside: { tuanpai: 'Keep the money at home. Gansu has some opinions about where at home.' },
    },
  },
  third_plenum: {
    decisive: {
      tuanpai: 'A decisive role for the market. This is the document we will be quoting in thirty years.',
      jiang: 'Decisive is a strong word. Our state firms prefer "consultative".',
      security: 'Markets do not answer the phone at three in the morning.',
    },
    characteristics: {
      tuanpai: 'Decisive, with characteristics. We can work with an asterisk.',
      jiang: 'Characteristics are where the opportunities live.',
      princelings: 'The market decides, and the Party decides what the market decides. Perfect.',
      security: 'Characteristics. Excellent. We will help characterize.',
      pla: 'As long as the defense industry is one of the characteristics.',
    },
    small_group: {
      tuanpai: 'A leading group chaired by you. And who leads the State Council, then? The furniture?',
      aside: { xi: 'Another chair. We have been ordering chairs since November.' },
    },
  },
  adiz: {
    declare: {
      pla: 'Lines in the sky. Our pilots have been waiting for something to draw.',
      aside: { jiang: 'Airlines will file flight plans. Bureaucracy is a kind of sovereignty.' },
    },
    drawer: {
      pla: 'The map in a drawer. The drawer is full of maps, Chairman.',
    },
    hotline: {
      pla: 'A hotline. So they can call to apologize? They never call.',
      aside: { tuanpai: 'A telephone. The least expensive weapon ever proposed in this room.' },
    },
  },
  demographics: {
    relax: {
      tuanpai: 'The family planning commission employs half a million people. What do they plan now?',
      jiang: 'Relax it now and every province will want a different rule.',
      princelings: 'Policies of thirty years are not undone in a quarter.',
      security: 'Unplanned births are unplanned. We do not like unplanned.',
      pla: 'More babies is more recruits. Eventually. In eighteen years.',
    },
    keep: {
      tuanpai: 'Keep it for now. The data will tell us when.',
      jiang: 'Stability in the bedroom. Very good.',
      princelings: 'A policy is a policy. Changing it is admitting something.',
      security: 'Order is order, even in the delivery room.',
      pla: 'Only children make careful soldiers. Their mothers write letters.',
    },
  },
  ghost_city: {
    praise: {
      tuanpai: 'Fine. The GDP was real. Only the residents are missing.',
      jiang: 'The towers are excellent. Shanghai built several. They photograph beautifully.',
      princelings: 'Empty today, full tomorrow. Like the Great Hall before a Congress.',
      security: 'An empty city is a very stable city.',
      pla: 'Broad roads, no traffic. Useful for parades.',
    },
    audit: {
      tuanpai: 'An audit of every local debt? Half our provincial governors will develop back pain.',
      jiang: 'Debt audits frighten the banks, the banks frighten the markets, and the markets frighten us.',
      princelings: 'Auditors in every province. Do they know whose cousins built what?',
      security: 'Auditors ask questions. Questions travel.',
      pla: 'Our barracks were built by the same companies. Just mentioning.',
    },
    university: {
      tuanpai: 'Moving students to fill a city. They will study the empty buildings.',
      jiang: 'A campus. Fill a ghost city with nineteen-year-olds and call it a bubble economy.',
      princelings: 'The professors will commute from the real city. Every day. At great expense.',
      security: 'Students in an empty city. Hard to watch. Easy to see.',
      pla: 'A university in the middle of nowhere. We have been doing that for years. We call it a base.',
    },
  },
  eiffel: {
    celebrate: {
      aside: {
        jiang: 'A copy of Paris without the strikes. Cultural confidence indeed.',
        tuanpai: 'Our own Eiffel Tower. Only 108 metres, but with Chinese characteristics.',
      },
    },
    ban: {
      tuanpai: 'Banning weird buildings. Who will define weird? The ministry? The Party? Your taste?',
      jiang: 'Shanghai\'s skyline is weird on purpose. We charge rent for it.',
      princelings: 'The trouser building in Beijing stays, I assume?',
      security: 'Weird is subjective. We prefer laws with objective targets.',
      pla: 'Our headquarters is rectangular. Fully compliant.',
    },
  },
  island_building: {
    runways: {
      xi: 'Runways in the sea. A wall of sand that holds.',
      princelings: 'Our fathers fought for every inch of land. We are making more of it.',
      pla: 'Runways! Hangars! Radars! Tell the navy to bring snacks.',
    },
    lighthouses: {
      pla: 'Lighthouses are a beginning. Strong foundations, for future lighthouses with guns.',
      aside: { jiang: 'Lighthouses, for everyone\'s safety. The marketing department did well.' },
    },
    pause: {
      pla: 'Pause the dredgers? The sand will not wait, Chairman, and neither will Manila.',
    },
  },
  biggest_tiger: {
    investigate: {
      jiang: 'No retired Standing Committee member has ever been touched. There is a reason. All of us.',
      princelings: 'Rules that protect thieves are not rules. They are invitations.',
      security: 'You do not know what our former chief knows. Neither do we, fully. That is the problem.',
    },
    sleep: {
      jiang: 'Sleeping tigers make excellent neighbours.',
      security: 'A wise man does not wake the tiger in his own garden.',
      aside: { princelings: 'Let him sleep. In a cell would also be sleeping.' },
    },
  },
  flies_upgrade: {
    tigers_too: {
      jiang: 'Bigger game means bigger hunters. And hunters get hunted.',
      security: 'There are only so many tigers before the zoo notices.',
    },
    more_flies: {
      tuanpai: 'More flies. The county clerks are now very good at looking poor.',
      jiang: 'Ten thousand village heads. Statistically, one of them is someone\'s nephew.',
      princelings: 'Flies are the easy part. History records the tigers.',
      security: 'Our cells are full of flies. They buzz all night.',
      pla: 'Quartermasters are flies too, until someone counts the fuel.',
    },
  },
  oil_rig: {
    escort: {
      pla: 'Eighty ships. The neighbours will finally understand our position. Literally.',
      aside: { security: 'An oil rig, with an escort. The oil sector is touched.' },
    },
    typhoon: {
      pla: 'A typhoon. Very convenient weather. The navy will remember the forecast.',
      aside: { jiang: 'Typhoon season is excellent for saving face. Every year, on schedule.' },
    },
  },
  gas_deal: {
    bargain: {
      aside: { security: 'A hard bargain with Moscow. They will drink, we will count.' },
    },
    friendship: {
      aside: { jiang: 'Friendship pricing. The most expensive kind.' },
    },
    lng: {
      aside: { pla: 'Ships of gas. Ships need escorts. Escorts need ships. We support.' },
    },
  },
  hk_decision: {
    screened: {
      tuanpai: 'Universal suffrage, with a committee. The students will notice the asterisk.',
      security: 'Choice is good. Screened choice is better.',
    },
    broader: {
      tuanpai: 'Trust Hong Kong a little. It earns more than Guangdong some years.',
      princelings: 'Open the gate a little and the whole wall leans.',
      security: 'A broader process. Who has been reading the British papers?',
    },
    delay: {
      aside: { jiang: 'Delay. Hong Kong has always respected a good postponement.' },
    },
  },
  umbrellas: {
    wait: {
      aside: { jiang: 'Wait them out. Rent in Admiralty is very high, even for tents.' },
    },
    clear: {
      aside: { tuanpai: 'Quickly is the most expensive speed.' },
    },
  },
  apec_blue: {
    shut: {
      aside: {
        jiang: 'Shut every factory for a week of blue skies. A beautiful sky, very expensive.',
        tuanpai: 'Blue skies on demand. The people will ask why not on the other 51 weeks.',
      },
    },
    wind: {
      aside: { security: 'Trust the wind? The wind has no Party membership.' },
    },
  },
  aiib: {
    found: {
      aside: { jiang: 'A bank where we hold the keys. My favourite kind of bank.' },
    },
    world_bank: {
      aside: { princelings: 'We wait in their queue, at their desk, in their language.' },
    },
  },
  climate_deal: {
    peak: {
      aside: { jiang: 'Peak by 2030. A long time from now, which is the best time for a peak.' },
    },
    developing: {
      aside: { tuanpai: 'Second biggest economy, and still developing. Like a sixty-year-old student.' },
    },
  },
  football: {
    schools: {
      aside: {
        pla: 'Twenty thousand football schools. Our marching drills could help with the passing.',
        jiang: 'We will need twenty thousand coaches. Shanghai can import some from Brazil.',
      },
    },
    clubs: {
      aside: {
        jiang: 'A European club in every portfolio. Outbound investment with a scarf.',
        security: 'Foreign clubs. Their fans sing very freely. We note it.',
      },
    },
    ping_pong: {
      aside: { tuanpai: 'Table tennis: the only sport where our five-year plans are always fulfilled.' },
    },
  },
  under_the_dome: {
    keep_up: {
      tuanpai: 'Let it run. A hundred million people watched it. That is a constituency.',
      aside: { security: 'One hundred and fifty million views. We counted every one.' },
    },
    take_down: {
      aside: { jiang: 'After the weekend. So only a hundred million people see it.' },
    },
    praise_then_remove: {
      aside: { tuanpai: 'Praise it and delete it. A very complete review.' },
    },
  },
  mic2025: {
    fanfare: {
      aside: { jiang: 'Announce it loudly, and Washington will read every page. Twice.' },
    },
    quiet: {
      aside: { security: 'Quietly. We are very good at quietly.' },
    },
    market: {
      tuanpai: 'Let the companies choose their own chips. They know what they can sell.',
      aside: { pla: 'The market will not build a missile guidance chip by itself.' },
    },
  },
  bull_market: {
    cheer: {
      jiang: 'Every taxi driver in Shanghai is a fund manager now. Patriotic investing!',
      aside: { tuanpai: 'The People\'s Daily as a stock tipster. What could go wrong.' },
    },
    cool: {
      aside: { jiang: 'Cool the margin lending. Gently. Please, gently.' },
    },
  },
  stock_crash: {
    national_team: {
      tuanpai: 'Buy, then. We will discuss the bill when the screens are green again.',
      jiang: 'The national team. Finally a team in red that wins.',
      princelings: 'The state buys what the people sell. Very harmonious.',
      security: 'And anyone who sells now is clearly a speculator.',
      pla: 'Defense stocks first, please. For morale.',
    },
    floor: {
      jiang: 'Let it find its floor? Half of Shanghai is lying on that floor.',
      aside: { tuanpai: 'A floor is a market telling the truth. Rarely popular.' },
    },
    arrest: {
      aside: { security: 'Short sellers. Their position is now short, and so is their sentence.' },
    },
  },
  toilet_revolution: {
    national: {
      aside: {
        tuanpai: 'A revolution the villages actually asked for.',
        pla: 'Every barracks will comply. The army has always led in the field of latrines.',
      },
    },
    provinces: {
      aside: { jiang: 'Leave it to the provinces. Each one will flush in its own way.' },
    },
  },
  devaluation: {
    devalue: {
      aside: { jiang: 'Devalue and call it reform. Shanghai has seen that trick work. Once.' },
    },
    defend: {
      aside: { tuanpai: 'A trillion dollars of reserves. They will feel less like a trillion by Friday.' },
    },
  },
  victory_parade: {
    parade_cut: {
      pla: 'A parade AND a cut? We march past you and then you send us home?',
      aside: { jiang: 'Three hundred thousand fewer pensions to argue about. Elegant arithmetic.' },
    },
    parade: {
      pla: 'Full parade. Twelve thousand troops, perfectly in step. That is the message.',
      aside: { security: 'Excellent. We will close all of Beijing for a week. Our favourite week.' },
    },
    modest: {
      pla: 'Modest? Seventy years since the war, and we hold a reception with tea?',
    },
  },
  pla_reform: {
    sweeping: {
      pla: 'Seven military regions into five theatres? Some of us have dachas in the other two.',
      aside: { security: 'The army under the Commission. We applaud from a safe distance.' },
    },
    incremental: {
      pla: 'Small steps. The army knows all about marching in small steps.',
    },
  },
  two_children: {
    two: {
      aside: { tuanpai: 'Two children, after decades of one. The kindergartens will need a plan.' },
    },
    wait: {
      aside: { jiang: 'Wait for more data. Data that, by definition, takes nine months.' },
    },
  },
  cross_strait: {
    meet: {
      aside: {
        pla: 'Mister and Mister. Not President. Our lawyers worked through the night for that comma.',
        security: 'A handshake in Singapore. Every frame will be studied.',
      },
    },
    decline: {
      pla: 'No handshakes without a handshake on terms.',
    },
  },
  lazy_cadres: {
    campaign: {
      tuanpai: 'They are not lazy, they are frightened. A campaign against fear will frighten them more.',
      jiang: 'Cadres who stopped taking risks now must take risks or be punished for not taking risks?',
      princelings: 'A campaign against people who are scared of campaigns.',
      security: 'We can investigate inaction too. We are very active about inaction.',
      pla: 'In the army, inaction is called "awaiting orders". Very honourable.',
    },
    ease: {
      tuanpai: 'Let people work again. Approvals have been waiting since 2013.',
      jiang: 'A little easing. Business will breathe out. Dinner bookings will resume.',
    },
  },
  circuit_breaker: {
    keep: {
      aside: { jiang: 'It works as designed. It was designed to close the market. It closes the market.' },
    },
    suspend: {
      aside: { tuanpai: 'Four days. A record for the shortest reform of the decade.' },
    },
  },
  generals_cellar: {
    example: {
      pla: 'An example? Many generals have cellars. A cellar is a cultural tradition.',
      aside: { jiang: 'How many bottles? Purely as an inventory question.' },
    },
    internal: {
      pla: 'The army takes care of the army. And the cellar.',
    },
  },
  supply_side: {
    close: {
      jiang: 'Close the mills? The mills are the town. The town is the mayor.',
      aside: { tuanpai: 'Zombie mills, closed. Now we need jobs for the zombies.' },
    },
    merge: {
      tuanpai: 'Bigger firms, bigger efficiency, on paper. Good.',
      jiang: 'Two zombies make one stronger zombie. The banks will lend to it.',
      princelings: 'A national champion. Even if the champion is lying down.',
      security: 'One large firm is easier to supervise than ten small ones.',
      pla: 'Big steel makes big ships. Merge away.',
    },
  },
  resemblance: {
    ban: {
      aside: { jiang: 'Ban a cartoon bear. The bear has lawyers, and they are from Disney.' },
    },
    ignore: {
      aside: { security: 'Ignore it. We will ignore it very carefully, image by image.' },
    },
    lean_in: {
      aside: {
        tuanpai: 'A honey campaign. Someone will need to explain the joke to the provincial propaganda offices.',
        pla: 'Bears are strong animals. The comparison is not unflattering. I say nothing more.',
      },
    },
  },
  capital_flight: {
    controls: {
      jiang: 'Tighter controls. Some of our friends\' children study abroad, you know. Expensively.',
      aside: { security: 'Suitcases are easy to search. We have scanners.' },
    },
    flow: {
      aside: { tuanpai: 'Let the money flow. To Vancouver, mostly.' },
    },
  },
  arbitration: {
    waste_paper: {
      pla: 'Waste paper. The navy agrees. The navy has many ships on that paper.',
      aside: { jiang: 'Our lawyers will still read it. Carefully. In private.' },
    },
    manila: {
      aside: { pla: 'Quiet negotiations. The navy will keep quietly patrolling.' },
    },
    ignore: {
      aside: { tuanpai: 'Ignore an international court. A bold diplomatic technique.' },
    },
  },
  g20: {
    lavish: {
      aside: {
        jiang: 'Hangzhou will be magnificent. Fountains. A light show. Tea from the best hills.',
        security: 'We will evacuate the city first. Lavish and empty.',
      },
    },
    modest: {
      aside: { tuanpai: 'A modest summit. The eight-point rules would be proud.' },
    },
  },
  the_core: {
    accept: {
      tuanpai: 'A core. Collective leadership with one collective.',
      jiang: 'Our former leader was a core too. It is an interesting title to hold.',
      security: 'A core gives the apparatus clarity. We like clarity.',
      aside: { xi: 'Humbly. Very humbly. We have drafted the humility.' },
    },
    decline: {
      tuanpai: 'Collective leadership, as the constitution says. Thank you.',
      aside: { xi: 'Decline? We had the banners printed.' },
    },
  },
  us_election: {
    prepare: {
      aside: { pla: 'Prepare for a trade war. Finally, a war we are allowed to prepare for.' },
    },
    soybeans: {
      aside: {
        jiang: 'Flattery and soybeans. Iowa will love us. Briefly.',
        tuanpai: 'Buying soybeans is the oldest diplomacy. Farmers vote.',
      },
    },
    wait: {
      aside: { security: 'Wait and see. We are excellent at seeing.' },
    },
  },
  bike_mountain: {
    bloom: {
      aside: {
        jiang: 'Let a thousand bike apps bloom. Then let nine hundred and ninety go bankrupt.',
        security: 'Every bike has GPS. We are very interested in cycling.',
      },
    },
    regulate: {
      aside: { tuanpai: 'Regulate it early, before the bicycles become a mountain range.' },
    },
  },
  davos: {
    defend: {
      tuanpai: 'Free trade, from us, at Davos. The Swiss will check their watches.',
      jiang: 'Champion of globalization, while the Great Firewall stays up. A careful speech.',
      princelings: 'Lecturing the West on open markets. Our fathers would laugh.',
      security: 'Open the markets, not the internet. Please underline that.',
      pla: 'Globalization. Yes. Do they sell aircraft engines yet?',
    },
    premier: {
      aside: { jiang: 'The Premier goes. Someone has to hold the umbrella in the snow.' },
    },
  },
  xiongan: {
    millennium: {
      aside: {
        jiang: 'A plan for a thousand years. Property prices rose by forty percent overnight.',
        tuanpai: 'A millennium plan. The first review is in the year 3017.',
      },
    },
    decade: {
      aside: { princelings: 'A decade. A modest millennium.' },
    },
  },
  brf: {
    pledge: {
      aside: { jiang: 'One hundred and twenty-four billion. Let us hope the projects are visible from space.' },
    },
    consolidate: {
      aside: { tuanpai: 'Finish the projects. A revolutionary concept.' },
    },
  },
  port_lease: {
    lease: {
      aside: { pla: 'A port for ninety-nine years. Hong Kong once made the same deal, the other way.' },
    },
    restructure: {
      aside: { jiang: 'Generous restructuring. Our bankers will need a long lie-down.' },
    },
  },
  paris: {
    reaffirm: {
      aside: { tuanpai: 'We stay in Paris. For once, they leave and we look like the grown-ups.' },
    },
    slow: {
      aside: { jiang: 'Quietly slower. The coal mines are very grateful, and very quiet.' },
    },
  },
  doklam: {
    road: {
      pla: 'A road is a road. Ours is going where our maps say.',
      aside: { tuanpai: 'A summit in two months, and a standoff now. The diplomats are very hopeful.' },
    },
    disengage: {
      pla: 'We disengage before the summit. Then after the summit, we engage the summit.',
    },
  },
  rockets: {
    sanctions: {
      tuanpai: 'Sanctions on our only treaty ally. Our border towns will pay first.',
      jiang: 'Dandong trades with them. Dandong will be unhappy.',
      princelings: 'We fought a war for that peninsula. In my father\'s generation, we did not vote with Washington.',
      security: 'A collapse next door would be very busy for us.',
      pla: 'Our comrades in arms. Their rockets point the other way. Mostly.',
    },
    shield: {
      aside: { jiang: 'Shield them. Again. They never send thank-you notes.' },
    },
    coal: {
      aside: { security: 'Stop buying the coal. The smugglers will be delighted.' },
    },
  },
  congress19: {
    thought: {
      tuanpai: 'Your name in the constitution. Only Mao has done that while alive.',
      jiang: 'Our leader had to wait for his Theory. Retirement, then the honour. Interesting order.',
      security: 'Thought is the clearest instruction there is. The apparatus will study it. Thoroughly.',
      aside: { xi: 'We already have the study materials. Three volumes. Pocket edition too.' },
    },
    addendum: {
      aside: { tuanpai: 'An addendum. Modest. In small print. Elders love small print.' },
    },
    successor: {
      xi: 'A successor? Now? The cadres will start bowing to someone else.',
      tuanpai: 'A clear successor. Order, at last. The institution survives the person.',
    },
  },
  term_limits: {
    draft: {
      tuanpai: 'Two terms was the one rule everyone trusted. Without it, every Congress is a fight.',
      jiang: 'Our leader left on schedule. Everyone has been on schedule since.',
      aside: { security: 'Continuity is stability. We have no objection at all.' },
    },
    leave: {
      tuanpai: 'Leave them. Some rules exist so nobody has to discuss them.',
      aside: { xi: 'Leave them. For now. In writing, we said "for now"?' },
    },
  },
  round_numbers: {
    accept: {
      tuanpai: 'The numbers are round, but they are our numbers. The provinces need their promotions.',
      jiang: 'Seven point zero, exactly as planned. The economy is very obedient this year.',
      princelings: 'Round numbers are a sign of discipline.',
      security: 'Accurate statistics are a security issue. These are very secure.',
      pla: 'Our budgets are also round. Round upwards.',
    },
    auditors: {
      tuanpai: 'Auditors in the provinces. Every governor will find a stomach ache.',
      jiang: 'Audit the numbers and the numbers will audit back.',
      princelings: 'Who audits the auditors? Every family has an accountant.',
      security: 'Statistics inspectors with search powers. That is our job.',
      pla: 'Auditors near the barracks? Our fuel numbers are a sensitive matter.',
    },
  },
  square_dance: {
    aunties: {
      aside: {
        security: 'The aunties are the best-organized mass movement in the country. Never anger them.',
        tuanpai: 'Side with the aunties. They vote with their feet. Literally, at 7 p.m.',
      },
    },
    decibels: {
      aside: { jiang: 'Decibel limits. Shanghai\'s aunties already own better speakers than our embassy.' },
    },
    fitness: {
      aside: { pla: 'National fitness. The aunties march better than some of our reserves.' },
    },
  },
  petitioner: {
    reverse: {
      tuanpai: 'Reverse the land seizure? Every county will hear. A hundred thousand petitioners will start walking.',
      jiang: 'Reverse it and the developer sues the county, the county sues the bank, the bank calls us.',
      princelings: 'Reverse one seizure and you reverse a thousand. Do you have that much land?',
      security: 'Rewarding the petitioner rewards the petition. The trains to Beijing will be full.',
      pla: 'Some of that land was bought by army enterprises. I say nothing further.',
    },
    promise: {
      tuanpai: 'A promise. It costs nothing today, which is the whole charm of a promise.',
      jiang: 'Excellent. The county will keep its promise as long as the promise is not specific.',
      princelings: 'Send her home with dignity. And a train ticket.',
      security: 'Home. That is the right direction for a petitioner.',
      pla: 'Promises. The army also sends them home with promises.',
    },
  },
  tech_founder: {
    applaud: {
      jiang: 'Innovation, applauded. Our Shanghai friends will order champagne. Quietly.',
      aside: { security: 'Applaud the spirit. We will keep an eye on the body.' },
    },
    tea: {
      aside: {
        security: 'Tea. The most effective beverage in the country.',
        jiang: 'Tea with the regulators. Her market value will now drink it too.',
      },
    },
  },
  pandas: {
    lend: {
      aside: {
        pla: 'Our most effective soft power is a bear that cannot be bothered to mate.',
        jiang: 'Lend them, at one million dollars a year. Pandas are excellent diplomats.',
      },
    },
    leverage: {
      aside: { tuanpai: 'Pandas as leverage. The zoo children will hold their governments to account.' },
    },
  },
  boycott: {
    encourage: {
      aside: {
        jiang: 'Let it run. Just not near our joint ventures.',
        security: 'A spontaneous boycott. We know exactly how spontaneous.',
      },
    },
    discourage: {
      aside: { tuanpai: 'Cool it down. The supermarkets employ Chinese people.' },
    },
  },

  // ---------------------------------------------------------------- yearly meetings
  two_sessions: {
    ambitious: {
      tuanpai: 'An ambitious target becomes an ambitious debt by December.',
      jiang: 'Seven percent. A nice number. The provinces will produce eight.',
      aside: { pla: 'Ambitious growth. The budget grows with it. Good.' },
    },
    realistic: {
      tuanpai: 'A target the economy can meet without help from the statisticians.',
      aside: { jiang: 'Realistic. The word sounds like a downgrade, even when it is right.' },
    },
  },
  cewc: {
    stability: {
      aside: {
        jiang: 'Progress while maintaining stability. Our favourite sentence. It never offends anyone.',
        tuanpai: 'Everyone agrees stability is good. Nobody agrees what it means.',
      },
    },
    market: {
      tuanpai: 'Market reform. Again. This time, perhaps, with feeling.',
      jiang: 'Deepen market reform. The state-firm bosses have asked us to clarify how deep.',
    },
    stimulus: {
      jiang: 'Stimulus. Shanghai\'s cranes will be very stimulated.',
      aside: { tuanpai: 'Another round. The debt figures need a new decimal place.' },
    },
  },

  // ---------------------------------------------------------------- organs and personnel
  polileg_downgrade: {
    downgrade: {
      security: 'Off the Standing Committee? Who will tell the police that their voice is gone? Us?',
      aside: { tuanpai: 'One fewer chair. The table looks more collective already.' },
    },
    keep: {
      security: 'A seat at the table. Better for everyone. Especially for the table.',
    },
  },
  surnamed_party: {
    surnamed: {
      aside: { jiang: 'All media surnamed Party. The family reunion will be very large.' },
    },
    loosen: {
      aside: { security: 'More investigative reporting. We will investigate the reporters back.' },
    },
  },
  guard_bureau: {
    loyalist: {
      tuanpai: 'Your own bodyguard runs the guard bureau. Who will guard us from your guards?',
      jiang: 'A man from your own detail. Very loyal. To one person.',
      princelings: 'The guard bureau once arrested the Gang of Four. People remember these things.',
      security: 'This bureau has always been professional. Until now we thought it would stay so.',
      pla: 'The guard regiment was army once. Nobody asked us.',
    },
    professionals: {
      aside: { xi: 'Professionals. Every professional has a patron. Do we know which?' },
    },
  },
  mss_chief: {
    ccdi_man: {
      security: 'A discipline inspector running the spies? He will be investigating the furniture.',
      aside: { princelings: 'A disciplined spy service. Imagine.' },
    },
    incumbent: {
      security: 'A man from the ministry knows where the files are, and why some of them stay closed.',
    },
  },
  pap_reform: {
    under_cmc: {
      security: 'The Armed Police were ours, too. Dual command was a sensible arrangement. For us.',
      aside: { pla: 'More troops under the Commission. The Commission is pleased to receive them.' },
    },
    leave: {
      security: 'Dual command means double loyalty. Twice as safe.',
    },
  },
  four_consciousnesses: {
    all_cadres: {
      tuanpai: 'Every cadre, studying four consciousnesses. The fifth one, sleep, will suffer.',
      aside: { security: 'We will check their notes. Neatness counts.' },
    },
    politburo_only: {
      aside: { jiang: 'Politburo only. Good. We are already very conscious.' },
    },
  },
  xu_caihou: {
    expel: {
      pla: 'He was vice-chairman of the Commission. Military prosecutors will be prosecuting their own pay grade.',
      aside: { jiang: 'They say he kept a lot of cash. The counting machines may also need prosecuting.' },
    },
    retire: {
      pla: 'He is ill. Let illness finish it. The army takes care of its own.',
    },
  },
  ling_purge: {
    investigate: {
      tuanpai: 'The chief of staff of our former General Secretary? This is a message, and we have received it.',
      aside: { security: 'A thorough investigation. The Ferrari is already in evidence.' },
    },
    spare: {
      tuanpai: 'Respect for the former General Secretary is respect for the Party.',
    },
  },
  zhou_verdict: {
    televise: {
      security: 'On the evening news? The entire apparatus will watch its old chief in a prison jacket.',
      aside: { tuanpai: 'Prime time. The ratings will be political.' },
    },
    bulletin: {
      aside: { security: 'Three paragraphs. Our old chief deserved at least four.' },
    },
  },
  guo_boxiong: {
    expel: {
      pla: 'Another vice-chairman. Soon the old Commission will be meeting in Qincheng prison.',
    },
    retire: {
      pla: 'A reprimand. The army appreciates proportion.',
    },
  },
  sun_zhengcai: {
    remove: {
      tuanpai: 'The man everyone thought was next. Everyone will learn there is no next.',
      jiang: 'Removing a Politburo member months before the Congress. The seating chart will need a rewrite.',
      princelings: 'Chongqing again. The city keeps doing this to its leaders.',
      security: 'A sudden case. We had heard nothing. We hear everything.',
      pla: 'Chongqing is a big garrison. We would like to be informed in advance next time.',
    },
    keep: {
      aside: { xi: 'Let him stay? He has been slow on the Bo Xilai clean-up. We noticed.' },
    },
  },
  pers_discipline: {
    wang_stays: {
      tuanpai: 'Sixty-eight means retirement. We had a rule. It was the only one everybody liked.',
      princelings: 'The best tiger hunter stays. Some rules are for others.',
    },
    zhao_leji: {
      xi: 'An old colleague, quiet and reliable. He will not surprise you.',
    },
    youth_league: {
      tuanpai: 'One of our own at Discipline. Fairness, at last, for all networks.',
      aside: { security: 'A Youth Leaguer running discipline. He will need a lot of help from us.' },
    },
  },
  pers_heir: {
    no_heir: {
      tuanpai: 'No one under sixty on the Standing Committee? Then who governs after 2022?',
      aside: { xi: 'The question of succession has been postponed until the question of succession.' },
    },
    hu_chunhua: {
      tuanpai: 'Hu Chunhua. Steady, young, and a Youth League man. The correct choice.',
      aside: { jiang: 'Little Hu. Everyone will start calling him that and stop meaning it as a joke.' },
    },
    chen_miner: {
      tuanpai: 'Chen Min\'er is your man from Zhejiang. That is not an heir. That is a mirror.',
      jiang: 'Your Zhejiang propaganda chief. A fine writer. Can he run Shanghai?',
    },
  },
  pers_slate: {
    historical: {
      jiang: 'Wang Huning and Han Zheng. Shanghai, twice. A very reasonable selection.',
      aside: { tuanpai: 'A theorist who served three leaders. He will serve you too, and then theorise.' },
    },
    loyalists: {
      jiang: 'Two seats for your own network. The table is starting to look like a mirror.',
      aside: { xi: 'We are very honoured. We would like to say so in the minutes.' },
    },
    balanced: {
      tuanpai: 'One seat each. That is what collective leadership looks like.',
      jiang: 'Balance! A table on two legs falls over.',
    },
  },

  // ---------------------------------------------------------------- red phone
  tianjin: {
    open: {
      aside: { tuanpai: 'Hold officials accountable. The ones who survived, presumably.' },
    },
    control: {
      aside: { security: 'Control the coverage. The reporters have already been invited to stay elsewhere.' },
    },
  },
  midnight_general: {
    pay: {
      pla: 'Pay rises. Morale will be magnificent by morning.',
      aside: { jiang: 'The Finance Ministry will be up all night too.' },
    },
    inspectors: {
      pla: 'Inspectors, at night? Officers will remember who sent them.',
    },
  },
  the_fixer: {
    look_away: {
      jiang: 'Look away. A very old Chinese technique. Highly effective.',
    },
    detain: {
      jiang: 'Detain her and her contact list goes public. Some of us are on the first page.',
      aside: { security: 'We have room. Always.' },
    },
    use: {
      aside: {
        security: 'Use what she knows. Information is the only currency that never inflates.',
        princelings: 'A fixer for us now. Very modern.',
      },
    },
  },
  too_close: {
    prosecute: {
      xi: 'He is one of us. If you prosecute him, nobody in our network sleeps tonight.',
      aside: { princelings: 'Nobody above discipline. Admirable. Truly. We will see.' },
    },
    retire: {
      xi: 'Retire him. Quietly. He has a nice garden in Fujian.',
    },
  },

  // ---------------------------------------------------------------- Taiwan & US
  strait_tsai: {
    suspend: {
      aside: { jiang: 'Suspend contact. Taiwanese businessmen will call us on their personal phones.' },
    },
    drills: {
      tuanpai: 'Exercises near the island help her more than any election poster.',
      pla: 'Large exercises. Fuel, ships, aircraft. The army has missed you, Chairman.',
    },
    wait: {
      pla: 'Wait? The army has been waiting since 1949.',
    },
  },
  strait_call: {
    petty_trick: {
      aside: { tuanpai: 'A petty trick. Call it that and nobody has to answer the phone.' },
    },
    carrier: {
      pla: 'Sail the Liaoning! At last, a cruise.',
    },
    pressure: {
      aside: { jiang: 'Lean on American companies. They will lean on their senators. Lobbying, with characteristics.' },
    },
  },
  cyber_law: {
    strict: {
      security: 'To the letter. And we will decide which letters.',
    },
    light: {
      security: 'Lightly? A law enforced lightly is a suggestion.',
      aside: { jiang: 'Lightly. Foreign firms will be grateful in the form of investment.' },
    },
  },

  // ---------------------------------------------------------------- speeches
  speech_2012: {
    dream: {
      princelings: 'The Chinese Dream. Our parents dreamt it in caves.',
      pla: 'A strong nation dream needs a strong army dream. We will take care of that part.',
    },
    tigers: {
      jiang: 'Tigers and flies together. Together is a frightening word.',
      security: 'Tigers. All of us have watched tigers on television. Never in the room.',
    },
    cage: {
      tuanpai: 'Power in a cage of institutions. We would like a key to that cage made in triplicate.',
      aside: { security: 'Cages are our specialty. We will help with the design.' },
    },
  },
  speech_2013: {
    market: {
      tuanpai: 'The decisive role. The most important sentence of the plenum.',
      jiang: 'The market decides. Shanghai has been ready for this speech since 1990.',
      security: 'Markets are good servants. Terrible masters.',
    },
    green: {
      tuanpai: 'Lucid waters, lush mountains. The provinces will plant ten billion saplings by Friday.',
      aside: { jiang: 'Mountains of gold. Property developers have heard the second half.' },
    },
    law: {
      security: 'The rule of law. We are the law. Does this rule us?',
      aside: { tuanpai: 'Rule of law. Not rule by law. Please check the preposition.' },
    },
  },
  speech_2015: {
    supply_side: {
      tuanpai: 'Reform from the supply side. Our economists have been waiting for a slogan.',
      jiang: 'Supply-side. In Shanghai, we say "fewer mills, angrier mayors".',
    },
    sharing: {
      tuanpai: 'Shared development. The coastal provinces will share very generously, in theory.',
      aside: { jiang: 'Sharing. A lovely word for a tax.' },
    },
    housing: {
      jiang: 'Houses are not for speculation? Every family in Shanghai owns three. Who will tell them?',
      aside: { tuanpai: 'For living in. A radical idea, in property.' },
    },
  },
  speech_2017: {
    new_era: {
      xi: 'A new era. We will need new textbooks, new banners, a new app.',
      aside: { jiang: 'A new era. The last one was so recent.' },
    },
    party_leads: {
      tuanpai: 'East, west, south, north and centre. What is left for the government to lead? The weather?',
      security: 'The Party leads everything. Including us. Especially us. We understand.',
    },
    shared_future: {
      pla: 'A shared future for mankind. Does mankind share our maps of the South China Sea?',
      aside: { jiang: 'A community of shared future. Shanghai would like shares in it.' },
    },
  },
};

/** When a bloc takes a side on an option with no line written for it (a shift in the game's balance made it care): its own voice. */
export const stanceLines: Record<'support' | 'oppose', Record<RoomBloc, string[]>> = {
  support: {
    xi: ['Exactly what we would have suggested. Exactly.', 'This is the line. We will hold it.', 'The comrades from Zhejiang will be pleased.'],
    tuanpai: ['A sensible proposal. The provinces can live with it.', 'This follows procedure. We support it.', 'The grassroots will understand this.'],
    jiang: ['Business will like this. Business likes very few things.', 'Shanghai can work with this.', 'Very pragmatic. We approve.'],
    princelings: ['Finally, some resolve.', 'Our fathers would have signed this.', 'Strong. Correct. Overdue.'],
    security: ['This is good for stability.', 'Order is maintained. We support.', 'The apparatus can enforce this. Easily.'],
    pla: ['The army supports. Loudly.', 'This is good for the troops.', 'Firm. Like a parade ground.'],
  },
  oppose: {
    xi: ['With respect, this is not the line we agreed on.', 'This will be read as weakness.'],
    tuanpai: ['The provinces cannot carry this.', 'Ordinary people will pay for this. We should hear from the grassroots first.', 'Collective leadership means we discuss before we decide.'],
    jiang: ['Shanghai will not like this. Neither will the markets.', 'Business confidence is fragile enough already.', 'Let us not throw away what reform has built.'],
    princelings: ['Our fathers did not build this country to see it done by halves.', 'This lacks resolve.'],
    security: ['Stability comes first. This opens a door we cannot close.', 'Public security cannot guarantee order if we do this.'],
    pla: ['The army must not be an afterthought.', 'Our officers will ask why they were not consulted.', 'This leaves our flank exposed.'],
  },
};
