// English event text. Keys match ids in src/content/events.ts.
// `result` is shown after choosing and in the end-of-quarter news ticker.
// For gamble choices, `result` is the success text and `failResult` the failure text.
import type { EventText } from '../../engine/types';

export const events: Record<string, EventText> = {
  eight_points: {
    title: 'The Eight-Point Regulation',
    text: 'Your first Politburo meeting. Officials arrive to red carpets, floral arches and a twelve-course lunch in your honor. Your chief of staff slides a draft across the table: new rules on frugality for every cadre in the country.',
    choices: {
      ban: { label: 'Ban banquets, red carpets and flowery speeches', result: 'Luxury liquor prices tumble. Restaurants quietly rename their private rooms "study halls".' },
      remind: { label: 'Issue a gentle reminder about thrift', result: 'The reminder is read aloud at a banquet. Everyone agrees it is very wise.' },
    },
  },
  tigers_flies: {
    title: 'Tigers and Flies',
    text: '"The Party has a corruption problem," says Wang Qishan, who has been handed the discipline commission. "The question is whether we swat flies, or also go after the tigers. Tigers have friends."',
    choices: {
      both: { label: 'Hunt both tigers and flies', result: 'Investigators fan out. Sales of paper shredders reach historic highs.' },
      flies: { label: 'Flies only, for now', result: 'Several county officials are caught. The tigers purr contentedly.' },
      committee: { label: 'Form a committee to study the matter', result: 'The committee is staffed entirely by people who have nothing to worry about.' },
    },
  },
  chinese_dream: {
    title: 'The Chinese Dream',
    text: 'The Propaganda Department needs a slogan for your era. Director Bai has a whiteboard, a stack of focus-group reports and a strong opinion about the word "dream".',
    choices: {
      rejuvenation: { label: '"The great rejuvenation of the Chinese nation"', result: 'The phrase appears on 40 million posters by the end of the week.' },
      prosperity: { label: 'Emphasize prosperity over nationalism', result: 'A softer dream: a flat, a car and clean air. Mostly well received.' },
      committee: { label: 'Let a slogan committee decide', result: 'They return with something catchy. Posters are printed.', failResult: 'They return with a 46-page slogan. Nobody can fit it on a poster.' },
    },
  },
  airpocalypse: {
    title: 'Airpocalypse',
    text: 'Beijing\'s air quality index has gone past the top of the scale. Flights are grounded. Premier Li Keqiang reports that the public is not amused, and that the sky outside the window is a light beige.',
    choices: {
      war: { label: 'Declare war on pollution', result: 'Coal plants are put on notice. Factory owners begin to sweat, though not as visibly as the smokestacks.' },
      hide: { label: 'Publish less detailed air data', result: 'The data improves dramatically. The air does not.' },
      masks: { label: 'Hand out patriotic face masks', result: 'Masks printed with "Breathe for the Motherland" sell out. The air remains unchanged.' },
    },
  },
  embassy_monitor: {
    title: 'A Monitor on the Roof',
    text: 'A foreign embassy has been posting its own hourly air readings online. They disagree with ours. Ambassador Whitfield says the device is "just a small hobby".',
    choices: {
      protest: { label: 'Demand they stop interfering in internal affairs', result: 'The embassy keeps posting. Now people check it twice as often.' },
      publish: { label: 'Publish our own honest data instead', result: 'Our numbers now match theirs. The public is grimly satisfied.' },
    },
  },
  sunnylands: {
    title: 'Shirtsleeves at Sunnylands',
    text: 'The American President invites you to an informal summit at a desert estate in California. No ties. Foreign Minister Wang Yi wants to know what you hope to get out of a very relaxed weekend.',
    choices: {
      new_type: { label: 'Propose a "new type of great-power relations"', result: 'The phrase is repeated in every briefing for a year. Nobody is sure what it means, which is the point.' },
      small_talk: { label: 'Keep it to golf-cart small talk', result: 'A pleasant weekend. The photo of the two of you on a bench is widely published.' },
      cyber: { label: 'Answer hacking complaints with complaints of your own', result: 'Both sides leave with their talking points intact.' },
    },
  },
  cash_crunch: {
    title: 'The Cash Crunch',
    text: 'Interbank lending rates have spiked to 13 percent overnight. Central bank governor Zhou Xiaochuan explains that the shadow banks have been borrowing short and lending long, and are now discovering why that is a bad idea.',
    choices: {
      hold: { label: 'Hold firm and teach the shadow banks a lesson', result: 'Several wealth-management products have a very bad week. Lessons are learned, reluctantly.' },
      inject: { label: 'Inject liquidity quietly', result: 'Calm returns. Debt continues to grow, as is its custom.' },
      blame: { label: 'Blame foreign speculators', result: 'Foreign speculators are unavailable for comment.' },
    },
  },
  trial: {
    title: 'The Trial of a Fallen Star',
    text: 'A former Politburo member is about to stand trial. Director Bai proposes something new: a court microblog posting updates in near real time.',
    choices: {
      liveblog: { label: 'Live-blog the trial', result: 'Millions follow along. The court\'s microblog gains more followers than most pop stars.' },
      closed: { label: 'Keep proceedings behind closed doors', result: 'A short statement is released. Rumors fill the rest.' },
    },
  },
  new_silk_road: {
    title: 'A New Silk Road',
    text: 'You are giving a speech at a university in Kazakhstan. Wang Yi has two drafts in his folder. One mentions roads. The other mentions roads, railways, ports, pipelines and roughly half the planet.',
    choices: {
      grand: { label: 'Announce a vast Belt and Road', result: 'Construction firms across China open new international departments by lunchtime.' },
      pilot: { label: 'Start with a few pilot projects', result: 'A few railways get built. Analysts call it "promising but modest".' },
      domestic: { label: 'Keep the money at home', result: 'Western provinces get new highways. Kazakhstan gets a polite speech.' },
    },
  },
  third_plenum: {
    title: 'The Third Plenum',
    text: 'The Central Committee will publish a reform blueprint. Liu He has drafted a line saying the market should play a "decisive role" in allocating resources. State enterprise chiefs have requested a meeting.',
    choices: {
      decisive: { label: 'Give the market a decisive role', result: 'Economists cheer. State enterprise chiefs schedule more meetings.' },
      characteristics: { label: 'Decisive... with Chinese characteristics', result: 'A carefully balanced document that everyone can quote in support of anything.' },
      small_group: { label: 'Create a leading group for reform, chaired by you', result: 'You now chair the reform group, along with several others. Your calendar fills up.' },
    },
  },
  adiz: {
    title: 'Lines in the Sky',
    text: 'General Zhao unrolls a map of the East China Sea with a new dotted line drawn on it. "An Air Defense Identification Zone," he says. "Every aircraft entering must file a flight plan with us."',
    choices: {
      declare: { label: 'Declare the zone', result: 'Neighbors send bombers through it within the week, just to make a point. So do we.' },
      drawer: { label: 'Keep the map in a drawer', result: 'The general rolls up his map with visible disappointment.' },
      hotline: { label: 'Propose a military hotline instead', result: 'A hotline is installed. Nobody calls, which is considered a success.' },
    },
  },
  demographics: {
    title: 'Demographic Arithmetic',
    text: 'Dr. Qian Lan from the Development Research Center has a chart. The working-age population has started to shrink. She suggests allowing a second child if either parent is an only child.',
    choices: {
      relax: { label: 'Relax the one-child policy', result: 'Fewer couples apply than expected. Apparently children are expensive.' },
      keep: { label: 'Keep it as it is', result: 'The chart is filed. The demographics do not take the hint.' },
    },
  },
  ghost_city: {
    title: 'A City for No One',
    text: 'Provincial Secretary Ma proudly shows you a gleaming new district: museums, an opera house, a stadium and 40,000 apartments. You notice there are no people.',
    choices: {
      praise: { label: 'Praise the GDP figures', result: 'The province reports record growth. The opera house hosts a performance for an audience of security guards.' },
      audit: { label: 'Order a debt audit', result: 'The audit discovers that the province owes money to itself, several times over.' },
      university: { label: 'Move a university campus there', result: 'Twenty thousand students move in. The district now has one very busy noodle shop.' },
    },
  },
  eiffel: {
    title: 'An Eiffel Tower, Approximately',
    text: 'A county has built a one-third-scale Eiffel Tower, a replica Venice canal and a reasonably accurate White House. Secretary Ma calls it "cultural confidence".',
    choices: {
      celebrate: { label: 'Celebrate it as cultural confidence', result: 'Wedding photographers are delighted. French tourists are confused.' },
      ban: { label: 'Ban "weird architecture"', result: 'A directive goes out against "weird buildings". Architects argue at length over what counts as weird.' },
    },
  },
  island_building: {
    title: 'A Great Wall of Sand',
    text: 'General Zhao reports that dredgers can turn several reefs in the South China Sea into islands within two years. "With runways," he adds, with feeling.',
    choices: {
      runways: { label: 'Build islands, with runways', result: 'Satellite photos show new islands appearing like magic. Neighbors are less charmed.' },
      lighthouses: { label: 'Build lighthouses, for everyone\'s safety', result: 'The lighthouses are lovely. They are also on very large concrete platforms.' },
      pause: { label: 'Pause the dredging', result: 'The dredgers sit idle. The general writes a long memo.' },
    },
  },
  biggest_tiger: {
    title: 'The Biggest Tiger',
    text: 'Wang Qishan has evidence against a retired member of the Politburo Standing Committee. There is an old unwritten rule: former Standing Committee members are never investigated.',
    choices: {
      investigate: { label: 'Break the unwritten rule', result: 'The investigation is announced. Several retirees cancel their golf plans.' },
      sleep: { label: 'Let sleeping tigers lie', result: 'The file goes back in the safe. The tiger sends a fruit basket.' },
    },
  },
  flies_upgrade: {
    title: 'Bigger Game',
    text: '"We have caught 20,000 flies," Wang Qishan reports. "The public has started asking about the tigers."',
    choices: {
      tigers_too: { label: 'Go after the tigers as well', result: 'The campaign widens. Banquet halls across the country report record cancellations.' },
      more_flies: { label: 'Catch more flies', result: 'Thirty thousand flies. The tigers remain well fed.' },
    },
  },
  oil_rig: {
    title: 'An Oil Rig at Sea',
    text: 'A state oil company has parked a deep-water drilling rig in disputed waters near the Paracel Islands. Vietnamese boats are circling it. General Zhao asks how many escort ships you would like.',
    choices: {
      escort: { label: 'Hold position with 80 escort ships', result: 'The rig drills. Water cannons are used. Anti-China protests spread in Vietnam.' },
      typhoon: { label: 'Withdraw early, citing typhoon season', result: 'The rig leaves a month ahead of schedule. Meteorologists are thanked for their service.' },
    },
  },
  gas_deal: {
    title: 'The Power of Siberia',
    text: 'After ten years of talks, Russia is ready to sign a 30-year gas deal. Wang Yi notes that Moscow is in a hurry, which might be useful.',
    choices: {
      bargain: { label: 'Drive a hard bargain on price', result: 'The price is excellent. The handshake is a little stiff.' },
      friendship: { label: 'Sign quickly, for friendship', result: 'Toasts are made. The price is described as "a state secret".' },
      lng: { label: 'Diversify and buy more LNG instead', result: 'Tankers arrive from Qatar and Australia. Moscow sulks.' },
    },
  },
  hk_decision: {
    title: 'A Decision on Hong Kong',
    text: 'Hong Kong is due to elect its Chief Executive by universal suffrage. The question is who gets to be a candidate. The draft says a nominating committee will screen them.',
    choices: {
      screened: { label: 'Candidates must be screened by a committee', result: 'The decision is published. Students in Hong Kong begin buying umbrellas.' },
      broader: { label: 'Allow a broader nomination process', result: 'Hong Kong is pleasantly surprised. Several of your colleagues are not.' },
      delay: { label: 'Delay the decision', result: 'The question is postponed. It does not go away.' },
    },
  },
  umbrellas: {
    title: 'Umbrellas in Admiralty',
    text: 'Protesters have occupied main roads in central Hong Kong. Police tear gas has been met with umbrellas, and the umbrellas are now on every front page in the world.',
    choices: {
      wait: { label: 'Wait them out', result: 'Seventy-nine days later, the roads reopen. Umbrella sales return to normal.' },
      clear: { label: 'Clear the streets quickly', result: 'The streets are cleared. The footage is shown on every foreign channel for a month.' },
    },
  },
  apec_blue: {
    title: 'APEC Blue',
    text: 'World leaders arrive in Beijing for the APEC summit in a week. Secretary Ma has a plan to make the sky blue: close every factory within 200 kilometers and give government workers a holiday.',
    choices: {
      shut: { label: 'Shut down every factory nearby', result: 'The sky is a perfect blue. Netizens name the color "APEC Blue": beautiful and temporary.' },
      wind: { label: 'Trust the wind', result: 'A cold front arrives right on time. The sky cooperates.', failResult: 'The wind does not cooperate. Delegates photograph the haze.' },
    },
  },
  aiib: {
    title: 'A Bank of Our Own',
    text: 'Zhou Xiaochuan argues that the World Bank will never give China a vote that matches its size. Why not found an Asian infrastructure bank, and invite everyone?',
    choices: {
      found: { label: 'Found the AIIB and invite everyone', result: 'Britain signs up, then Germany, then France. Washington is not pleased.' },
      world_bank: { label: 'Keep working through the World Bank', result: 'The vote-share reform is promised again. It will happen any decade now.' },
    },
  },
  climate_deal: {
    title: 'A Handshake on Carbon',
    text: 'The Americans are proposing a joint climate announcement. They will cut emissions, and China would commit to peak emissions around 2030.',
    choices: {
      peak: { label: 'Commit to peak by 2030', result: 'The joint announcement makes headlines worldwide. Coal regions are quiet.' },
      developing: { label: 'Insist that developing countries come first', result: 'The talks stall. Coal regions are relieved.' },
    },
  },
  football: {
    title: 'The Football Dream',
    text: 'Director Bai notes that you have said you dream of China qualifying for, hosting and winning a World Cup. The national team has some catching up to do.',
    choices: {
      schools: { label: 'Build 20,000 football schools', result: 'Children across the country are given footballs. Some of them are even interested.' },
      clubs: { label: 'Encourage firms to buy European clubs', result: 'Chinese companies buy stakes in famous clubs. The national team remains the national team.' },
      ping_pong: { label: 'Focus on table tennis, where we already win', result: 'Another gold medal. Football fans sigh.' },
    },
  },
  under_the_dome: {
    title: 'Under the Dome',
    text: 'A self-funded documentary about air pollution has been viewed 200 million times in one weekend. The new environment minister has already praised it. Director Bai is visibly nervous.',
    choices: {
      keep_up: { label: 'Let it stay online', result: 'The country talks about smog for a month. Polluters are briefly ashamed.' },
      take_down: { label: 'Take it down after the weekend', result: 'The film disappears. Everyone has already seen it.' },
      praise_then_remove: { label: 'Praise it officially, then remove it', result: 'A masterclass in mixed messaging. Everyone is equally confused.' },
    },
  },
  mic2025: {
    title: 'Made in China 2025',
    text: 'Liu He presents a plan to become a leader in ten high-tech industries, from robotics to chips. The question is how loudly to announce it.',
    choices: {
      fanfare: { label: 'Announce it with fanfare', result: 'Industry cheers. Foreign capitals print the plan and underline it in red.' },
      quiet: { label: 'Pursue it quietly', result: 'Factories upgrade without much noise. Foreign analysts still find the document.' },
      market: { label: 'Leave it to the market', result: 'Industry gets on with it. State planners feel underemployed.' },
    },
  },
  bull_market: {
    title: 'The Bull Market',
    text: 'The Shanghai index has doubled in a year. State media calls it a "bull market of reform". Dr. Qian notes that farmers are now borrowing money to buy shares.',
    choices: {
      cheer: { label: 'Let the newspapers cheer it on', result: 'Ninety million people open trading accounts. Everyone is a genius.' },
      cool: { label: 'Cool down margin lending', result: 'Prices dip. Investors complain that you have spoiled the party.' },
    },
  },
  stock_crash: {
    title: 'Black Monday, Shanghai',
    text: 'The index has fallen 30 percent in three weeks. Zhou Xiaochuan reports that half the listed companies have suspended trading in their own shares.',
    choices: {
      national_team: { label: 'Send in the "national team" to buy shares', result: 'State funds buy everything that moves. The market stabilizes, sort of.' },
      floor: { label: 'Let prices find their floor', result: 'The floor is much lower than anyone hoped. The newspapers stop cheering.' },
      arrest: { label: 'Arrest the short sellers', result: 'Several traders and a journalist are detained. Foreign funds take note.' },
    },
  },
  toilet_revolution: {
    title: 'The Toilet Revolution',
    text: 'Tourist complaints about public toilets have reached the Standing Committee. Your chief of staff proposes a national program, and has already prepared a slogan.',
    choices: {
      national: { label: 'Launch it nationwide', result: 'Seventy thousand new toilets are built. Several of them have Wi-Fi.' },
      provinces: { label: 'Leave sanitation to the provinces', result: 'The provinces form committees. The toilets remain.' },
    },
  },
  devaluation: {
    title: 'The Yuan Wobbles',
    text: 'Exports are slowing. Zhou Xiaochuan suggests a small devaluation, presented as a market reform. Markets may not see it that way.',
    choices: {
      devalue: { label: 'Devalue and call it reform', result: 'The yuan drops two percent. Global markets drop more.' },
      defend: { label: 'Defend the currency with reserves', result: 'Reserves fall by hundreds of billions. The yuan holds.' },
    },
  },
  victory_parade: {
    title: 'Victory Day Parade',
    text: 'The 70th anniversary of the end of the Second World War. General Zhao has prepared a parade of 12,000 troops. Your speechwriters suggest announcing a troop reduction at the same time.',
    choices: {
      parade_cut: { label: 'Full parade, and announce a 300,000-troop cut', result: 'Tanks roll past Tiananmen as you announce a smaller army. The generals march stiffly.' },
      parade: { label: 'Full parade, no cuts', result: 'Missiles roll past. Foreign military attachés take many photographs.' },
      modest: { label: 'Hold a modest ceremony', result: 'A dignified wreath-laying. The army is not impressed.' },
    },
  },
  pla_reform: {
    title: 'Above the Barracks',
    text: 'General Zhao presents the biggest military reorganization in 60 years: abolish the old military regions and departments, and have everything report to the Central Military Commission, which you chair.',
    choices: {
      sweeping: { label: 'Reorganize everything under the Commission', result: 'Seven military regions become five theater commands. Many generals get new business cards.' },
      incremental: { label: 'Make incremental changes', result: 'Some departments are renamed. The army is grateful.' },
    },
  },
  two_children: {
    title: 'Two Is the New One',
    text: 'The relaxed rules did not produce many extra babies. Dr. Qian suggests allowing two children for every couple.',
    choices: {
      two: { label: 'Allow two children for every couple', result: 'The policy changes. Baby product stocks jump. Births rise for a year or two.' },
      wait: { label: 'Wait for more data', result: 'More data arrives. It is the same data, but more of it.' },
    },
  },
  cross_strait: {
    title: 'A Handshake in Singapore',
    text: 'Taiwan\'s leader has offered to meet in Singapore. It would be the first such meeting since 1949. You would address each other only as "Mister".',
    choices: {
      meet: { label: 'Meet, as Mister and Mister', result: 'An 80-second handshake. Photographers run out of memory cards.' },
      decline: { label: 'Decline without preconditions', result: 'The moment passes. Nobody is surprised.' },
    },
  },
  lazy_cadres: {
    title: 'The Cautious Cadres',
    text: 'Your chief of staff reports an unexpected side effect of the anti-corruption campaign: officials are now so afraid of doing anything wrong that they have stopped doing anything at all.',
    choices: {
      campaign: { label: 'Launch a campaign against inaction', result: 'Officials are now afraid of doing nothing, too. Approvals speed up.' },
      ease: { label: 'Ease off the anti-corruption campaign', result: 'Banquets return, cautiously. So does some paperwork.' },
    },
  },
  circuit_breaker: {
    title: 'The Circuit Breaker',
    text: 'New rules halt trading when the market falls 7 percent. It has been triggered twice in four days, because traders now rush to sell before the halt.',
    choices: {
      keep: { label: 'Keep it. It is working as designed.', result: 'It triggers again. Nobody can trade, which technically stops the losses.' },
      suspend: { label: 'Suspend it after four days', result: 'The circuit breaker is suspended. The regulator\'s chief is reassigned.' },
    },
  },
  generals_cellar: {
    title: 'The General\'s Cellar',
    text: 'A what-if from General Zhao: investigators have found a retired (and entirely fictional) lieutenant general\'s basement filled with cash, jade and very old liquor. The reform has made this easier to discover.',
    choices: {
      example: { label: 'Make an example of him', result: 'Trucks are needed to remove the evidence. Officers everywhere start checking their own basements.' },
      internal: { label: 'Handle it internally', result: 'The general retires to a smaller basement. The army appreciates your discretion.' },
    },
  },
  supply_side: {
    title: 'Supply-Side Structural Reform',
    text: 'China makes half the world\'s steel and needs perhaps two-thirds of it. Liu He proposes shutting down the "zombie" mills that survive only on bank loans.',
    choices: {
      close: { label: 'Close the zombie mills', result: 'Millions of tonnes of capacity are removed. Steel towns go quiet.' },
      merge: { label: 'Merge them into bigger zombies', result: 'Two zombies become one large zombie. It is very efficient at losing money.' },
    },
  },
  resemblance: {
    title: 'An Unfortunate Resemblance',
    text: 'Director Bai reports, carefully avoiding eye contact, that internet users have noticed a resemblance between you and a certain honey-loving cartoon bear.',
    choices: {
      ban: { label: 'Ban the bear', result: 'The bear vanishes from social media. Foreign newspapers find this very funny.' },
      ignore: { label: 'Ignore it', result: 'The memes continue. Some are honestly quite good.' },
      lean_in: { label: 'Lean in: launch a honey-themed campaign', result: 'Surprisingly charming. Foreign media call it "an unexpected sense of humor".', failResult: 'Everyone laughs, though not with you.' },
    },
  },
  capital_flight: {
    title: 'Suitcases of Yuan',
    text: 'Money is leaving the country at a rate of 100 billion dollars a month, much of it in the form of overseas apartments and insurance policies bought in Hong Kong.',
    choices: {
      controls: { label: 'Tighten capital controls', result: 'Outflows slow. Several overseas acquisitions are suddenly "under review".' },
      flow: { label: 'Let the money flow', result: 'Reserves fall below three trillion dollars. Markets get nervous.' },
    },
  },
  arbitration: {
    title: 'The Hague Rules',
    text: 'An international tribunal has ruled in favor of the Philippines on almost every point regarding the South China Sea. Wang Yi needs a response by the afternoon.',
    choices: {
      waste_paper: { label: 'Call the ruling "a piece of waste paper"', result: 'The phrase trends at home. Abroad, it confirms several people\'s worst assumptions.' },
      manila: { label: 'Quietly negotiate with Manila', result: 'The Philippine President visits Beijing and leaves with investment pledges.' },
      ignore: { label: 'Ignore it entirely', result: 'The ruling is not mentioned. It is mentioned everywhere else.' },
    },
  },
  g20: {
    title: 'Hosting the G20',
    text: 'The G20 summit comes to Hangzhou. Wang Yi asks how impressive it should be.',
    choices: {
      lavish: { label: 'Spare no expense', result: 'Factories close, residents are given a week of holiday, and the lake fountain show is spectacular.' },
      modest: { label: 'Host a modest, efficient summit', result: 'Leaders praise the efficiency. Nobody remembers the fountains.' },
    },
  },
  the_core: {
    title: 'The Core',
    text: 'At the Sixth Plenum, the Central Committee is ready to designate you the "core" of the leadership, a title not used since Jiang Zemin.',
    choices: {
      accept: { label: 'Accept the title, humbly', result: 'You are now the core. You accept with great humility, which is noted in every newspaper.' },
      decline: { label: 'Decline in favor of collective leadership', result: 'The elders nod approvingly. Some of them wonder what you are planning.' },
    },
  },
  us_election: {
    title: 'A Surprise in Washington',
    text: 'The American election has produced a result nobody in the foreign ministry predicted. Ambassador Whitfield, a little pale, says the new administration has strong views on trade.',
    choices: {
      prepare: { label: 'Prepare for a trade war', result: 'Planners quietly list American exports that could be tariffed. Soybeans are near the top.' },
      soybeans: { label: 'Flatter them and buy soybeans', result: 'A very large soybean order. A very warm phone call.' },
      wait: { label: 'Wait and see', result: 'You wait. You see.' },
    },
  },
  bike_mountain: {
    title: 'A Mountain of Bicycles',
    text: 'Dozens of bike-sharing startups have flooded cities with 20 million brightly colored bicycles. Dr. Qian asks whether this is innovation or a bubble.',
    choices: {
      bloom: { label: 'Let a thousand bike apps bloom', result: 'Cities fill with bicycles. Photos of bike graveyards go viral a year later.' },
      regulate: { label: 'Regulate it early', result: 'Caps on fleet sizes. The investors grumble, the sidewalks are grateful.' },
    },
  },
  davos: {
    title: 'Champion of Globalization',
    text: 'You are invited to give the opening speech at Davos, at a moment when the West seems to be turning inward. Liu He suggests a defense of free trade.',
    choices: {
      defend: { label: 'Defend free trade at Davos', result: '"Pursuing protectionism is like locking oneself in a dark room." The room applauds.' },
      premier: { label: 'Send the Premier instead', result: 'The Premier gives a sensible speech. It is not widely quoted.' },
    },
  },
  xiongan: {
    title: 'A Plan for a Thousand Years',
    text: 'Secretary Ma proposes a brand-new city south of Beijing, to relieve the capital\'s congestion. He calls it "a plan for the next millennium".',
    choices: {
      millennium: { label: 'Announce a plan for the millennium', result: 'Property speculators arrive overnight. The land is frozen by morning.' },
      decade: { label: 'Scale it down to a decade', result: 'A sensible new district is planned. Nobody calls it historic.' },
    },
  },
  brf: {
    title: 'The Belt and Road Forum',
    text: 'Twenty-nine heads of state have come to Beijing for the first Belt and Road Forum. Wang Yi asks how much money you would like to announce.',
    choices: {
      pledge: { label: 'Pledge 124 billion dollars more', result: 'Applause in the hall. Finance ministry officials applaud slightly less.' },
      consolidate: { label: 'Focus on finishing existing projects', result: 'A sober forum. Several half-built railways get finished.' },
    },
  },
  port_lease: {
    title: 'A Port in Sri Lanka',
    text: 'Sri Lanka cannot repay the loans for its new Hambantota port. It offers a 99-year lease instead. Dr. Qian warns about how this will look.',
    choices: {
      lease: { label: 'Accept the 99-year lease', result: 'A deep-water port. Foreign papers coin the phrase "debt-trap diplomacy".' },
      restructure: { label: 'Restructure the debt generously', result: 'Sri Lanka is grateful. The bank\'s accountants are not.' },
    },
  },
  paris: {
    title: 'Washington Leaves Paris',
    text: 'The United States is withdrawing from the Paris climate agreement. Wang Yi sees an opportunity for China to look like the responsible adult.',
    choices: {
      reaffirm: { label: 'Reaffirm our commitment loudly', result: 'European leaders call to thank you. Coal regions pretend not to hear.' },
      slow: { label: 'Quietly slow our own commitments', result: 'Nobody notices at first. Then everybody does.' },
    },
  },
  doklam: {
    title: 'Standoff at Doklam',
    text: 'Indian troops have crossed into a disputed plateau to stop a Chinese road crew. General Zhao wants to finish the road. A BRICS summit hosted by China is weeks away.',
    choices: {
      road: { label: 'Build the road regardless', result: 'Seventy-three days of standoff. The summit is tense.' },
      disengage: { label: 'Disengage before the summit', result: 'Both sides withdraw. Both sides announce victory.' },
    },
  },
  rockets: {
    title: 'Rockets Next Door',
    text: 'North Korea has tested another intercontinental missile. Everyone is looking at Beijing.',
    choices: {
      sanctions: { label: 'Back new UN sanctions', result: 'The sanctions pass unanimously. Pyongyang\'s state media is unflattering.' },
      shield: { label: 'Shield our ally', result: 'The resolution is watered down. Washington is furious.' },
      coal: { label: 'Quietly stop buying their coal', result: 'Coal ships turn around at sea. Everyone pretends not to notice.' },
    },
  },
  congress19: {
    title: 'The 19th Party Congress',
    text: 'Three and a half hours of speech are ready. One question remains: should your political thought be written into the Party constitution under your own name?',
    choices: {
      thought: { label: 'Enshrine "Xi Jinping Thought"', result: 'You join Mao as the only leaders named in the constitution in their lifetime. Bookshops reorganize.' },
      addendum: { label: 'Add a modest addendum to Party theory', result: 'A sensible new chapter, credited to the collective. The elders are reassured.' },
      successor: { label: 'Name a clear successor', result: 'A younger leader is promoted. Everybody starts calculating the year 2022.' },
    },
  },
  term_limits: {
    title: 'About Those Term Limits',
    text: 'Your chief of staff mentions, very casually, that the constitution limits the presidency to two terms, and that constitutions can be amended.',
    choices: {
      draft: { label: 'Start drafting an amendment', result: 'A committee begins work in great secrecy. It leaks within the hour.' },
      leave: { label: 'Leave them alone', result: 'The limits stay. Your colleagues relax a little.' },
    },
  },
  round_numbers: {
    title: 'Suspiciously Round Numbers',
    text: 'Secretary Ma\'s province reports growth of exactly 10.0 percent again. Electricity use has fallen.',
    choices: {
      accept: { label: 'Accept the numbers', result: 'The figures go into the national total. Economists abroad add a footnote.' },
      auditors: { label: 'Send the auditors', result: 'Growth is revised to 6.8 percent. Secretary Ma looks hurt.' },
    },
  },
  square_dance: {
    title: 'The Square-Dancing Aunties',
    text: 'Aunt Zhang leads 200 retirees in nightly dancing in a residential square. The neighbors have complained about the speakers. Somebody threw a bucket of something.',
    choices: {
      aunties: { label: 'Side with the aunties', result: 'The music gets louder. Aunt Zhang sends you a photo of the formation.' },
      decibels: { label: 'Set decibel limits', result: 'The dancing continues with headphones. The neighbors sleep.' },
      fitness: { label: 'Make it a national fitness program', result: 'Square dancing gets official choreography. Aunt Zhang is thrilled, the aunties less so.' },
    },
  },
  petitioner: {
    title: 'A Petitioner at the Gate',
    text: 'Aunt Zhang has traveled to Beijing on behalf of her village, whose farmland was taken for a development project by local officials.',
    choices: {
      reverse: { label: 'Reverse the land seizure', result: 'The village gets its land back. Local officials are reassigned.' },
      promise: { label: 'Send her home with a promise', result: 'She goes home with a letter. She will be back.' },
    },
  },
  tech_founder: {
    title: 'A Tech Founder\'s Speech',
    text: 'Lucy Hou, founder of a very large (and fictional) internet company, has given a speech saying regulators are "stuck in the pawnshop era".',
    choices: {
      applaud: { label: 'Applaud the spirit of innovation', result: 'Her company\'s share price rises. Regulators sharpen their pencils.' },
      tea: { label: 'Invite her in for tea', result: 'She is not seen in public for several weeks. Her next speech is about agriculture.' },
    },
  },
  pandas: {
    title: 'A Request for Pandas',
    text: 'A European zoo would very much like a pair of giant pandas. The country in question is also negotiating a trade deal with us.',
    choices: {
      lend: { label: 'Lend a pair', result: 'The pandas arrive to crowds of thousands. Relations improve noticeably.' },
      leverage: { label: 'Not until the trade deal is signed', result: 'The deal is signed. The pandas are on their way.' },
    },
  },
  boycott: {
    title: 'A Patriotic Boycott',
    text: 'Online nationalists are calling for a boycott of a foreign (fictional) coffee chain over a map that left out some islands.',
    choices: {
      encourage: { label: 'Let it run', result: 'The chain apologizes three times. Its stores are empty for a month.' },
      discourage: { label: 'Cool it down', result: 'State media urges "rational patriotism". Netizens grumble.' },
    },
  },
};
