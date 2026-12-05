// Faction quips for the 2018–2035 cards (src/content/events4.ts). Same shape and voices as ./quips.ts:
// a bloc's own line when it supports or opposes an option, `aside` for wry remarks from blocs that do not care.
// Lines belong to blocs, never to the real person in a seat.
import type { ChoiceQuips } from './quips';

export const quips4: Record<string, Record<string, ChoiceQuips>> = {
  // ================================================================== 2018
  e4_amendment: {
    unanimous: {
      tuanpai: 'Not a single no? Even the Soviets let one delegate cough.',
      aside: { security: 'We will be counting the buttons. Personally.' },
    },
    allow_dissent: {
      aside: { jiang: 'Two brave souls. I hope their restaurants survive the inspection.', pla: 'Two against. In the army we would call that a training accident.' },
    },
    no_fanfare: {
      tuanpai: 'Quietly is better. Constitutions should not be amended with fireworks.',
      aside: { xi: 'Bury it? It is the best thing in the whole package!' },
    },
  },
  e4_successor_test: {
    keep_word: {
      tuanpai: 'A promise kept. Rules that bind the top are the only rules that bind anyone.',
      aside: { xi: 'But… we already printed the new posters.' },
    },
    amend_anyway: {
      xi: 'Continuity is a virtue. Ask anyone in this room who owes you a job.',
      tuanpai: 'And the man you promised the job to? Do we tell him, or does he read it in the People\'s Daily?',
    },
  },
  e4_supervision: {
    create: {
      tuanpai: 'Most of the people it covers are teachers and doctors. Are they the tigers now?',
      jiang: 'So the hospital director and the harbour master get inspectors too. Lovely for morale.',
      princelings: 'Our families served the Party. Now we are to be "supervised" like clerks?',
      security: 'A new detention power, outside our courts. Interesting. Who keeps the keys?',
      pla: 'It does not cover the army, I trust. The army has its own inspectors. Very thorough ones.',
    },
    party_only: {
      tuanpai: 'Good. The state should be governed by law, not by Party committees with handcuffs.',
      jiang: 'A sensible limit. Business needs to know who can knock on the door.',
      princelings: 'Wise. Some families have given enough.',
      security: 'The courts and the police remain the courts and the police. As it should be.',
      pla: 'Fewer inspectors. The army approves of fewer inspectors.',
    },
  },
  e4_zte: {
    pay: {
      jiang: 'Pay, smile, and reopen the factory. That is how Shanghai has always handled foreigners.',
      pla: 'American compliance officers inside a Chinese telecoms firm. Shall we give them our radio codes too?',
    },
    retaliate: {
      jiang: 'Hit their pork, they hit our phones. Everyone loses, but at least loudly.',
      pla: 'Finally. They should learn that sanctions have a return address.',
    },
    self_reliance: {
      pla: 'Our own chips. Our missiles would like that very much.',
      aside: { jiang: 'Self-reliance. A very expensive word. Who is writing the cheques?' },
    },
  },
  e4_tariffs: {
    match: {
      jiang: 'Soybeans for soybeans. Our pig farmers will be paying American prices by Christmas.',
      pla: 'Dollar for dollar. That is how you speak to bullies.',
    },
    buy: {
      jiang: 'Buy their beans, keep our markets. A merchant\'s solution. I like merchants.',
      princelings: 'Our grandfathers did not stand up in 1949 so we could kneel for soybeans.',
    },
    devalue: {
      jiang: 'A cheaper yuan. The export zones send their thanks, and their tax receipts.',
      aside: { security: 'Capital controls will need tightening. We have staff for that.' },
    },
  },
  e4_xinjiang: {
    vocational: {
      tuanpai: 'Call them schools if you like. The foreign press will call them something else, and they will have satellite pictures.',
      security: 'Vocational training. Our instructors are very dedicated. Some work twenty-four hours.',
    },
    tours: {
      security: 'Guided tours. We do guiding very well.',
      aside: { jiang: 'Bring them to Shanghai afterwards. The food is better.' },
    },
    wind_down: {
      xi: 'Release them? The region has been quiet for a year. Is that not the result we wanted?',
      security: 'Years of work, emptied out in a season. When the next bomb goes off, remember this meeting.',
    },
  },
  e4_meng: {
    detain: {
      jiang: 'Two Canadians in exchange for one executive. Our trade partners will be reviewing their travel plans.',
      security: 'Two Canadians with interesting contacts. We have been watching them anyway.',
    },
    canola: {
      aside: { jiang: 'Canola. Very precise. Ottawa grows nothing else we need anyway.', pla: 'Rapeseed. The weapon of choice.' },
    },
    courts: {
      jiang: 'Let the lawyers work. They are expensive, but cheaper than a trade war with Canada.',
      pla: 'They kidnap our national champion and we file papers? My officers are asking what our flag is for.',
    },
  },
  e4_gene_babies: {
    prosecute: { aside: { security: 'Three years. He will have time to reflect on ethics.', jiang: 'Shenzhen will be fine. Shenzhen is always fine.' } },
    quiet: { aside: { security: 'Quiet is our specialty.', tuanpai: 'The scientific community abroad does not do quiet.' } },
  },

  // ================================================================== 2019
  e4_huawei_list: {
    blacklist: {
      jiang: 'A list of "unreliable entities". Half of my friends in Shanghai work for them.',
      pla: 'Good. They list ours, we list theirs. Ledger balanced.',
    },
    concede: {
      jiang: 'Back to the table. Tariffs are a tax on our own factories.',
      princelings: 'Concessions after they strangle Huawei? Our fathers called this an unequal treaty.',
      pla: 'If we fold over a phone company, what will we do over Taiwan?',
    },
    rare_earths: {
      pla: 'Their missiles need our magnets. Let them think about that over breakfast.',
      aside: { jiang: 'A factory visit. The photographers will love the lighting.' },
    },
  },
  e4_hk_bill: {
    withdraw: {
      tuanpai: 'Withdraw it now, while it costs only a bill and not a city.',
      security: 'Withdraw under pressure from the street, and the street learns that pressure works.',
    },
    hold: {
      security: 'Suspend, do not surrender. The rioters will tire before we do.',
      aside: { jiang: 'Our banks in Central are counting the days. And the flights to Singapore.' },
    },
    pap: {
      tuanpai: 'Armoured trucks in a stadium. Hong Kong has seen pictures like that before, from 1989.',
      security: 'A visible reminder. Sometimes the best force is the force you only show.',
      pla: 'Not the army, at least. The garrison prefers to stay in barracks. With a full magazine.',
    },
  },
  e4_parade_2019: {
    missiles: {
      tuanpai: 'An ICBM on Chang\'an Avenue. Seventy years of peace and development, illustrated.',
      pla: 'The DF-41, on parade. That is a birthday card Washington will read twice.',
    },
    floats: {
      pla: 'Floats. Seventy floats, and the rocket troops watch from the pavement.',
      aside: { tuanpai: 'One float per province. Finally the grassroots get a parade.' },
    },
  },
  e4_phase_one: {
    sign: {
      jiang: 'Two hundred billion of shopping and the tariffs stop growing. Sign it before he changes his mind.',
      pla: 'We pay tribute in soybeans, and they keep Huawei on the list. A strange truce.',
    },
    stall: {
      jiang: 'Wait for their election? Our exporters cannot wait for anybody\'s election.',
      pla: 'Let them sweat. American farmers vote too.',
    },
  },

  // ================================================================== 2020
  e4_wuhan: {
    lockdown: {
      jiang: 'Eleven million people, sealed in, at New Year. The economy will feel this in every province.',
      security: 'A city sealed is a city controlled. We can do this.',
    },
    transparent: {
      tuanpai: 'Tell the truth early. Every hour of silence is paid for in hospital beds.',
      security: 'Tell the WHO everything, and every foreign agency learns how we work.',
    },
    downplay: {
      aside: { security: 'We can hold the story for a while. Viruses do not read our directives.', jiang: 'Please, no panic before the New Year sales.' },
    },
  },
  e4_doctor: {
    martyr: {
      tuanpai: 'He told the truth. The least we can do is say so out loud.',
      security: 'Apologise for the police? Every officer in the country is watching how we treat our own.',
    },
    inquiry: { aside: { tuanpai: 'An inquiry. Slow, but it says the right thing in the end.', security: 'An inquiry. We will cooperate, of course.' } },
    censor: {
      security: 'Delete, contain, move on. This is what the system is built for.',
      aside: { tuanpai: 'You can delete a post. You cannot delete what people saw.' },
    },
  },
  e4_mask_diplomacy: {
    wolf: {
      tuanpai: 'Our diplomats trading insults on Twitter. Is that diplomacy, or a market fight?',
      pla: 'Wolves, not sheep. It is about time the foreign ministry had teeth.',
    },
    masks: { aside: { jiang: 'Masks by the planeload. Our factories are very grateful.', pla: 'Generous. Will they remember? They never remember.' } },
    inquiry: {
      security: 'Foreign investigators in Wuhan, asking where things began. We will be with them every step.',
      pla: 'Let them inspect our laboratories? Next they will want to inspect our bases.',
    },
  },
  e4_nsl: {
    nsl: {
      tuanpai: 'One country, two systems, for twenty-three years. This makes it one and a half.',
      security: 'At last, the law we needed in 2003. Our people will finally have the tools.',
    },
    local: {
      tuanpai: 'Let Hong Kong pass its own law. That is what the Basic Law says.',
      security: 'Ask Hong Kong to do it themselves? They tried in 2003. Half a million people marched.',
    },
  },
  e4_galwan: {
    hold: {
      pla: 'We hold the ridge. Our soldiers did not die for a negotiating position.',
      aside: { jiang: 'And India buys fewer of our phones. Small price, they say.' },
    },
    disengage: {
      pla: 'Pull back? The Indians will call it a victory on every channel.',
      aside: { tuanpai: 'Buffer zones. Boring, and nobody dies. I like boring.' },
    },
    push: {
      tuanpai: 'Push forward and we have a war with a nuclear neighbour over a ridge with no road.',
      pla: 'The heights decide the valley. Give us the order.',
    },
  },
  e4_red_lines: {
    impose: {
      jiang: 'Three red lines. Every developer in Guangzhou is now a red-line case.',
      aside: { tuanpai: 'Overdue. Families paid for flats that exist only on brochures.' },
    },
    soft: {
      jiang: 'Gently does it. A property market is like a soufflé.',
      aside: { tuanpai: 'Gently, they said in 2016 too.' },
    },
  },
  e4_ant: {
    halt: {
      jiang: 'The biggest listing in history, cancelled by phone. Investors will not forget this call.',
      security: 'A man who mocks the regulators in public should not be handed thirty-seven billion dollars.',
    },
    list: {
      jiang: 'Let it list! Shanghai has waited years for a day like this.',
      princelings: 'A private bank bigger than our banks, run by a man who lectures the state. No.',
    },
    list_later: {
      jiang: 'Restructure first. Which means never, in practice.',
      aside: { security: 'Regulated like a bank. We like things regulated like a bank.' },
    },
  },

  // ================================================================== 2021
  e4_plan14: {
    self_reliance: {
      jiang: 'Self-reliance. Our firms will be relying on very large subsidies.',
      pla: 'Engines, chips, materials. Everything a modern army needs. Excellent plan.',
    },
    opening: {
      tuanpai: 'Open up. That is what built the coast, and the coast pays for the interior.',
      jiang: 'Free-trade zones! Shanghai has the paperwork ready.',
      pla: 'Opening up in a trade war? Generous of us.',
    },
    no_number: {
      tuanpai: 'No GDP number. The counties can finally stop building bridges to nowhere for the statistics.',
      aside: { jiang: 'No target? Then how will anyone know they are doing well?' },
    },
  },
  e4_poverty: {
    declare: {
      xi: 'Victory over poverty! The whole world should see what the Party can do.',
      aside: { tuanpai: 'Victory, yes. And the families just above the line? They were not on the list.' },
    },
    keep_paying: {
      tuanpai: 'Keep the transfers going. A family lifted last year falls back next year without them.',
      aside: { jiang: 'Five more years of subsidies. The Finance Ministry sends its regards.' },
    },
  },
  e4_hk_patriots: {
    patriots: {
      security: 'Only patriots. A very reasonable standard. We have a committee to check.',
      aside: { tuanpai: 'An election where the committee picks the candidates. We have those at home.' },
    },
    leave: {
      security: 'The law is enough? The law needs the right people to enforce it.',
      aside: { jiang: 'Hong Kong\'s elections are the least of the bankers\' worries.' },
    },
  },
  e4_three_child: {
    three: { aside: { tuanpai: 'Three children. Most young couples cannot afford one flat.', jiang: 'Three children, three school fees, three tutors. Wonderful for the economy.' } },
    no_limits: {
      security: 'No limits at all? The family planning bureau has half a million staff. What do we do with them?',
      aside: { tuanpai: 'Forty years late. Still, better late.' },
    },
  },
  e4_double_reduction: {
    ban: {
      jiang: 'A hundred-billion-dollar industry, closed on a Friday. Foreign investors noticed.',
      princelings: 'Children should study the Party, not cram for exams in shopping malls. Good.',
    },
    regulate: { aside: { tuanpai: 'Cap the hours. Children should see daylight.', jiang: 'Caps. Everyone will charge the cap.' } },
    leave: {
      jiang: 'Parents want tutoring. The market provides. Why is this a Politburo matter?',
      aside: { tuanpai: 'Because a family spends a third of its income on it, and stops having children.' },
    },
  },
  e4_evergrande: {
    no_bailout: {
      jiang: 'Let it fall? It owes money to every bank, supplier and pensioner in the south.',
      aside: { tuanpai: 'The homebuyers paid in advance. Who protects them?' },
    },
    bailout: {
      jiang: 'A rescue, yes. A confident market is worth more than a lesson.',
      princelings: 'Bail out a private tycoon with state banks? What are the banks for, his yacht?',
    },
    managed: {
      jiang: 'A slow collapse is still a collapse. Bondholders in Hong Kong will be very upset.',
      aside: { tuanpai: 'Finish the flats first. People cannot live in bonds.' },
    },
  },
  e4_resolution: {
    two_establishes: {
      xi: 'Mao, Deng, and now you. The resolution writes itself.',
      tuanpai: 'The last resolution warned against personality cults. This one seems to have skipped that chapter.',
    },
    collective: {
      tuanpai: 'Credit the collective. That is what the Party has said since 1981.',
      aside: { xi: 'Modest. Too modest. Our comrades in the provinces will be confused.' },
    },
  },

  // ================================================================== 2022
  e4_no_limits: {
    no_limits: {
      jiang: '"No limits." Europe is our biggest market. Their limits are quite real.',
      pla: 'A partner with nuclear weapons and a long border, fully on our side. Sign it.',
    },
    partnership: {
      pla: 'The usual wording. Moscow will notice the missing words. So will Washington.',
      aside: { jiang: 'Dull words. Dull words keep shipping lanes open.' },
    },
  },
  e4_ukraine: {
    tilt: {
      pla: 'Neutral, with cheap oil. The Russians bleed, we refuel. A good arrangement.',
      aside: { jiang: 'Europe is watching how neutral we are. Very closely.' },
    },
    condemn: {
      tuanpai: 'Sovereignty and territorial integrity. We say it about Taiwan every day; we should mean it about Ukraine.',
      princelings: 'Condemn Moscow? Our fathers learned their revolution from them.',
      pla: 'Condemn our only serious partner, while the Americans circle Taiwan? No.',
    },
    arm: {
      tuanpai: 'Arm a war of conquest in Europe? We would be sanctioned like Iran.',
      jiang: 'Send shells, lose the European market. A poor trade.',
      pla: 'They will need the ammunition. And we will learn a great deal from how it is used.',
    },
  },
  e4_shanghai: {
    lockdown: {
      jiang: 'Twenty-five million people, two months, no deliveries. Shanghai will not forget this.',
      security: 'Full lockdown. Our grid managers are ready. So are the fences.',
    },
    targeted: {
      jiang: 'Close the worst districts, keep the port running. Shanghai can manage this.',
      aside: { security: 'Targeted. Our targets will be very carefully chosen.' },
    },
    live_with: {
      jiang: 'Vaccinate, reopen, carry on. As the rest of the world did.',
      security: 'Give up zero-COVID in the middle of an outbreak? We would lose control of the story and the hospitals.',
    },
  },
  e4_pelosi: {
    drills: {
      jiang: 'Live fire across the shipping lanes. Insurers in London are already on the phone.',
      pla: 'Missiles over the island. This is how a median line disappears.',
    },
    statement: {
      pla: 'A statement. The Americans fly their Speaker in, and we send a press release.',
      aside: { tuanpai: 'Words are cheaper than missiles. And easier to take back.' },
    },
    sanctions: { aside: { pla: 'Sanctions on pineapples. The Eastern Theatre is trembling.', jiang: 'Our importers will find other pineapples.' } },
  },
  e4_third_term: {
    loyalists: {
      xi: 'Our own people, every seat. Finally, meetings that end on time.',
      tuanpai: 'A Standing Committee with no one to disagree. Who will tell you when you are wrong?',
      jiang: 'Not one seat for Shanghai\'s business people? Investors will read the line-up like a weather forecast.',
    },
    balanced: {
      tuanpai: 'One seat for a different voice. That is what makes a committee a committee.',
      aside: { xi: 'One seat for them. One seat too many.' },
    },
    heir_signal: {
      tuanpai: 'A successor in sight. The Party sleeps better when it knows what comes next.',
      aside: { xi: 'A younger man next to you? He will start getting ideas.' },
    },
  },
  e4_handover: {
    cmc_only: {
      tuanpai: 'A handover, as promised. Twenty years of rules, kept.',
      aside: { pla: 'You keep the army. Then we know whom to salute.' },
    },
    stay: {
      xi: 'The country needs you. Promises made in 2017 were made for a different world.',
      tuanpai: 'And the man who was promised the post? We told the whole Party. We told the world.',
    },
  },
  e4_limits_kept: {
    amend_now: {
      xi: 'Better late than never. Change it, and let us be done with the question.',
      tuanpai: 'We left the limits in 2017 because they mattered. They have not stopped mattering.',
    },
    party_only: {
      tuanpai: 'A new president, a respected tradition. Good.',
      aside: { xi: 'The presidency is ceremonial. Everyone knows where the power is.' },
    },
    cmc_only: {
      tuanpai: 'A handover. Deng did it. It worked, more or less.',
      aside: { pla: 'Whoever holds the commission holds us. We will remember.' },
    },
  },
  e4_a4: {
    reopen: {
      jiang: 'Open up! Three years of this is enough for any city.',
      security: 'Reopen because students hold up blank paper? Every protester in the country learns the lesson.',
    },
    crack_down: {
      tuanpai: 'Arrest students for holding blank paper. Even the paper will be on the front pages abroad.',
      security: 'Check their phones, visit their parents. It will be quiet in a week.',
    },
    phased: { aside: { jiang: 'Step by step. Shanghai has learned to walk slowly.', security: 'Phased. That gives us time to prepare.' } },
  },
  e4_space_station: {
    national: {
      pla: 'Our own astronauts, our own station. A military space program dressed in white.',
      aside: { tuanpai: 'A palace in heaven. The rent is astronomical.' },
    },
    open: { aside: { pla: 'Foreign astronauts on our station. They will want to see the wiring.', jiang: 'Invite Pakistan. Then sell them a satellite.' } },
  },

  // ================================================================== 2023
  e4_party_state: {
    commissions: {
      xi: 'Party commissions over everything. As it should be: the Party leads everything.',
      tuanpai: 'The State Council used to run the government. What is it for now, catering?',
      jiang: 'A Party commission over finance. Bankers will now need to learn ideology. Many already did.',
    },
    light: {
      tuanpai: 'Leave the ministries their work. Experts should still be allowed to be experts.',
      aside: { xi: 'Light reform. It sounds like a light beer.' },
    },
  },
  e4_balloon: {
    airship: {
      pla: 'A weather balloon. Our meteorologists are very ambitious.',
      aside: { tuanpai: 'Nobody believes it, but nobody can prove otherwise. Very diplomatic.' },
    },
    apologize: {
      pla: 'Apologise for a balloon? The Americans fly spy planes along our coast every day.',
      aside: { jiang: 'An apology costs nothing. A cancelled visit costs a lot.' },
    },
  },
  e4_saudi_iran: {
    host: { aside: { pla: 'Peace in the Gulf. Fewer American warships needed there. Fine.', jiang: 'Two oil suppliers who like us. Even better.' } },
    pass: { aside: { tuanpai: 'Stay out of other people\'s quarrels. An old principle, rarely followed.' } },
  },
  e4_rocket_force: {
    sweep: {
      pla: 'Clean out the whole command? You will be leaving the nuclear forces to colonels.',
      aside: { security: 'Our investigators found the procurement files very interesting.' },
    },
    quiet: {
      pla: 'New faces and no explanations. The officers below are asking whose turn is next.',
      aside: { security: 'Quiet replacement. We are good at quiet.' },
    },
    leave: {
      pla: 'Wait for evidence. Good. Generals deserve the presumption of innocence like anyone.',
      aside: { security: 'Like anyone. Yes.' },
    },
  },
  e4_youth_data: {
    suspend: { aside: { security: 'No number, no trend, no hashtag.', tuanpai: 'The graduates know the number. They are the number.' } },
    publish: { aside: { tuanpai: 'Honest statistics. A rare luxury.', jiang: 'Publish it and the markets will price it. They already have.' } },
    jobs: {
      tuanpai: 'Jobs for the young. The Youth League remembers what it is for.',
      aside: { jiang: 'State firms hiring graduates they do not need. Good for the numbers, bad for the firms.' },
    },
  },
  e4_country_garden: {
    whitelist: {
      jiang: 'A whitelist. Banks can lend without being blamed. Clever.',
      aside: { tuanpai: 'Finish the homes. That is all the families ask.' },
    },
    buy_homes: {
      jiang: 'The state buys the empty flats. Developers sleep. Prices hold. Bravo.',
      aside: { tuanpai: 'Social housing from unsold luxury flats. The tenants will enjoy the marble.' },
    },
    let_fail: {
      jiang: 'Let Country Garden fail? They were the safe one. Who is safe now?',
      aside: { security: 'Defaults bring protests. We will need to know where the homebuyers gather.' },
    },
  },
  e4_li_keqiang: {
    honours: {
      tuanpai: 'He served the country for decades. Let the country mourn him.',
      aside: { security: 'Crowds and flowers. We will watch what the flowers say.' },
    },
    restrict: {
      tuanpai: 'Limit mourning for a former premier? People will notice what we are afraid of.',
      security: 'Large gatherings around a symbol become something else. History is clear on this.',
    },
  },
  e4_woodside: {
    channels: {
      pla: 'Hotlines with the Pentagon. So they can call before they sail through the strait.',
      aside: { jiang: 'Better relations. Our exporters would like that very much.' },
    },
    cold: {
      pla: 'A walk in the garden and nothing more. They came to us; let them wait.',
      aside: { tuanpai: 'Nothing gained. Nothing lost. A very expensive walk.' },
    },
  },

  // ================================================================== 2024
  e4_joint_sword: {
    drills: {
      pla: 'Two days around the island, coast guard and navy together. A rehearsal they will study.',
      aside: { jiang: 'TSMC shares dip. Ours too.' },
    },
    coast_guard: {
      pla: 'The coast guard boards boats while the navy waits behind the horizon. Elegant.',
      aside: { tuanpai: 'Law enforcement. In waters they say are theirs.' },
    },
    restraint: {
      pla: 'Silence for a new "separatist"? The Eastern Theatre will think we forgot their phone number.',
      aside: { tuanpai: 'Silence confuses them. Good.' },
    },
  },
  e4_shoal: {
    cannon: {
      pla: 'A rusting ship on our reef. Water cannon is the polite option.',
      aside: { tuanpai: 'Every video of a water cannon is a recruiting poster for the Americans in Manila.' },
    },
    arrangement: {
      pla: 'A provisional arrangement. Every provisional arrangement in the South China Sea becomes permanent, for them.',
      aside: { jiang: 'Calm seas. Shipping insurance thanks you.' },
    },
  },
  e4_third_plenum: {
    retirement: {
      tuanpai: 'Three more years of work for men already worn out by forty years of reform. The grassroots will be furious.',
      jiang: 'Pensions are a demographic problem. You cannot negotiate with arithmetic.',
    },
    market: {
      tuanpai: 'Market reforms, at last again. The 2013 plenum promised this.',
      jiang: 'The word "market" fifty times. Investors will count them.',
      security: 'Fifty mentions of the market. How many of security?',
    },
    security: {
      jiang: 'Security in a reform plenum. Investors will be looking for the reform.',
      security: 'Development and security. In that order, but only just.',
    },
  },
  e4_bazooka: {
    bazooka: {
      jiang: 'Rate cuts and money for stocks. Shanghai\'s traders will have a very good week.',
      aside: { tuanpai: 'A good week for people who own shares. Most people own a flat that is worth less.' },
    },
    households: {
      tuanpai: 'Give money to families. They know better than any ministry what they need.',
      princelings: 'Cash handouts? We are not a European welfare state. Build something.',
    },
    hold: {
      jiang: 'Hold steady while prices fall? Steady is how Japan lost a decade.',
      aside: { security: 'Steady is underrated.' },
    },
  },
  e4_trump_back: {
    toolkit: {
      pla: 'Gallium, germanium, antimony. Their weapons need what we dig up. Let them ask nicely.',
      aside: { jiang: 'A toolkit. I hope we never need to open it.' },
    },
    charm: {
      jiang: 'Charm. He likes flattery and golf. We can do both.',
      pla: 'Charm offensives with a man who promised 60 per cent tariffs. The Americans will laugh.',
    },
  },

  // ================================================================== 2025
  e4_deepseek: {
    symposium: {
      jiang: 'You shook hands with Jack Ma. Every private entrepreneur in China just exhaled.',
      security: 'Last year we were investigating some of these men. This year we are photographing them with you.',
    },
    state_ai: {
      jiang: 'A state program for AI. The best engineers will apply for visas.',
      pla: 'Bring it under the state. A clever model is a weapon, whether its founder knows it or not.',
    },
    open_source: {
      security: 'Give the code away? Foreign agencies will read every line, and learn how we think.',
      aside: { jiang: 'Free software. The best advertising money cannot buy.' },
    },
  },
  e4_liberation_day: {
    match: {
      jiang: 'One hundred and twenty-five per cent. Trade with America effectively stops. Who blinks first?',
      pla: 'Match them. We have been preparing for this since 2018.',
    },
    rare_earths: {
      pla: 'Licences, slowly. Detroit runs out of magnets in six weeks. We counted.',
      aside: { jiang: 'Our exporters of magnets will be very bored.' },
    },
    talks: {
      jiang: 'Talk. The quickest way down from 145 per cent is a meeting room in Geneva.',
      pla: 'Rush to the table after they slapped us? They will think we are desperate.',
    },
  },
  e4_parade_2025: {
    rostrum: {
      tuanpai: 'One photo with Moscow and Pyongyang, and every European ministry files it under "axis".',
      pla: 'Our friends beside us, our weapons below. A good day.',
    },
    global_south: { aside: { pla: 'Twenty-six leaders. Not one of them has a carrier.', jiang: 'Twenty-six markets. Excellent.' } },
  },
  e4_overcapacity: {
    involution: {
      jiang: 'Price floors? The whole point of an electric car price war is that somebody wins it.',
      aside: { tuanpai: 'Factories losing money on every car. Not even the provinces can call that growth.' },
    },
    export: {
      jiang: 'Export the surplus. The world needs cheap cars. It just does not know it yet.',
      aside: { pla: 'Every Brazilian tariff is a reminder that markets are also a battlefield.' },
    },
  },
  e4_generals_expelled: {
    announce: {
      pla: 'Nine generals in public. The army will read it as a warning to all of us.',
      aside: { security: 'Thorough work. Everyone in uniform is now very punctual.' },
    },
    quiet: {
      pla: 'Quietly, at least. The army has dignity even in disgrace.',
      aside: { security: 'Quiet. People talk anyway.' },
    },
  },
  e4_busan: {
    truce: {
      jiang: 'A year of peace in trade. Our exporters will take it.',
      pla: 'We pause our controls, they lower a tariff they invented. Who won this one?',
    },
    hold_out: {
      pla: 'Hold out. They need our magnets more than we need their soybeans.',
      aside: { jiang: 'We need their customers more than either.' },
    },
  },
  e4_takaichi: {
    pressure: {
      pla: 'Tokyo talks about Taiwan, Tokyo loses its tourists. A lesson in cause and effect.',
      aside: { jiang: 'No more Japanese seafood. The sushi bars on the Bund will suffer.' },
    },
    protest: {
      pla: 'A note? Japan threatens to intervene in our civil war and we send a note?',
      aside: { tuanpai: 'A note can be followed by something else. The reverse is harder.' },
    },
  },

  // ================================================================== 2026
  e4_vice_chairman: {
    rebuild: {
      pla: 'New men with new stars, all very grateful. Gratitude is not the same as experience.',
      aside: { security: 'A clean commission. Very clean.' },
    },
    steady: {
      pla: 'Half the chairs empty. Who signs the orders if the island needs answering tonight?',
      aside: { tuanpai: 'Empty chairs are at least not disloyal.' },
    },
  },
  e4_plan15: {
    tech: {
      tuanpai: 'Another plan for chips and robots. When is the plan for the people who buy things?',
      pla: 'High technology first. Wars are won in the laboratory now.',
    },
    people: {
      tuanpai: 'Pensions, childcare, hospitals. Finally a plan for families instead of factories.',
      jiang: 'Consumers! The most underused resource in China.',
    },
    security: {
      jiang: 'Everything a security question. Including, I fear, my lunch.',
      security: 'Food, energy, chips, data. Security is not a chapter. It is the book.',
    },
  },
  e4_trump_beijing: {
    business: {
      jiang: 'Orders, purchases, handshakes. This is how relations should look.',
      pla: 'He comes, he buys nothing on Taiwan, and leaves with our money. A business visit, indeed.',
    },
    taiwan_words: {
      pla: 'Ask him for the words. He likes deals. Give him one.',
      aside: { tuanpai: 'And his own officials will spend a week un-saying them.' },
    },
    cool: { aside: { jiang: 'Cool. Like the soup at the banquet.' } },
  },
  e4_apec: {
    showcase: { aside: { jiang: 'Shenzhen at night. Even the Americans will film it.', pla: 'Drone shows. We have bigger drones.' } },
    trade_club: {
      jiang: 'A free-trade area for the Pacific, with us at the centre. Now that is a plan.',
      aside: { pla: 'Trade first, then everything else. As usual.' },
    },
  },

  // ================================================================== 2027–2035
  e4_deflation: {
    cash: {
      tuanpai: 'Money in people\'s pockets. They will spend it on things people actually need.',
      princelings: 'Vouchers. Mao gave people land; we give them coupons.',
    },
    build: {
      jiang: 'Infrastructure. The concrete industry thanks you, and so do our steelworks.',
      aside: { tuanpai: 'Another railway to a town that already has two.' },
    },
    endure: {
      jiang: 'Ride it out? Falling prices are a trap you do not ride out. You sink in it.',
      aside: { security: 'Endurance is a revolutionary virtue.' },
    },
  },
  e4_ready_2027: {
    declare: {
      pla: 'Ready. The centenary deserves it, and so do the men.',
      aside: { tuanpai: 'Declare readiness and somebody may ask us to prove it.' },
    },
    honest: {
      tuanpai: 'Admit the gaps. Better a hard report now than a hard lesson later.',
      pla: 'Admit weakness in the army\'s centenary year? The Americans will read it before you do.',
    },
    exercise: {
      pla: 'Show them. A landing exercise says more than a report.',
      aside: { jiang: 'The insurers will want advance notice.' },
    },
  },
  e4_hukou: {
    abolish: {
      tuanpai: 'Three hundred million people finally counted where they live. The grassroots have waited forty years.',
      security: 'The hukou tells us who is where. Without it, a city of twenty million becomes a crowd.',
    },
    gradual: {
      tuanpai: 'A start. The small cities first; the big cities will follow, eventually.',
      aside: { jiang: 'Shanghai stays closed? Good. Our schools are full.' },
    },
    keep: {
      security: 'The system works. It is not fair, but it works.',
      aside: { tuanpai: 'It works for the cities. Ask the migrants.' },
    },
  },
  e4_bri_debts: {
    forgive: {
      pla: 'Forgive the loans and keep nothing? A port would have been useful.',
      aside: { jiang: 'Our policy banks are very unhappy. They forgive nobody.' },
    },
    seize: {
      pla: 'A port that pays back in access. That is what a loan is for.',
      aside: { tuanpai: '"Debt trap", they will say. We will have given them the headline.' },
    },
    restructure: { aside: { jiang: 'Twenty more years. Bankers love a long horizon.', pla: 'Restructure. Like a ship with a slow leak.' } },
  },
  e4_birth_rate: {
    childcare: {
      tuanpai: 'Free childcare. The single best family policy, and we waited until there were no families.',
      aside: { jiang: 'Expensive. Babies are expensive. That is the whole problem.' },
    },
    campaign: { aside: { tuanpai: 'A slogan for babies. Young women are delighted. Not really.', security: 'Patriotic births. We will put up posters.' } },
    robots: {
      jiang: 'Robots do not need maternity leave. Plan for what is coming.',
      aside: { pla: 'Robots also do not enlist.' },
    },
  },
  e4_fourth_term: {
    fourth: {
      tuanpai: 'A fourth term. Then a fifth. At some point the question of "after" will answer itself.',
      aside: { xi: 'Five more years. Excellent. Nobody else is ready.' },
    },
    chairman: {
      xi: 'Chairman. The title fits.',
      tuanpai: 'The title was abolished in 1982 for a reason. Several million reasons.',
    },
    heir: {
      tuanpai: 'A successor named at a congress. That is how a Party survives its leaders.',
      aside: { xi: 'A successor. Who will he keep on, I wonder.' },
    },
  },
  e4_slate_21: {
    loyalists: {
      xi: 'Fujian, Zhejiang, Shanghai. Old friends. Excellent choices.',
      tuanpai: 'A Politburo of people who served with you. And none who served with the country.',
      jiang: 'Not one person from finance. Markets will notice.',
    },
    technocrats: {
      tuanpai: 'Engineers and economists. People who can read a budget.',
      jiang: 'Doctorates! Finally people who understand interest rates.',
    },
    generals: {
      tuanpai: 'Generals in the Politburo. The Party commands the gun, they used to say.',
      pla: 'Two uniforms at the table. It is only right; the army is a third of the problem and half of the answer.',
    },
  },
  e4_cmc_regency: {
    stay_back: {
      tuanpai: 'Stay back. Let the successor govern. That is how a system becomes a system.',
      aside: { pla: 'You keep the commission. We keep saluting you.' },
    },
    return: {
      xi: 'The country needs you at the front again. Everyone in our network agrees.',
      tuanpai: '"Health reasons." He was healthy at breakfast.',
    },
  },
  e4_taiwan_2028: {
    carrots: {
      tuanpai: 'Trade and tourism. The way to win hearts is through wallets.',
      pla: 'Tour groups for a government that will not say "one China"? We are paying for their election.',
    },
    pressure: {
      pla: 'A quarantine plan. Lawyers call it customs; sailors call it a blockade.',
      aside: { jiang: 'Our insurers will need a full briefing. Our exporters, a sedative.' },
    },
    wait: { aside: { tuanpai: 'Patience. Our oldest strategy.', pla: 'Patience. Our most expensive strategy.' } },
  },
  e4_property_tax: {
    levy: {
      tuanpai: 'A tax on second homes. The provinces need the money, and the speculators deserve it.',
      jiang: 'Half the officials in Shanghai own five flats. They will vote with their feet.',
      princelings: 'Tax family homes? Some of those flats are our parents\' only legacy.',
    },
    pilot: {
      jiang: 'Another pilot. Shanghai has been a pilot so long it has a licence.',
      aside: { tuanpai: 'A pilot is how we bury things politely.' },
    },
    shelve: {
      jiang: 'Shelved again. The drawer is very comfortable for it.',
      princelings: 'Good. Leave family property alone.',
    },
  },
  e4_debt_swap: {
    central: {
      tuanpai: 'Beijing takes the debt; the counties can finally pay their teachers.',
      jiang: 'Bailing out provinces rewards the ones that borrowed most. Guess where they are not.',
    },
    defaults: {
      jiang: 'Defaults in the provinces. Every bank in the country holds that paper.',
      aside: { tuanpai: 'And the teachers? The nurses?' },
    },
    extend: {
      jiang: 'Extend. Bond markets have short memories and long maturities.',
      aside: { security: 'Postponed problems are our favourite kind.' },
    },
  },
  e4_chips: {
    moonshot: {
      jiang: 'A moonshot. Somewhere a well-connected executive is buying a second yacht already.',
      pla: 'Fund it. Our missiles have waited for our own chips long enough.',
    },
    license: {
      jiang: 'License what works. Good enough is good business.',
      pla: 'Licensed designs. Every licence comes with a switch someone else controls.',
    },
    steady: { aside: { pla: 'Steady. Always a generation behind, steadily.', jiang: 'Steady. Investors like steady.' } },
  },
  e4_quarantine: {
    launch: {
      jiang: 'Stop ships bound for Taiwan? The ships are carrying our own exports half the time.',
      pla: 'Launch it. The coast guard is ready, and the navy is just beyond the horizon.',
    },
    stand_down: {
      pla: 'Back into the safe. The admirals were ready. The admirals are always ready.',
      aside: { tuanpai: 'Some plans are best kept in the safe.' },
    },
  },
  e4_strait_talks: {
    framework: {
      tuanpai: 'A framework for peace. Our grandchildren will thank us.',
      pla: 'A framework that says nothing about unification. What is it framing?',
    },
    trade_first: {
      jiang: 'Trade first. Interdependence is the best kind of unification.',
      pla: 'More trade with a government that will not recognise us. Generous, again.',
    },
    pause: {
      pla: 'Not yet. Wise. Talks are a door; you should know what is behind it.',
      aside: { tuanpai: 'Not yet, we said in 1992 too.' },
    },
  },
  e4_us_president: {
    bargain: {
      jiang: 'A grand bargain. Trade, Taiwan, technology. Everybody signs and everybody gets rich.',
      pla: 'Grand bargains with Americans last exactly one election.',
    },
    test: {
      pla: 'Test the new president early. They are always weakest in their first spring.',
      aside: { tuanpai: 'And if he passes the test?' },
    },
    wait: { aside: { jiang: 'Waiting is cheap. Until it is not.', pla: 'Waiting. They will test us instead.' } },
  },
  e4_scarborough: {
    build: {
      tuanpai: 'Another island, another round of American bombers in Manila. We are building their bases for them.',
      pla: 'Close the last gap in the line. Sand is cheap; position is priceless.',
    },
    code: {
      pla: 'A code of conduct. Thirty years of patrols, now bound by a document.',
      aside: { jiang: 'Calm seas. Good for shipping, good for business.' },
    },
  },
  e4_health_rumour: {
    appear: { aside: { jiang: 'A battery plant. Very healthy-looking.', tuanpai: 'An hour on camera. The best medicine.' } },
    arrest: {
      security: 'Thirty rumour-mongers. Their friends will think twice.',
      aside: { tuanpai: 'Abroad, arrests read as confirmation.' },
    },
    ignore: { aside: { security: 'Ignore it, and we will watch who repeats it.', xi: 'Ignore it? People are asking about you!' } },
  },
  e4_elders_letter: {
    tea: {
      tuanpai: 'Tea with the old comrades. That is how the Party used to resolve these things.',
      aside: { xi: 'Tea with people who signed a letter against you. Very generous.' },
    },
    investigate: {
      tuanpai: 'Investigate retired leaders for writing a letter? Who is next, the people who read it?',
      aside: { security: 'The signatories will be very well looked after.' },
    },
    ignore: { aside: { security: 'We have copies. Many copies.', tuanpai: 'Ignored letters tend to become open letters.' } },
  },
  e4_pension: {
    pool: {
      tuanpai: 'Pool the pensions. Retirees in the northeast built the country; they should not starve because they live in the northeast.',
      jiang: 'Guangdong pays for Heilongjiang. Guangdong will want something back.',
    },
    cut: {
      tuanpai: 'Cut pensions? Old people with time on their hands are very good at protesting.',
      aside: { security: 'We will be at the government offices before they are.' },
    },
    soe_shares: {
      jiang: 'Give state shares to the pension fund. A real market reform, by accident.',
      princelings: 'Our families built those companies. Now they belong to pensioners?',
    },
  },
  e4_moon: {
    flag: {
      pla: 'One flag. Ours. The Americans did the same.',
      aside: { tuanpai: 'The Moon is very large. It has room for other flags.' },
    },
    partners: { aside: { pla: 'Thirteen flags. Twelve of them came on our rocket.', jiang: 'Partners pay for their seats. Do they?' } },
  },
  e4_carbon_peak: {
    declare: {
      jiang: 'Declare the peak and the coal provinces lose their last argument. And their revenue.',
      aside: { tuanpai: 'A promise kept, a decade later. Climate summits will clap.' },
    },
    coal: {
      jiang: 'More coal plants. Keep the lights on. The promise can wait a year.',
      aside: { tuanpai: 'One plant each. Every province will ask for two.' },
    },
  },
  e4_robots: {
    basic_income: {
      tuanpai: 'A basic income where the robots took the jobs. Someone has to buy what they make.',
      jiang: 'Money for nothing? The factory owners will have opinions about who pays.',
    },
    retrain: { aside: { tuanpai: 'Retrain for care work. There will be plenty of old people.', jiang: 'Retraining. The word that means nothing in every language.' } },
    slow: {
      pla: 'Slow automation? The Americans will not slow theirs.',
      aside: { tuanpai: 'Slower. The workers will thank you.' },
    },
  },
  e4_ai_race: {
    governance: {
      pla: 'A UN body to govern AI. The Americans will not join; we will have tied our own hands.',
      aside: { jiang: 'Headquartered in Shanghai. Very good for property prices.' },
    },
    race: {
      pla: 'Race. Whoever leads in this leads in everything.',
      aside: { tuanpai: 'And whoever loses control of it loses everything.' },
    },
    licence: {
      security: 'Every model with core socialist values. Our filters have never been smarter.',
      aside: { jiang: 'Our engineers will train their models in Singapore.' },
    },
  },
  e4_plan16: {
    sprint: {
      jiang: 'A sprint funded by cheap credit. We have run this race before. The debt always finishes first.',
      pla: 'A sprint to 2035. The army can use every yuan.',
    },
    quality: {
      tuanpai: 'Clean air and short commutes. People will believe in a plan they can breathe.',
      aside: { pla: 'A brochure. Brochures do not deter anyone.' },
    },
    security: {
      jiang: 'Stockpiles and self-sufficiency. A wartime economy, in peace.',
      security: 'Security above all. Finally someone has read the whole book.',
    },
  },
  e4_strongman: {
    transfer: {
      princelings: 'Moving a popular secretary to a ministry desk. The provinces will see it as a demotion. It is.',
      aside: { security: 'His portraits will come down quietly. We have done it before.' },
    },
    praise: { aside: { security: 'Praise him. Then watch him.', tuanpai: 'Praise breeds songs. Songs breed followings.' } },
  },
  e4_moscow: {
    incumbents: {
      pla: 'Back the men in power. They are the ones with the missiles.',
      aside: { jiang: 'Whoever wins will still need to sell us gas.' },
    },
    hedge: { aside: { pla: 'Talk to every faction. And sell to all of them.', tuanpai: 'Prudent. Russian politics is not a place to bet the house.' } },
    pipeline: {
      jiang: 'A better gas price before friendship. Finally, a foreign policy with a spreadsheet.',
      aside: { pla: 'Friends do not haggle. Unless the friend is in trouble.' },
    },
  },
  e4_korea: {
    border: {
      pla: 'Seal the Yalu. Order on our side, whatever happens on theirs.',
      aside: { tuanpai: 'Refugees sent back to chaos. The world will see.' },
    },
    aid: {
      pla: 'Grain to keep them standing. We did this in 1997 too. They never say thank you.',
      aside: { jiang: 'Dandong\'s traders will do very well.' },
    },
    cross: {
      tuanpai: 'Troops across the Yalu. Last time, we lost a hundred and eighty thousand men.',
      pla: 'A buffer, again. If we do not hold the north, someone else will.',
    },
  },
  e4_hong_kong_2030s: {
    open: {
      jiang: 'Let Hong Kong be different. It was useful because it was different.',
      security: 'Looser rules for the press in Hong Kong? We spent ten years tightening them.',
    },
    merge: {
      security: 'One bay, one system. Much simpler to administer.',
      aside: { jiang: 'And where will the money go, then? Singapore.' },
    },
  },
  e4_fifth_term: {
    fifth: {
      tuanpai: 'A fifth term. The Party will have no one left who remembers how a handover works.',
      aside: { xi: 'Of course. Who else could?' },
    },
    emeritus: {
      tuanpai: 'A step back. A good one. The young ones are ready, more or less.',
      aside: { pla: 'You keep the commission. We approve.' },
    },
    age_norms: {
      tuanpai: '"Seven up, eight down" returns. For everyone else. It is a start.',
      aside: { xi: 'Rules for them, not for you. As it should be.' },
    },
  },
  e4_slate_22: {
    young: {
      tuanpai: 'The 1970s generation. They studied abroad, they speak English, they have read the numbers.',
      aside: { xi: 'Young. Very young. Do they know whom they owe?' },
    },
    loyalists: {
      xi: 'People you trust. In a time like this, trust is everything.',
      tuanpai: 'Older every year. The Standing Committee is starting to look like the Brezhnev Politburo.',
      jiang: 'No one from business again. Our investors stopped expecting it.',
    },
  },
  e4_review_2035: {
    declare: { aside: { jiang: 'Achieved. The figures are being revised accordingly.', tuanpai: 'Achieved. By the definition we wrote last year.' } },
    honest: {
      tuanpai: 'An honest account. The Party is strong enough to hear it.',
      aside: { xi: 'Admit failures, now? At the finish line?' },
    },
    next_goal: {
      pla: '2049. A world-class military by the republic\'s centenary. We will be ready.',
      aside: { tuanpai: 'A new goal, so no one checks the old one.' },
    },
  },

  // ================================================================== yearly meetings, 2023–2035
  e4_two_sessions_late: {
    ambitious: {
      tuanpai: 'Around five per cent. In an economy of old people and empty flats. Ambitious indeed.',
      jiang: 'A big number gives the markets something to believe in.',
    },
    realistic: {
      tuanpai: 'A real number. Provinces can stop pretending.',
      aside: { jiang: 'Realistic. The word sounds like a downgrade.' },
    },
  },
  e4_cewc_late: {
    stability: { aside: { tuanpai: 'Stability, again. The word is very stable.', jiang: 'Progress while maintaining stability. Mostly stability.' } },
    market: {
      tuanpai: 'Market reform. We have promised it at every conference since 2013.',
      jiang: 'Market reform, they say. Then the regulators arrive.',
    },
    stimulus: {
      jiang: 'Stimulus! Shanghai is ready to spend it wisely. Or quickly.',
      aside: { tuanpai: 'More debt, in provinces that cannot pay the last debt.' },
    },
  },
  // ================================================================== speech cards that were on the Five-Year Plan screens
  speech_plan13: {
    struggle: {
      tuanpai: 'Struggle, struggle, struggle. The anniversary of reform, and the word "reform" appears twice.',
      pla: 'Dare to struggle, dare to win. My officers will have it painted on the barracks by Monday.',
    },
    reform_ongoing: {
      tuanpai: 'Reform is never finished. Exactly. Now please tell the provinces it has started again.',
      aside: { jiang: 'Forty years of reform. Shanghai remembers who did most of it.' },
    },
    green_plan: { aside: { jiang: 'Mountains are assets. So are flats with mountain views.', pla: 'Lush mountains. Good cover for missile sites.' } },
  },
  speech_plan14: {
    common_prosperity: {
      jiang: 'Common prosperity. Every billionaire in Hangzhou is drafting a donation as we speak.',
      princelings: 'Common prosperity, from a man in a Mao suit. The hall understood the costume.',
    },
    dual_circulation: { aside: { jiang: 'Dual circulation. I have asked three economists what it means. Four answers.', tuanpai: 'Two circulations, one economy. We will issue guidance.' } },
    time_on_side: {
      pla: 'Time is on our side. Then let us use it to build ships.',
      aside: { tuanpai: 'Time is on our side. So is the age pyramid, unfortunately, on the other.' },
    },
  },
  speech_plan15: {
    new_productive: {
      pla: 'New quality productive forces. Drones count, I assume.',
      aside: { jiang: 'Every industrial park will have a new sign by Friday.' },
    },
    chinese_modernization: { aside: { tuanpai: 'Modernisation without Westernisation. The provinces will need examples.', jiang: 'Chinese-style. With Western-style stock markets, I hope.' } },
    global_security: { aside: { pla: 'A global security initiative. Do we provide the security?', tuanpai: 'An initiative with an acronym. Diplomats love those.' } },
  },
  speech_plan16: {
    self_revolution: {
      tuanpai: 'Self-revolution. In practice, more inspectors.',
      jiang: 'The Party revolutionising itself. Shanghai\'s cadres are revising their asset declarations.',
      princelings: 'Self-revolution. Our families made the first revolution; we are tired of being the targets of the second.',
      security: 'A revolution against ourselves. Our files are ready, as always.',
      pla: 'The army has had its self-revolution. Nine generals\' worth. Is there more?',
    },
    original_aspiration: { aside: { tuanpai: 'The original aspiration. Everyone nods; it costs nothing.', jiang: 'Original aspirations. Mine was a flat in Pudong.' } },
    irreversible: {
      pla: 'Irreversible. Across the strait, they understood the word.',
      aside: { jiang: 'Irreversible. The market prefers "reversible if necessary".' },
    },
  },
  // ---------------------------------------------------------------- more real events, 2018–2026
  e4_swine_fever: {
    cull: { tuanpai: 'Cull, compensate, and publish the rules. The farmers will accept it if it is fair.', aside: { jiang: 'Pork at double the price. My restaurants will have to discover the chicken.' } },
    reserves: { aside: { pla: 'The pork reserve. One of the few reserves nobody asks us to defend.' } },
    hide: { security: 'No outbreak, no panic. And any farmer with a phone camera will be visited.', aside: { tuanpai: 'A virus does not read our statistics.' } },
  },
  e4_brf_2019: {
    green: { aside: { jiang: 'Clean and green. The contractors will paint the bulldozers.' } },
    grand: { pla: 'Ports in the Indian Ocean. Commercial ports, of course. With deep berths.', aside: { tuanpai: 'And when the borrowers cannot pay, who owns the port?' } },
  },
  e4_hk_district: {
    accept: {
      security: 'Accept it? The streets will hear that violence pays.',
      tuanpai: 'Votes are information. We should listen to what they say.',
    },
    blame: { security: 'Foreign money, foreign flags. We have the files.', aside: { jiang: 'Hong Kong banks would like the weather to improve.' } },
  },
  e4_clean_plate: {
    campaign: { jiang: 'One dish fewer than the guests? That is not a banquet, that is a hunger strike.', aside: { tuanpai: 'The canteens will report savings by the end of the week.' } },
    quiet: { aside: { princelings: 'My father finished every grain of rice. He did not need a campaign.' } },
  },
  e4_yangtze: {
    ban: { aside: { tuanpai: 'Two hundred thousand fishermen to retrain. We will need a programme.' } },
    partial: { aside: { jiang: 'A compromise. The restaurants on the river thank you.' } },
  },
  e4_vaccines: {
    donate: { aside: { jiang: 'Donated, with our flag on every box. Good brand placement.' } },
    sell: { aside: { tuanpai: 'Fair price, and we keep supply for the provinces.' } },
    mrna: {
      pla: 'A German vaccine for the Chinese people? Our own institutes will take it personally.',
      security: 'Foreign technology in a billion arms. Our scientists will ask why theirs was not good enough.',
      aside: { tuanpai: 'The old people in the countryside need the strongest protection. That is all.' },
    },
  },
  e4_didi: {
    probe: {
      jiang: 'They listed in New York, which everyone does. Now we punish success?',
      security: 'The map of every ride in every city, filed with American regulators. We must look.',
    },
    allow: {
      jiang: 'Let them trade. Capital remembers who welcomed it.',
      security: 'Our data, in their filings. History will ask who signed off.',
    },
  },
  e4_gaming: {
    limit: {
      jiang: 'Tencent is a Shenzhen company, but its shareholders are everywhere. They will notice.',
      princelings: 'Children should read and run, not shoot cartoons. We did.',
    },
    leave: { jiang: 'Parents can manage their children. Regulators should manage the economy.' },
  },
  e4_power_cuts: {
    coal: { jiang: 'Coal, of course. The factories have orders for Christmas.', aside: { tuanpai: 'The climate targets were also orders.' } },
    ration: { aside: { jiang: 'Rationing power during the Christmas rush. The buyers in Ohio are taking notes.' } },
  },
  e4_lithuania: {
    punish: { pla: 'A small country, a big lesson. Others will read it.', aside: { jiang: 'Their cheese was never the point.' } },
    ignore: { aside: { security: 'Ignore it, and next year there will be three such offices.' } },
  },
  e4_solomons: {
    sign: { pla: 'A friendly harbour two thousand kilometres from Darwin. Strategy is geography.', aside: { tuanpai: 'Canberra will spend more on the islands now. Good for the islanders, at least.' } },
    quiet: { aside: { security: 'Police training is useful. Our police know many things.' } },
  },
  e4_chip_controls: {
    big_fund: { pla: 'Chips are the new steel. Fund them like it.', aside: { jiang: 'The last fund had some... personnel problems. Choose the managers carefully.' } },
    smuggle: { security: 'There are many routes through Singapore. We know most of them.', aside: { tuanpai: 'And when it is found out, the rules get tighter.' } },
    accept: { pla: 'Make do? Our missiles do not make do.', aside: { jiang: 'Old chips are still good business.' } },
  },
  e4_population_peak: {
    publish: { aside: { tuanpai: 'Honest numbers make better policy.' } },
    reframe: { aside: { jiang: 'Population quality. The property developers prefer quantity.' } },
  },
  e4_spy_law: {
    enforce: {
      jiang: 'Due diligence is not espionage. If it is, every bank in Shanghai is a spy ring.',
      security: 'Consultants ask questions. Questions are how espionage begins.',
    },
    reassure: {
      jiang: 'A visit, a lunch, a few kind words. Investors need very little.',
      security: 'Reassurance is free for them. It is expensive for us.',
    },
  },
  e4_fukushima: {
    ban: { aside: { jiang: 'Sushi restaurants will discover Norwegian salmon. Again.', tuanpai: 'Our own plants release water too. Let us not say that aloud.' } },
    monitor: { aside: { security: 'Monitoring is fine. Make sure the results are... monitored.' } },
  },
  e4_brics: {
    expand: { aside: { pla: 'A bigger club. With more oil.', tuanpai: 'A club of eleven agrees on less than a club of five.' } },
    slow: { aside: { jiang: 'Slow growth. Unusual advice in this building.' } },
  },
  e4_bri_10: {
    small: { aside: { jiang: 'Small and beautiful. The steel mills prefer big and ugly.' } },
    grand: { aside: { tuanpai: 'The last wave has not been repaid yet.' } },
  },
  e4_myanmar_scams: {
    crackdown: { security: 'Thirty thousand suspects, one border crossing. We have the buses ready.', aside: { pla: 'The militias will need a word from people with tanks.' } },
    tolerate: { aside: { tuanpai: 'Every family in Fujian knows someone who was cheated.' } },
  },
  e4_ev_tariffs: {
    brandy: { aside: { jiang: 'Cognac. The banquet will miss it, and so will I.' } },
    factories: { jiang: 'Build in Hungary, sell in Germany. Business always finds the door.', aside: { pla: 'Our technology, in their factories. Make sure the important parts stay home.' } },
    price_floor: { aside: { tuanpai: 'A negotiated price. Bureaucratic, but it works.' } },
  },
  e4_tiktok: {
    refuse: { security: 'The algorithm is national property. One does not sell the family silver.', aside: { jiang: 'There will be other apps.' } },
    sell: {
      jiang: 'Sell at a good price. Tomorrow\'s app is worth more than yesterday\'s.',
      security: 'We would be handing them the recipe for the minds of a billion users.',
    },
  },
  e4_gaza: {
    host: { aside: { security: 'Hamas and Fatah in one room. Hide the cutlery.' } },
    stay_out: { aside: { pla: 'Wise. That desert has swallowed bigger powers.' } },
  },
  e4_low_altitude: {
    boost: { jiang: 'Flying taxis over the Huangpu! The investors are already queuing.' },
    regulate: { security: 'A thousand drones over every city. Each one a camera, each one a risk.', aside: { pla: 'The air force owns the sky. It has always owned the sky.' } },
  },
  e4_kashmir: {
    showcase: { pla: 'Our jets, proven in battle without our pilots. Even better.', aside: { jiang: 'The defence stocks are up eighty percent. Someone must have known.' } },
    mediate: { pla: 'Modesty is fine for diplomats. Our sales team prefers results.' },
  },
  e4_sco_tianjin: {
    india: { pla: 'Smile at Modi. The Indian army is still on our border.', aside: { tuanpai: 'Direct flights again. A small thing that matters.' } },
    bloc: { pla: 'Moscow, Pyongyang and us on one stand. A photograph they will not forget.', aside: { jiang: 'The markets prefer handshakes with customers, not with Kim.' } },
  },
  e4_childcare_subsidy: {
    subsidy: { tuanpai: 'A national payment, the same for every province. At last some social policy.', aside: { jiang: 'Three thousand six hundred yuan. Less than a month of kindergarten in Shanghai.' } },
    skip: { aside: { tuanpai: 'The provinces are broke. Leaving it to them means nothing.' } },
  },
  e4_nexperia: {
    block: { pla: 'They took a Chinese factory. We take their car lines. Proportionate.', aside: { jiang: 'German car makers are our best friends in Europe. Do not choke them for long.' } },
    negotiate: { aside: { security: 'Quiet talks. The Dutch talk a great deal, it is useful.' } },
  },

  // ---------------------------------------------------------------- repeatable cards, 2018–2035
  e4_rpt_viral_official: {
    sack: { tuanpai: 'Sacked for one video, with no process? Every county chief will be afraid to decide anything.', aside: { jiang: 'Public sacrifice. Very popular, very cheap.' } },
    censor: { aside: { security: 'Deleted. And we have the names of the first ten thousand sharers.' } },
    defend: { xi: 'Our cadres must know we stand behind them. Even this one. Especially this one?', aside: { tuanpai: 'The family he shouted at is still grieving.' } },
  },
  e4_rpt_megaproject: {
    audit: { jiang: 'Audit a city? Every city in this country has a ghost district or two.', aside: { security: 'The auditors will find what we tell them to look for.' } },
    praise: { aside: { tuanpai: 'One day, people may live there.' } },
  },
  e4_rpt_food_scare: {
    recall: { aside: { tuanpai: 'Food safety is grassroots work. This is how trust is built.' } },
    hush: { aside: { security: 'A deleted story is not a recalled product.' } },
  },
  e4_rpt_celebrity: {
    fine: { aside: { jiang: 'A fine. Civilised. Some of us have tax advisers too.' } },
    erase: { aside: { security: 'Erasure is efficient. Even the reruns.' } },
    forgive: { jiang: 'Everyone makes mistakes. The film studios have money in that face.' },
  },
  e4_rpt_journalist: {
    renew: { security: 'They write about our camps and our generals. And we stamp the visa?' },
    expel: { security: 'One less reporter, one less source to watch.', aside: { tuanpai: 'They will write the same stories from Taipei, with less accuracy.' } },
  },
  e4_rpt_graduate: {
    ignore: { aside: { tuanpai: 'One speech. Our students will come home anyway.' } },
    denounce: { aside: { security: 'Her parents work for a state firm. We know.' } },
  },

  // ---------------------------------------------------------------- more fiction, 2027–2035
  e4_digital_yuan: {
    cross_border: { aside: { pla: 'Payments the Americans cannot block. That is strategic depth.' } },
    domestic: { security: 'Every yuan visible. Corruption becomes arithmetic.', aside: { jiang: 'Cash under the bed has a long tradition.' } },
    cash: { aside: { tuanpai: 'Grandmothers in Gansu still pay in notes.' } },
  },
  e4_water: {
    build: { jiang: 'The biggest dig on earth. The contractors are ready.', aside: { pla: 'India will call it a water weapon. They are not entirely wrong.' } },
    save: { aside: { tuanpai: 'Water prices hurt the poor first. We will need subsidies.' } },
  },
  e4_heatwave: {
    cooling: { tuanpai: 'People first. Open the schools and the metro stations.', aside: { jiang: 'The factories lose a week. They will survive; the old would not.' } },
    coal: { aside: { tuanpai: 'More coal makes more heat, next year.' } },
    blame: { aside: { security: 'Numbers can be small. Crematorium queues are harder to hide.' } },
  },
  e4_arctic: {
    invest: { pla: 'Icebreakers today, submarines under the ice tomorrow.', aside: { jiang: 'Ten days off the route to Rotterdam is real money.' } },
    wait: { aside: { security: 'Moscow guards that sea like its own kitchen.' } },
  },
  e4_lying_flat: {
    four_days: {
      tuanpai: 'A trial in one city, with data. That is how reform should work.',
      jiang: 'Four days? My factories in Dongguan work seven.',
    },
    patriotic: { security: 'Idleness is a political attitude. Slogans first, then follow-up.', aside: { tuanpai: 'You cannot slogan someone into wanting a mortgage.' } },
  },
  e4_cotton: {
    audits: { security: 'Foreign auditors in Xinjiang. They will want to see everything.', aside: { jiang: 'Audited cotton sells. Unaudited cotton does not.' } },
    deny: { security: 'Slander answered with silence is slander accepted.', aside: { jiang: 'The buyers will go to Dhaka. They are already going.' } },
  },
  e4_himalaya: {
    hold: { pla: 'Two divisions at five thousand metres. The men will remember who sent the warm boots.' },
    talks: { pla: 'Talks again. The Indians build roads while we sign papers.', aside: { tuanpai: 'A quiet border means investment in Tibet.' } },
  },
  e4_atlantic_base: {
    build: { pla: 'A blue-water navy needs blue-water ports. This is the next step.', aside: { jiang: 'Our exporters to America would like fewer carriers near our ships.' } },
    no: { pla: 'We turned down an ocean. The Americans would not have.' },
  },
  e4_vatican: {
    renew: { aside: { tuanpai: 'An agreement that works is better than a principle that does not.' } },
    sinicize: { security: 'Chinese bishops for Chinese Catholics. Foreign approval is a foreign channel.', aside: { jiang: 'Italy buys a lot of our goods. Just saying.' } },
  },
  e4_olympic_bid: {
    bid: { aside: { jiang: 'Shanghai would put on a show. Beijing had its turn.', pla: 'Parade-ready, as always.' } },
    pass: { aside: { tuanpai: 'The money could build hospitals in twenty counties.' } },
  },
  e4_treasuries: {
    sell: {
      jiang: 'Sell in public? We would lose a fortune before lunch.',
      pla: 'Bonds can be frozen. Gold and ships cannot.',
    },
    gold: { aside: { security: 'Quietly is the right word.' } },
    hold: { jiang: 'Hold. The dollar is ugly, but it pays.' },
  },
  e4_new_virus: {
    borders: { security: 'Close the borders. This time we will be early.', aside: { tuanpai: 'Last time, closing came too late, and opening even later.' } },
    help: { aside: { jiang: 'Our doctors in Hanoi. The world will remember who came.' } },
  },
  e4_lunar_base: {
    fund: { pla: 'Whoever holds the south pole of the Moon holds the water. And the high ground.', aside: { jiang: 'Children love it. So do the aerospace stocks.' } },
    pause: { pla: 'The Americans will plant their flag where ours should be.' },
  },
  e4_taiwan_business: {
    woo: { jiang: 'Tax breaks for Taiwanese bosses. The Kunshan factories bring a hundred thousand jobs.', aside: { tuanpai: 'Win hearts, then minds, then votes.' } },
    squeeze: { pla: 'Those who fund separatism should not profit from the motherland.', aside: { jiang: 'They will all leave for Vietnam, including the loyal ones.' } },
  },
  e4_succession_talk: {
    name: { tuanpai: 'A name, at last. Institutions need a future, not just a present.', aside: { security: 'A named successor becomes a target. We will need more bodyguards.' } },
    silence: { aside: { jiang: 'Silence is safe today. Tomorrow it is a risk.' } },
  },
  e4_desert_solar: {
    build: { jiang: 'Solar is fine, but the coal provinces have friends in this room.', aside: { tuanpai: 'Jobs for the western provinces. And clean air in the east.' } },
    slow: { aside: { pla: 'Power lines across the desert are long targets.' } },
  },
  // ---------------------------------------------------------------- late fiction, 2031–2035
  e4_elder_care: {
    care_homes: { tuanpai: 'A care home in every county. This is what the state is for.', aside: { jiang: 'Elderly care is a good business, if we let private firms in.' } },
    family_duty: { princelings: 'Filial piety, written in law. Our grandfathers would approve.', aside: { tuanpai: 'A law cannot buy a train ticket home.' } },
  },
  e4_retirement_age: {
    raise: { tuanpai: 'Workers who expected rest will be furious. We will hear it from every province.', jiang: 'People live longer; they can work longer. Simple sums.' },
    keep: { aside: { jiang: 'The pension hole grows another year.' } },
  },
  e4_ai_jobs: {
    basic_income: { tuanpai: 'Paying the young to wait is better than paying police to watch them.', jiang: 'Money for nothing. The tech firms will be taxed for it, I suppose.' },
    retrain: { jiang: 'Retrain and redeploy. The market will find them work.', aside: { security: 'Idle graduates with time to post. Better they are busy.' } },
  },
  e4_rare_earths: {
    cut: { pla: 'They block our chips, we block their magnets. Their missiles need ours.', aside: { jiang: 'Every cut teaches them to dig their own.' } },
    sell: { jiang: 'Sell. A supplier is more powerful than a sanctioner.' },
  },
  e4_hk_2047: {
    extend: { jiang: 'The banks need fifty more years of certainty. So do we.' },
    absorb: { security: 'Two systems was always a transition. Now we plan the end of it.', jiang: 'Absorb Hong Kong and you lose what made it useful.' },
  },
  e4_un_chief: {
    run: { aside: { tuanpai: 'A Chinese Secretary-General. The Americans will veto, but the campaign is the message.' } },
    back_other: { aside: { pla: 'A friend in the chair is almost as good.' } },
  },
  e4_megaflood: {
    divert: { security: 'The cities first. The countryside can be compensated later.', aside: { tuanpai: 'Compensated later. Those words have a history.' } },
    evacuate: { tuanpai: 'Move everyone, and count everyone. No one left behind.', aside: { pla: 'Our soldiers will carry them. That is what they are for in peacetime.' } },
  },
  e4_empty_towers: {
    demolish: { jiang: 'Blowing up assets on television. The banks holding the loans are not laughing.' },
    social_housing: { tuanpai: 'Finished flats for young families. Common prosperity with walls and windows.' },
  },
  e4_single_parents: {
    allow: { tuanpai: 'A modern rule for a modern country. And we need the babies.' },
    traditional: { princelings: 'The family is the cell of the state. We should not dissolve it.', aside: { tuanpai: 'The births do not wait for a wedding.' } },
  },
  e4_ocean_fleet: {
    farms: { aside: { jiang: 'Fish farms are a business with a future. Ships with guns less so.' } },
    fleets: { pla: 'Our fishermen are the navy\'s eyes. Escort them.', aside: { tuanpai: 'Every arrested crew is a diplomatic crisis.' } },
  },
  e4_mars_samples: {
    share: { aside: { tuanpai: 'Science is a good kind of soft power.' } },
    keep: { pla: 'Our rocks, our scientists. The Americans can fetch their own.' },
  },
};
