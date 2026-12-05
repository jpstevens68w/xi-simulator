// English text for v4 events (src/content/events4.ts): 2018–2035.
// Up to mid-2026 the situations are real and dated; "as happened" marks the choice history took.
// From late 2026 the situations are fiction. Fictional wrongdoers are never real people.
import type { EventText } from '../../engine/types';

export const events4: Record<string, EventText> = {
  // ================================================================== 2018
  e4_amendment: {
    title: 'The Amendment Vote',
    text: 'March 2018. The National People\'s Congress votes on a constitutional amendment that removes the two-term limit on the presidency. Nobody doubts the result. Your chief of staff only wants to know how the numbers should look.',
    choices: {
      unanimous: { label: 'Make it unanimous', result: 'Not one red button goes unpressed. Foreign editorials use the word "emperor" in their headlines.' },
      allow_dissent: { label: 'Let a handful of delegates vote no', result: '2,958 for, 2 against, 3 abstentions, as happened. The two are never identified.' },
      no_fanfare: { label: 'Bury it among twenty other amendments', result: 'State media covers the supervision commission instead. Everyone notices anyway.' },
    },
  },
  e4_successor_test: {
    title: 'A Promise Comes Due',
    text: 'March 2018. You named a successor at the 19th Congress. The Two Sessions open, and delegates watch to see whether that promise holds or whether the constitution will quietly be changed after all.',
    choices: {
      keep_word: { label: 'Keep your word. The limits stay.', result: 'The old comrades nod. Analysts abroad start writing about China\'s "institutionalised succession".' },
      amend_anyway: { label: 'Draft the amendment anyway', result: 'The amendment passes. Your successor smiles in public and stops returning calls in private.' },
    },
  },
  e4_supervision: {
    title: 'The National Supervisory Commission',
    text: 'Wang Qishan\'s discipline inspectors can only investigate Party members. A new National Supervisory Commission would cover everyone paid from the public purse: teachers, hospital chiefs, managers of state firms.',
    choices: {
      create: { label: 'Create it, with powers of detention', result: 'The commission is written into the constitution, as happened. "Liuzhi" detention replaces the old shuanggui.' },
      party_only: { label: 'Keep discipline a Party matter', result: 'Non-Party officials breathe out. Wang Qishan says nothing, at length.' },
    },
  },
  e4_zte: {
    title: 'ZTE Goes Dark',
    text: 'April 2018. Washington bans American firms from selling parts to ZTE, one of your biggest telecoms makers, for breaking sanctions on Iran and North Korea. Within weeks its production lines stop. Liu He is on the line from the Commerce Ministry.',
    choices: {
      pay: { label: 'Pay the fine and accept US monitors', result: 'A $1 billion fine, a new board and American compliance officers, as happened. ZTE switches back on.' },
      retaliate: { label: 'Retaliate against US companies', result: 'Customs finds problems with American pork. Then with American cars.' },
      self_reliance: { label: 'Order a crash program in domestic chips', result: 'The "core technology" campaign gets a budget the size of a small country\'s economy.' },
    },
  },
  e4_tariffs: {
    title: 'The Trade War',
    text: 'July 2018. The United States puts 25 percent tariffs on $34 billion of Chinese goods, with more promised. Liu He has the list of American products you could hit back at. Soybeans are at the top.',
    choices: {
      match: { label: 'Match them, dollar for dollar', result: 'Tariffs on American soybeans, pork and whiskey, as happened. Farmers in Iowa become a Chinese foreign policy tool.' },
      buy: { label: 'Offer to buy more American goods', result: 'Your negotiators bring a shopping list to Washington. The tariffs arrive anyway, a little later.' },
      devalue: { label: 'Let the yuan slide', result: 'The yuan drops toward seven to the dollar. Exporters cheer. Washington\'s Treasury starts drafting a word: "manipulator".' },
    },
  },
  e4_xinjiang: {
    title: 'The Camps in Xinjiang',
    text: 'Summer 2018. A UN human rights committee says it has credible reports that up to a million Uyghurs are held in camps in Xinjiang. Satellite images of new compounds circulate in Western newspapers. Ambassador Whitfield asks for an explanation.',
    choices: {
      vocational: { label: 'Call them vocational training centres', result: 'The official line, as happened. Diplomats from forty Western countries sign a letter of protest.' },
      tours: { label: 'Take friendly diplomats on guided tours', result: 'Delegations from friendly capitals watch students sing and dance. Their governments sign a letter of support.' },
      wind_down: { label: 'Quietly release most detainees', result: 'The compounds empty over a year. The security chiefs who built them are furious.' },
    },
  },
  e4_meng: {
    title: 'Detained in Vancouver',
    text: 'December 2018. Canadian police arrest Huawei\'s chief financial officer, Meng Wanzhou, at Vancouver airport on a US extradition request. She is also the founder\'s daughter. Wang Yi calls: the whole country is watching how you respond.',
    choices: {
      detain: { label: 'Detain two Canadians in China', result: 'Two Canadians are arrested on spying charges, as happened. Western capitals call it hostage diplomacy.' },
      canola: { label: 'Stop buying Canadian canola', result: 'Canola rots in Saskatchewan silos. Ottawa takes the point.' },
      courts: { label: 'Let the Canadian courts work', result: 'Your foreign ministry issues a strongly worded statement. Online nationalists ask where your backbone went.' },
    },
  },
  e4_gene_babies: {
    title: 'The Gene-Edited Twins',
    text: 'November 2018. A researcher in Shenzhen announces the birth of twin girls whose genes he edited as embryos. Scientists around the world are horrified. Dr. Qian says Chinese science is now in every newspaper, for the wrong reason.',
    choices: {
      prosecute: { label: 'Prosecute and tighten the rules', result: 'Three years in prison, as happened, and new ethics rules for every lab.' },
      quiet: { label: 'Keep it quiet and move on', result: 'The story is scrubbed from the Chinese internet. Abroad, it never leaves.' },
    },
  },

  // ================================================================== 2019
  e4_huawei_list: {
    title: 'Huawei on the List',
    text: 'May 2019. A trade deal was nearly done. Then talks collapsed, tariffs went up, and Washington put Huawei on its Entity List, cutting it off from American chips and software. Liu He wants to know how far you will go.',
    choices: {
      blacklist: { label: 'Draw up your own list of "unreliable entities"', result: 'A blacklist for foreign firms, as happened. Nobody is put on it for a year. Everyone reads it daily.' },
      concede: { label: 'Go back to the table with concessions', result: 'The talks restart. Online, the word "unequal treaty" trends until the censors catch it.' },
      rare_earths: { label: 'Visit a rare-earth magnet factory', result: 'You tour a magnet plant in Jiangxi, as happened. Nothing is said. Everything is understood.' },
    },
  },
  e4_hk_bill: {
    title: 'A Million in the Streets',
    text: 'June 2019. Hong Kong\'s government wants a law to allow extraditions to the mainland. Hundreds of thousands march against it, then a million, then two. Clashes with police spread every weekend. Beijing has to decide what Hong Kong\'s leaders may do.',
    choices: {
      withdraw: { label: 'Have the bill withdrawn now', result: 'The bill is withdrawn, which happened only in September, after months of clashes. The marches shrink.' },
      hold: { label: 'Suspend it, but give no ground', result: 'The bill is suspended but not withdrawn. The protests grow more violent.' },
      pap: { label: 'Mass armed police across the border in Shenzhen', result: 'Armoured trucks line up in a Shenzhen stadium for the cameras. Hong Kong takes note. So do foreign governments.' },
    },
  },
  e4_parade_2019: {
    title: 'Seventy Years',
    text: 'October 2019. The People\'s Republic turns seventy. Fifteen thousand troops, 580 pieces of equipment and 160 aircraft are ready for Chang\'an Avenue. General Zhao asks what should lead the parade.',
    choices: {
      missiles: { label: 'Unveil the DF-41 ICBM', result: 'The missile that can reach any American city rolls past the rostrum, as happened. Pentagon analysts count the launchers.' },
      floats: { label: 'Lead with floats from every province', result: 'Seventy floats, one for each year. The country watches itself on television and likes what it sees.' },
    },
  },
  e4_phase_one: {
    title: 'Phase One',
    text: 'Winter 2019. After eighteen months of tariffs, Washington offers a truce: you buy $200 billion more in American goods over two years, it cancels the next round of tariffs. Liu He would sign it at the White House.',
    choices: {
      sign: { label: 'Sign the Phase One deal', result: 'Liu He signs in Washington in January 2020, as happened. Then a pandemic makes the shopping list impossible.' },
      stall: { label: 'Stall and wait out the American election', result: 'Tariffs stay. Your negotiators study the polls.' },
    },
  },

  // ================================================================== 2020
  e4_wuhan: {
    title: 'A New Virus in Wuhan',
    text: 'January 2020. A new coronavirus is spreading in Wuhan, and it passes from person to person. Hundreds of millions are about to travel for Lunar New Year. Premier Li Keqiang wants a decision before the trains fill.',
    choices: {
      lockdown: { label: 'Seal off Wuhan, a city of eleven million', result: 'Trains and planes stop on 23 January, as happened. The world watches, horrified, then copies you.' },
      transparent: { label: 'Tell the world everything, now', result: 'Data and samples go to the WHO the same day. Local officials who hid the outbreak are fired on television.' },
      downplay: { label: 'Keep it local and avoid panic', result: 'The new year passes quietly. Then the case numbers come in.', failResult: 'The travelers carried the virus everywhere. By February it is in every province, and the cover-up is in every newspaper.' },
    },
  },
  e4_doctor: {
    title: 'The Doctor Who Warned',
    text: 'February 2020. Dr. Li Wenliang, an eye doctor in Wuhan who warned colleagues about the virus in December and was reprimanded by police, has died of it. Social media is in open revolt. Director Bai has never seen anything like it.',
    choices: {
      martyr: { label: 'Honour him and apologise to his family', result: 'He is named a martyr. The police who reprimanded him apologise in public. The anger turns to grief.' },
      inquiry: { label: 'Send an inquiry team to Wuhan', result: 'The inquiry revokes his reprimand, as happened. The police apologise to his family in March.' },
      censor: { label: 'Delete the posts', result: 'Millions of posts vanish. The anger does not.' },
    },
  },
  e4_mask_diplomacy: {
    title: 'Masks and Wolves',
    text: 'Spring 2020. The virus is under control at home and raging abroad. Your factories make half the world\'s masks. Several governments want an inquiry into where the pandemic began. Your diplomats are spoiling for a fight on Twitter.',
    choices: {
      wolf: { label: 'Let the wolf warriors loose', result: 'Diplomats trade insults online, as happened. When Australia backs an inquiry, its barley and wine stop selling in China.' },
      masks: { label: 'Send masks and doctors, generously', result: 'Planeloads of supplies land in Rome and Belgrade. Some of them work.' },
      inquiry: { label: 'Back an independent inquiry', result: 'WHO investigators arrive in Wuhan. Your security chiefs follow them everywhere.' },
    },
  },
  e4_nsl: {
    title: 'A Law for Hong Kong',
    text: 'May 2020. Hong Kong never passed the security law its Basic Law required. The NPC could impose one from Beijing: secession, subversion, terrorism and collusion with foreign forces, with mainland agents in the city to enforce it.',
    choices: {
      nsl: { label: 'Impose it from Beijing', result: 'The law takes effect at 11 pm on 30 June 2020, as happened. Within a year, the opposition is in jail or abroad.' },
      local: { label: 'Make Hong Kong pass its own', result: 'Hong Kong\'s legislators are told to try again. The streets are quiet, for now.' },
    },
  },
  e4_galwan: {
    title: 'Galwan Valley',
    text: 'June 2020. Chinese and Indian soldiers fight with clubs and stones on a Himalayan ridge in the dark. Twenty Indians die, and at least four of your soldiers. Neither side fired a shot. General Zhao wants orders.',
    choices: {
      hold: { label: 'Hold the ground you hold', result: 'Both armies dig in for the winter. Talks drag on for years, as happened.' },
      disengage: { label: 'Pull back and set up buffer zones', result: 'The troops step back. India bans TikTok anyway.' },
      push: { label: 'Push further along the line', result: 'Your troops take a ridge. India sends its best units and buys American drones.', failResult: 'India takes the heights first. Your troops are overlooked all winter.' },
    },
  },
  e4_red_lines: {
    title: 'Three Red Lines',
    text: 'August 2020. Developers have borrowed trillions to build flats for people who have already paid for them. Central bank governor Yi Gang proposes three "red lines" on debt that would cut off new loans to the worst offenders.',
    choices: {
      impose: { label: 'Impose the red lines', result: 'The rules come in, as happened. Developers start selling everything that is not nailed down.' },
      soft: { label: 'Phase them in gently', result: 'The cranes keep moving. So does the debt.' },
    },
  },
  e4_ant: {
    title: 'The Biggest IPO in History',
    text: 'November 2020. Ant Group, the fintech giant behind Alipay, is two days from a $37 billion share listing. Its founder Jack Ma has just told a Shanghai forum that your regulators have a "pawnshop mentality". Yi Gang\'s regulators want to call him in.',
    choices: {
      halt: { label: 'Halt the listing', result: 'The IPO is suspended 48 hours before trading, as happened. Jack Ma is not seen in public for three months.' },
      list: { label: 'Let it list', result: 'Shanghai and Hong Kong celebrate. Ant\'s lending business doubles in a year.' },
      list_later: { label: 'Make it restructure first, then list', result: 'Ant becomes a financial holding company, regulated like a bank. The IPO waits.' },
    },
  },

  // ================================================================== 2021
  e4_plan14: {
    title: 'The 14th Five-Year Plan',
    text: 'March 2021. The NPC adopts the plan for 2021 to 2025 and goals for 2035. It is the first plan written under trade war and pandemic. Premier Li Keqiang asks which theme should lead it.',
    choices: {
      self_reliance: { label: 'Science and technology self-reliance', result: 'Chips, engines, materials: "chokepoint" technologies get their own chapter.' },
      opening: { label: 'Open the economy further', result: 'New free-trade zones, lower tariffs. Foreign chambers of commerce are cautiously pleased.' },
      no_number: { label: 'Drop the five-year growth target', result: 'For the first time the plan sets no number for growth, as happened. Provinces stop competing on GDP. A little.' },
    },
  },
  e4_poverty: {
    title: 'Victory over Poverty',
    text: 'February 2021. The last of 832 poor counties has been removed from the list. Secretary Ma has a hall, an audience and a giant banner ready. Nearly 100 million people have left absolute poverty since 2012, by the official count.',
    choices: {
      declare: { label: 'Declare complete victory', result: '"A miracle that will go down in history", you tell the hall, as happened. A "moderately prosperous society" is declared in July.' },
      keep_paying: { label: 'Declare victory, but keep the transfers flowing', result: 'Five more years of support for the counties just lifted. Nobody falls back in time for the statistics.' },
    },
  },
  e4_hk_patriots: {
    title: 'Patriots Governing Hong Kong',
    text: 'March 2021. With the security law in place, the NPC could rewrite Hong Kong\'s elections so that only "patriots" can stand, vetted by a committee.',
    choices: {
      patriots: { label: 'Rewrite the electoral system', result: 'Directly elected seats fall from 35 to 20, as happened. The 2021 election has the lowest turnout on record.' },
      leave: { label: 'The security law is enough', result: 'Hong Kong\'s elections stay as they were, with the opposition in jail.' },
    },
  },
  e4_three_child: {
    title: 'The Three-Child Policy',
    text: 'May 2021. The census is in: 12 million births in 2020, the fewest since 1961. Dr. Qian says the two-child policy has not worked and young couples do not want more children anyway.',
    choices: {
      three: { label: 'Allow a third child', result: 'The three-child policy, as happened. Couples respond that they cannot afford the first one.' },
      no_limits: { label: 'Scrap birth limits altogether', result: 'After forty years, the state leaves the bedroom. Birth rates do not notice.' },
    },
  },
  e4_double_reduction: {
    title: 'Double Reduction',
    text: 'July 2021. Parents spend fortunes on after-school tutoring; children have no evenings. Director Bai has a plan to cut homework and turn tutoring companies into non-profits overnight. A $100 billion industry would vanish.',
    choices: {
      ban: { label: 'Ban for-profit tutoring', result: 'The "double reduction" policy, as happened. Tutoring shares lose 90 percent. Rich parents hire private tutors as "housekeepers".' },
      regulate: { label: 'Cap prices and hours', result: 'Tutoring gets cheaper and shorter. Parents still pay.' },
      leave: { label: 'Leave the market alone', result: 'The industry grows. So do the bags under children\'s eyes.' },
    },
  },
  e4_evergrande: {
    title: 'Evergrande',
    text: 'Autumn 2021. Evergrande, the country\'s most indebted developer, owes over $300 billion and is missing bond payments. 1.6 million homes have been paid for and not built. Liu He asks whether the state steps in.',
    choices: {
      no_bailout: { label: 'No bailout. Let the market learn.', result: 'Evergrande defaults, as happened. Other developers follow over the next two years. Home sales halve.' },
      bailout: { label: 'Organise a rescue by state banks', result: 'The banks step in. Investors conclude that the rules can always be bent for the big ones.' },
      managed: { label: 'Break it up, but finish the homes', result: 'A slow, managed collapse. Homebuyers get keys. Bondholders get letters.' },
    },
  },
  e4_resolution: {
    title: 'The Third Historical Resolution',
    text: 'November 2021. Only Mao and Deng have had the Party pass a resolution on its history. Wang Huning has drafted the third. The question is how prominent you are in it.',
    choices: {
      two_establishes: { label: 'Establish your core status and your Thought', result: 'The "two establishes" enter the Party\'s canon, as happened. The resolution praises you more than it criticises anyone.' },
      collective: { label: 'Credit collective leadership', result: 'The resolution is modest. The old comrades are reassured. Your loyalists are puzzled.' },
    },
  },

  // ================================================================== 2022
  e4_no_limits: {
    title: 'No Limits',
    text: 'February 2022. The Russian president comes to Beijing for the Winter Olympics opening. Wang Yi has a 5,000-word joint statement. The draft says the friendship between the two states has "no limits". Russian troops are massed on Ukraine\'s border.',
    choices: {
      no_limits: { label: 'Sign it as drafted', result: '"No limits", "no forbidden areas", as happened. Twenty days later, Russia invades.' },
      partnership: { label: 'Use the usual wording', result: 'A "comprehensive strategic partnership". It sounds like nothing. It turns out to matter.' },
    },
  },
  e4_ukraine: {
    title: 'The Invasion of Ukraine',
    text: 'February 2022. Russia has invaded Ukraine. Europe expects you to condemn it; Moscow expects you not to. Wang Yi needs a line for the press, and a line for the oil traders.',
    choices: {
      tilt: { label: 'Abstain, buy discounted oil, call for peace', result: '"Pro-Russian neutrality", as analysts called it. Your imports of Russian oil reach a record.' },
      condemn: { label: 'Condemn the invasion', result: 'Europe is astonished. Moscow is quiet. Your generals are louder.' },
      arm: { label: 'Send Moscow weapons', result: 'Drones and shells go north. Western sanctions follow you within a week.' },
    },
  },
  e4_shanghai: {
    title: 'Shanghai Locked Down',
    text: 'Spring 2022. Omicron is loose in Shanghai. Zero-COVID means locking down 25 million people. Party Secretary Li Qiang reports that some residents cannot get food and the port is jammed.',
    choices: {
      lockdown: { label: 'Lock down the whole city', result: 'Two months of lockdown, as happened. Residents bang pots from their windows at night.' },
      targeted: { label: 'Lock down only the worst districts', result: 'Half the city keeps working. The virus spreads, more slowly.' },
      live_with: { label: 'Vaccinate the old and reopen', result: 'A hard spring in the hospitals. Then the city gets back to work.', failResult: 'Too few elderly were vaccinated. The hospitals overflow, and the cameras find them.' },
    },
  },
  e4_pelosi: {
    title: 'The Speaker in Taipei',
    text: 'August 2022. The Speaker of the US House flies to Taipei, the highest-ranking American visitor in 25 years. General Zhao has plans for exercises around the island, with live missile fire.',
    choices: {
      drills: { label: 'Surround the island with live-fire drills', result: 'Missiles fly over Taiwan into the sea, as happened. The median line in the strait stops meaning much.' },
      statement: { label: 'A strong statement only', result: 'Your foreign ministry is very angry, in writing. The generals feel unused.' },
      sanctions: { label: 'Sanctions on Taiwanese fruit and the Speaker', result: 'Pineapples and grouper are banned. The Speaker is sanctioned. She seems unbothered.' },
    },
  },
  e4_third_term: {
    title: 'The 20th Congress',
    text: 'October 2022. Your third term as General Secretary is settled. What is not settled is who stands next to you. Your chief of staff has the list of the new Standing Committee.',
    choices: {
      loyalists: { label: 'Only people from your own network', result: 'Li Qiang, Cai Qi, Ding Xuexiang and Li Xi join the Standing Committee, as happened. Premier Li Keqiang retires.' },
      balanced: { label: 'Keep a Youth League man on the committee', result: 'One seat goes to a rival network. Investors are relieved. Your loyalists less so.' },
      heir_signal: { label: 'Promote a younger man to show who is next', result: 'A sixty-year-old joins the Standing Committee. Everyone starts calling him "the next one", carefully.' },
    },
  },
  e4_handover: {
    title: 'Handing Over',
    text: 'October 2022. At the 19th Congress you named a successor. Now the 20th Congress is here, and he expects the General Secretary\'s job. Your chief of staff notes that Deng Xiaoping ran China for years as chairman of the military commission alone.',
    choices: {
      cmc_only: { label: 'Hand over the Party, keep the army', result: 'Your successor becomes General Secretary. You keep the military commission, and your office in Zhongnanhai.' },
      stay: { label: 'Stay on after all', result: 'The congress keeps you. The man who was promised the job is made a vice premier.' },
    },
  },
  e4_limits_kept: {
    title: 'The Limits You Kept',
    text: 'October 2022. In 2017 you left the term limits alone. Your second term as president ends in March. Nothing limits a General Secretary, but tradition does. Your chief of staff waits.',
    choices: {
      amend_now: { label: 'Amend the constitution after all', result: 'The amendment comes five years late and fools nobody.' },
      party_only: { label: 'Give up the state presidency only', result: 'Someone else becomes president and shakes foreign hands. You keep the Party, and the Party keeps everything.' },
      cmc_only: { label: 'Hand over the Party, keep the army', result: 'Like Deng, you keep only the military commission. Your successor knows who the soldiers salute.' },
    },
  },
  e4_a4: {
    title: 'The Blank Sheets',
    text: 'November 2022. A fire in a locked-down tower block in Urumqi kills ten people. Protests break out in Shanghai, Beijing and on university campuses. Young people hold up blank sheets of paper. Some shout for you to step down.',
    choices: {
      reopen: { label: 'End zero-COVID at once', result: 'Most controls go within days, as happened in December. The virus sweeps the country in weeks. The protests stop.' },
      crack_down: { label: 'Arrest the organisers and hold the line', result: 'Police check phones at subway stations. Fear returns. The lockdowns stay.' },
      phased: { label: 'Reopen step by step over the winter', result: 'Controls loosen over three months. Fewer people die. The economy waits.' },
    },
  },
  e4_space_station: {
    title: 'Tiangong Complete',
    text: 'November 2022. The third module docks with the Tiangong space station. China now has the only space station besides the ISS, which is due to be retired. General Zhao asks who should fly on it.',
    choices: {
      national: { label: 'Chinese astronauts only', result: 'A palace in heaven, crewed by your own. The country is proud.' },
      open: { label: 'Invite astronauts from partner countries', result: 'Pakistan signs up first. A dozen others ask to follow.' },
    },
  },

  // ================================================================== 2023
  e4_party_state: {
    title: 'Party and State',
    text: 'March 2023. Cai Qi brings a plan to move more of the government into the Party: a Central Financial Commission over the regulators, a Central Science and Technology Commission over the ministries, a Party office for Hong Kong and Macau.',
    choices: {
      commissions: { label: 'Adopt the whole plan', result: 'The new Party commissions are set up, as happened. The State Council\'s meetings get shorter.' },
      light: { label: 'Leave the government its ministries', result: 'The premier keeps his portfolio. Investors call it a sign of balance.' },
    },
  },
  e4_balloon: {
    title: 'The Balloon',
    text: 'February 2023. A large white balloon drifts across the continental United States. American jets shoot it down off South Carolina. The US Secretary of State has cancelled his visit to Beijing.',
    choices: {
      airship: { label: 'A civilian weather airship, blown off course', result: 'Your foreign ministry says so, as happened. Nobody in Washington believes it.' },
      apologize: { label: 'Apologise and call it an accident', result: 'An unusual apology. Your generals find it humiliating. The Secretary of State reschedules.' },
    },
  },
  e4_saudi_iran: {
    title: 'A Deal in Beijing',
    text: 'March 2023. Saudi Arabia and Iran have not had relations for seven years. Their security chiefs could meet in Beijing, quietly, and restore them. Wang Yi would host.',
    choices: {
      host: { label: 'Host the talks', result: 'The deal is announced in Beijing, as happened. Washington learns about it from the news.' },
      pass: { label: 'Stay out of the Gulf\'s quarrels', result: 'You keep buying oil from both. They keep quarrelling.' },
    },
  },
  e4_rocket_force: {
    title: 'The Rocket Force',
    text: 'Summer 2023. Discipline inspectors report trouble in the Rocket Force, which controls the nuclear arsenal: procurement fraud and missiles that may not work. Its commanders are suddenly replaced. By autumn, the defence minister has not been seen in public for weeks.',
    choices: {
      sweep: { label: 'Clean out the whole command', result: 'The Rocket Force gets a navy commander. The defence minister is removed in October and later expelled from the Party, as officially announced.' },
      quiet: { label: 'Replace the top men and say nothing', result: 'New faces appear at ceremonies. Nobody explains.' },
      leave: { label: 'Wait for more evidence', result: 'The inspectors file their report. The rot keeps spreading.' },
    },
  },
  e4_youth_data: {
    title: 'One in Five',
    text: 'July 2023. Unemployment among urban 16- to 24-year-olds has hit 21.3 percent, a record. Graduates "lie flat" and become "full-time children" at their parents\' homes. Director Bai asks what to do with next month\'s figure.',
    choices: {
      suspend: { label: 'Suspend publication', result: 'The statistics bureau stops publishing the number, as happened. It returns in 2024 with a new method and a lower figure.' },
      publish: { label: 'Publish it as usual', result: 'The number goes up again. So does a sense that someone, at least, is being honest.' },
      jobs: { label: 'Fund a jobs drive for graduates', result: 'State firms are told to hire. Civil service exams get three million applicants.' },
    },
  },
  e4_country_garden: {
    title: 'Country Garden',
    text: 'August 2023. Country Garden, once the largest developer by sales and considered safe, misses a bond payment. Vice Premier He Lifeng reports that home prices have fallen for two years and families have stopped buying.',
    choices: {
      whitelist: { label: 'A whitelist of projects for bank loans', result: 'Banks lend to approved projects, as happened. Homes get finished, slowly.' },
      buy_homes: { label: 'Have local governments buy unsold flats', result: 'Cities buy flats to turn into social housing. The market steadies. The debt moves to new books.' },
      let_fail: { label: 'Let it default', result: 'Country Garden defaults. Another layer of confidence peels away.' },
    },
  },
  e4_li_keqiang: {
    title: 'Li Keqiang',
    text: 'October 2023. Former Premier Li Keqiang has died of a heart attack in Shanghai at 68. People leave flowers at his childhood home in Hefei. Online, his old remarks about 600 million people living on a thousand yuan a month circulate again.',
    choices: {
      honours: { label: 'Full honours and free mourning', result: 'A state funeral. Crowds line the streets. Some of the flowers carry messages you choose not to read.' },
      restrict: { label: 'A brief obituary, and limits on public mourning', result: 'Memorial gatherings are kept small, as reported at the time. Online tributes are filtered.' },
    },
  },
  e4_woodside: {
    title: 'Woodside',
    text: 'November 2023. You meet the American president at a country estate near San Francisco. Wang Yi has an agenda: restore military hotlines, curb fentanyl chemicals, talk about AI.',
    choices: {
      channels: { label: 'Reopen military channels', result: 'Hotlines restored, fentanyl curbs agreed, as happened. Relations thaw by a degree.' },
      cold: { label: 'Shake hands, concede nothing', result: 'A photo, a walk in the garden, no deliverables.' },
    },
  },

  // ================================================================== 2024
  e4_joint_sword: {
    title: 'Joint Sword',
    text: 'May 2024. Lai Ching-te, whom Beijing calls a "separatist", has been sworn in as Taiwan\'s president. General Zhao proposes exercises around the island within days.',
    choices: {
      drills: { label: 'Two days of large drills', result: '"Joint Sword-2024A", as happened. Coast guard ships join the navy for the first time.' },
      coast_guard: { label: 'Coast guard patrols around Kinmen only', result: 'Your coast guard boards Taiwanese fishing boats. It looks like law enforcement. That is the point.' },
      restraint: { label: 'Stay quiet and watch what he does', result: 'The silence confuses Taipei more than drills would.' },
    },
  },
  e4_shoal: {
    title: 'Second Thomas Shoal',
    text: 'June 2024. The Philippines keeps marines on a rusting ship grounded on a reef you claim. Your coast guard has been blocking supplies. Last week a Filipino sailor lost a thumb in a clash.',
    choices: {
      cannon: { label: 'Keep up the water cannon', result: 'More videos of water cannon. Manila invites more American ships.' },
      arrangement: { label: 'Agree a "provisional arrangement" for supplies', result: 'A quiet deal in July, as happened. The resupply runs go through. For a while.' },
    },
  },
  e4_third_plenum: {
    title: 'The Third Plenum',
    text: 'July 2024. A year late, the Third Plenum meets on reform. Wang Huning\'s draft has more than 300 measures. One of them could raise the retirement age, which has not changed since the 1950s.',
    choices: {
      retirement: { label: 'Raise the retirement age', result: 'Up by three years for men and up to five for women, over fifteen years, as happened in September. Nobody is happy. Pension funds are.' },
      market: { label: 'Lead with market reforms', result: 'Lower barriers for private firms. The word "market" appears 50 times in the decision.' },
      security: { label: 'Lead with "development and security"', result: 'Security gets its own chapter. Investors look for the economic one.' },
    },
  },
  e4_bazooka: {
    title: 'The Bazooka',
    text: 'September 2024. Deflation, falling house prices, a stock market at five-year lows. Central bank governor Pan Gongsheng has a package: rate cuts, cheaper mortgages, money for share buybacks. Some economists say to give cash to households instead.',
    choices: {
      bazooka: { label: 'Fire the monetary bazooka', result: 'Shares jump 25 percent in a week, as happened. Then they slip back.' },
      households: { label: 'Give money to families', result: 'Subsidies for trade-ins and childcare. Shops are busy. Economists are surprised.' },
      hold: { label: 'Hold steady', result: 'The slide continues. "Japanification" trends among economists.' },
    },
  },
  e4_trump_back: {
    title: 'He\'s Back',
    text: 'November 2024. The man who started the trade war wins the American presidency again, promising 60 percent tariffs. Wang Yi asks how to prepare.',
    choices: {
      toolkit: { label: 'Build a retaliation toolkit', result: 'Export controls on gallium, germanium and antimony to the US, as happened. Your lawyers write the rest.' },
      charm: { label: 'Prepare a charm offensive', result: 'Your ambassador visits Mar-a-Lago. He is very well received, briefly.' },
    },
  },

  // ================================================================== 2025
  e4_deepseek: {
    title: 'DeepSeek',
    text: 'January 2025. DeepSeek, a small Hangzhou start-up, releases an AI model that rivals the best American ones at a fraction of the cost. Nvidia loses $600 billion in a day. Lucy Hou says the private sector is waiting for a signal from you.',
    choices: {
      symposium: { label: 'Meet the entrepreneurs in public', result: 'You shake hands with Jack Ma and DeepSeek\'s founder at a symposium, as happened in February. Tech shares soar.' },
      state_ai: { label: 'Bring AI under state direction', result: 'A national AI program with military applications. Engineers are given badges.' },
      open_source: { label: 'Champion open-source AI abroad', result: 'Developers around the world build on Chinese models. Washington is not sure what to restrict.' },
    },
  },
  e4_liberation_day: {
    title: 'Liberation Day',
    text: 'April 2025. Washington announces "reciprocal" tariffs on almost everyone, and goes highest on China. Within a week, American tariffs on your goods reach 145 percent. He Lifeng has your options.',
    choices: {
      match: { label: 'Match them, to 125 percent', result: 'Trade between the two biggest economies nearly stops, as happened. A truce is agreed in Geneva in May.' },
      rare_earths: { label: 'Put rare earths under export licensing', result: 'Licences slow to a crawl, as happened. American car plants start running out of magnets.' },
      talks: { label: 'Seek talks at once', result: 'Your negotiators fly to Washington. Your hawks call it kneeling.' },
    },
  },
  e4_parade_2025: {
    title: 'Victory Day',
    text: 'September 2025. Eighty years since Japan\'s surrender. General Zhao has a parade, new weapons, and a guest list. The leaders of Russia and North Korea have both accepted.',
    choices: {
      rostrum: { label: 'Stand between them on the rostrum', result: 'You stand with Moscow and Pyongyang on Tiananmen, as happened. Western papers print the photo for weeks.' },
      global_south: { label: 'Fill the rostrum with the Global South', result: 'Twenty-six leaders from four continents. The photo is less useful to your critics.' },
    },
  },
  e4_overcapacity: {
    title: 'Too Many Cars',
    text: 'Price wars rage in electric cars, solar panels and batteries. Companies lose money on every unit and export the rest. Europe is raising tariffs. He Lifeng says the problem has a name: "involution".',
    choices: {
      involution: { label: 'Campaign against involution', result: 'Price floors and capacity cuts. Shares rise. Partners abroad relax a little.' },
      export: { label: 'Keep the factories running and export more', result: 'Cheap cars flood Brazil, Mexico and Turkey. Each of them raises tariffs within the year.' },
    },
  },
  e4_generals_expelled: {
    title: 'Nine Generals',
    text: 'October 2025. Before the Fourth Plenum, Li Xi\'s inspectors finish their work on nine senior officers, including He Weidong, vice chairman of the military commission. The question is how to announce it.',
    choices: {
      announce: { label: 'Expel all nine, publicly', result: 'The nine are expelled from the Party and the army, as officially announced. It is the largest purge of generals in decades.' },
      quiet: { label: 'Retire them quietly', result: 'Nine names stop appearing. The army understands exactly what happened.' },
    },
  },
  e4_busan: {
    title: 'Busan',
    text: 'October 2025. You meet the American president at an airbase in Busan. On the table: a year\'s pause in your rare-earth controls, in return for lower tariffs and soybean sales.',
    choices: {
      truce: { label: 'Agree a one-year truce', result: 'Tariffs fall by ten points, rare-earth controls pause, as happened. He calls it "a 12 out of 10".' },
      hold_out: { label: 'Hold out for more', result: 'No deal. Magnets stay scarce. Washington\'s patience gets shorter.' },
    },
  },
  e4_takaichi: {
    title: 'Tokyo Speaks',
    text: 'November 2025. Japan\'s new prime minister tells parliament that an attack on Taiwan could be a "survival-threatening situation" for Japan, which would allow its forces to act. Wang Yi wants a response.',
    choices: {
      pressure: { label: 'Travel warnings and a seafood ban', result: 'Tourists cancel, Japanese seafood is banned and films are postponed, as happened. Tokyo does not retract.' },
      protest: { label: 'A formal protest', result: 'Your ambassador delivers a note. The matter fades from the news.' },
    },
  },

  // ================================================================== 2026
  e4_vice_chairman: {
    title: 'The Vice Chairman',
    text: 'January 2026. Li Xi\'s inspectors have opened cases on Zhang Youxia, first vice chairman of the military commission, and Liu Zhenli, chief of the Joint Staff, for "serious violations of discipline and law", as officially announced. The commission now has almost no one left but you.',
    choices: {
      rebuild: { label: 'Rebuild the commission with your own men', result: 'New officers rise fast. Every one of them owes you his stars.' },
      steady: { label: 'Leave the seats empty for now', result: 'The commission meets with half its chairs empty. The officers below wonder who is next.' },
    },
  },
  e4_plan15: {
    title: 'The 15th Five-Year Plan',
    text: 'March 2026. Premier Li Qiang presents the plan for 2026 to 2030 to the NPC. Growth is slowing, the population shrinking, and the Americans still control the best chips. What should lead it?',
    choices: {
      tech: { label: 'High technology and self-reliance', result: '"New quality productive forces" lead the plan. Every province opens an AI park.' },
      people: { label: 'Invest in people: consumption, welfare, childcare', result: 'Pensions and childcare get chapters of their own. Economists abroad call it a real change.' },
      security: { label: 'Security in every sector', result: 'Food, energy, chips, data: everything is now a security question.' },
    },
  },
  e4_trump_beijing: {
    title: 'A State Visit',
    text: 'May 2026. The American president arrives for a state visit, the first since 2017. Wang Yi has prepared the Great Hall, a banquet, and a list. He also thinks it might be the moment to ask for different words on Taiwan.',
    choices: {
      business: { label: 'Keep it to business', result: 'Purchase deals and warm words. Both sides call it a success, in different ways.' },
      taiwan_words: { label: 'Push for new wording on Taiwan', result: 'The American says something about Taiwan that his own officials spend a week explaining.', failResult: 'He will not say it. The visit ends politely and coolly.' },
      cool: { label: 'Receive him correctly, coolly', result: 'Honours, a banquet, little else. He leaves early.' },
    },
  },
  e4_apec: {
    title: 'APEC in Shenzhen',
    text: 'November 2026. You host the Asia-Pacific leaders in Shenzhen, the city that grew from fishing villages into the world\'s electronics workshop. Wang Yi wants to know what to show them.',
    choices: {
      showcase: { label: 'Show off the city', result: 'Driverless taxis, drone deliveries, a light show over the bay. Leaders film it on their phones.' },
      trade_club: { label: 'Push an Asia-Pacific free-trade area', result: 'A roadmap is adopted. It will take years. The direction is noticed.' },
    },
  },

  // ================================================================== 2027–2035: fiction
  e4_deflation: {
    title: 'Falling Prices',
    text: 'Prices have now fallen for three years in a row. Families wait for things to get cheaper; firms cut wages to match. Dr. Qian has charts showing Japan in the 1990s. Hers look worse.',
    choices: {
      cash: { label: 'Send cash to every household', result: 'Every resident gets a digital-yuan voucher. Spending rises for a quarter, and the debt with it.' },
      build: { label: 'Another round of infrastructure', result: 'High-speed rail to towns that already have one. Concrete prices rise. Nothing else does.' },
      endure: { label: 'Ride it out', result: '"Prices are stable", the statistics bureau reports. They are stably falling.' },
    },
  },
  e4_ready_2027: {
    title: 'The 2027 Goal',
    text: 'The army\'s centenary is in August. Years ago you set a goal: a force ready by 2027 to take Taiwan if ordered. General Zhao has the readiness report. It is not short.',
    choices: {
      declare: { label: 'Declare the goal met', result: 'A centenary parade and a declaration of readiness. Washington moves a carrier group west.' },
      honest: { label: 'Admit the gaps and fix them', result: 'The report is not published. The budget for fixing it is.' },
      exercise: { label: 'Prove it with a huge exercise', result: 'Amphibious landings on a scale never seen. Taipei watches closely.', failResult: 'A landing ship sinks in a storm with crew aboard. The exercise is ended early, and the footage is not released.' },
    },
  },
  e4_hukou: {
    title: 'Ending the Hukou',
    text: 'Three hundred million migrant workers live in cities where their household registration gives them no school places, pensions or hospitals. Secretary Ma says his province is ready to abolish the hukou for everyone.',
    choices: {
      abolish: { label: 'Abolish it nationwide', result: 'Migrants register where they live. Consumption jumps. Security chiefs lose a tool of control they cannot replace.' },
      gradual: { label: 'Open the smaller cities first', result: 'Towns of a million open up. Beijing and Shanghai stay closed.' },
      keep: { label: 'Keep the system', result: 'The migrants keep building cities that do not count them.' },
    },
  },
  e4_bri_debts: {
    title: 'The Debts Fall Due',
    text: 'Belt and Road loans from the 2010s are coming due, and several borrowers cannot pay. Wang Yi lists them: ports, railways, power plants, and the governments that signed for them.',
    choices: {
      forgive: { label: 'Forgive part of the debt', result: 'A generous write-off. Debtor governments praise your friendship. Your bankers do not.' },
      seize: { label: 'Take the assets as agreed', result: 'A port and a railway change hands. "Debt trap" headlines return everywhere.' },
      restructure: { label: 'Stretch the loans out', result: 'Twenty more years to pay. Everyone pretends this is normal.' },
    },
  },
  e4_birth_rate: {
    title: 'Fewer Than Seven Million',
    text: 'Births have fallen below seven million a year, half the number of a decade ago. Kindergartens close by the thousand. Aunt Zhang\'s square-dance troupe is the busiest group in her neighbourhood.',
    choices: {
      childcare: { label: 'Free childcare and a large baby bonus', result: 'The biggest family support program in the world. Births tick up, a little.' },
      campaign: { label: 'A patriotic campaign for larger families', result: 'Slogans about the joy of three children. Young women roll their eyes.' },
      robots: { label: 'Plan for fewer people: automate', result: 'Robots in every factory and nursing home. The country ages, efficiently.' },
    },
  },
  e4_fourth_term: {
    title: 'The 21st Congress',
    text: 'October 2027. You are 74. The congress will give you a fourth term if you want it. Your chief of staff raises two other ideas, very carefully: revive the title of Party Chairman, unused since 1982, or name a successor at last.',
    choices: {
      fourth: { label: 'A fourth term, nothing more', result: 'Five more years. The question of after is postponed, again.' },
      chairman: { label: 'Become Chairman of the Party', result: 'The title Mao held returns. The old comrades remember why it was abolished.' },
      heir: { label: 'Name a successor at the congress', result: 'A younger man stands next to you in the line-up. The markets rise.' },
    },
  },
  e4_slate_21: {
    title: 'The New Politburo',
    text: 'October 2027. Half the Politburo retires. Your chief of staff has three lists for the empty seats.',
    choices: {
      loyalists: { label: 'Your own people again', result: 'Officials who served with you in Fujian, Zhejiang and Shanghai. Nobody argues in meetings.' },
      technocrats: { label: 'Engineers and economists', result: 'The new Politburo holds more doctorates than any before. They ask difficult questions.' },
      generals: { label: 'Bring generals into the Politburo', result: 'Two more uniforms at the table. The army feels heard. The civilians feel watched.' },
    },
  },
  e4_cmc_regency: {
    title: 'The Chairman of the Commission',
    text: 'October 2027. For five years you have held only the military commission while your successor runs the Party. Now he wants a second term, and some of your old people want you back.',
    choices: {
      stay_back: { label: 'Stay in the background', result: 'Your successor gets his second term. You keep the generals, and your counsel is still sought.' },
      return: { label: 'Take the Party back', result: 'Your successor resigns "for health reasons". The world is not fooled.' },
    },
  },
  e4_taiwan_2028: {
    title: 'Taiwan Votes',
    text: 'January 2028. Taiwan has voted for a president again. Lin Ruoxi of the Taiwan Affairs Office has the results and three ways to respond.',
    choices: {
      carrots: { label: 'Offer trade, tourism and talks', result: 'Flights and tour groups resume. Taipei is suspicious, but its farmers are pleased.' },
      pressure: { label: 'Prepare a coast-guard quarantine', result: 'Planners start work on boarding cargo ships bound for the island, under "customs law".' },
      wait: { label: 'Wait and watch', result: 'A statement from the Taiwan Affairs Office. Little else.' },
    },
  },
  e4_property_tax: {
    title: 'The Property Tax',
    text: 'Local governments can no longer live off land sales. Dr. Qian says a national property tax is the only lasting source of revenue. Officials, who own a lot of flats, disagree.',
    choices: {
      levy: { label: 'Levy it on second homes nationwide', result: 'The tax arrives. Officials quietly sell their third and fourth flats.' },
      pilot: { label: 'Try it in a few cities', result: 'Shanghai and Chongqing again. They already have it.' },
      shelve: { label: 'Shelve it again', result: 'The draft law goes back in the drawer it has lived in since 2003.' },
    },
  },
  e4_debt_swap: {
    title: 'The Debt Swap',
    text: 'Local government financing vehicles owe more than the whole economy produces in half a year. He Lifeng proposes a final answer: the central government takes over the debt, or lets the worst of it default.',
    choices: {
      central: { label: 'Beijing takes it over', result: 'A national debt swap. Provinces lose their freedom to borrow, and gain a night\'s sleep.' },
      defaults: { label: 'Let the worst default', result: 'A wave of defaults in the poorest provinces. Teachers go unpaid for a season.' },
      extend: { label: 'Extend and pretend', result: 'Maturities stretch to 2050. The problem waits for your successor.' },
    },
  },
  e4_chips: {
    title: 'The Chip Moonshot',
    text: 'The best chipmaking machines still come from the Netherlands, and you cannot buy them. Lucy Hou says a national effort could build a domestic one in three years, at a cost nobody will say out loud.',
    choices: {
      moonshot: { label: 'Fund the moonshot', result: 'A domestic lithography machine prints its first wafers. The sanctions lose their bite.', failResult: 'The money vanishes into shell companies. Several executives are detained.' },
      license: { label: 'Buy what you can, license the rest', result: 'Older machines and licensed designs. Good enough, for now.' },
      steady: { label: 'Keep steady investment', result: 'Progress, slowly. Each generation a little behind.' },
    },
  },
  e4_quarantine: {
    title: 'The Quarantine',
    text: 'Admiral Shen briefs you on the plan: coast guard ships will "inspect" cargo bound for Taiwan\'s ports, starting with Kinmen. It is not a blockade, the lawyers say. The Americans may see it otherwise.',
    choices: {
      launch: { label: 'Launch it', result: 'Ships stop for inspection. Insurers raise rates. Taipei negotiates.', failResult: 'An American destroyer escorts a convoy through. Your coast guard steps aside. Markets crash; the world sees who blinked.' },
      stand_down: { label: 'Stand down', result: 'The plan goes back in the safe. The admirals are disappointed.' },
    },
  },
  e4_strait_talks: {
    title: 'Talks across the Strait',
    text: 'After two years of tourism and trade, Lin Ruoxi reports that Taipei might agree to talks on a "framework for peace". Nobody would call it unification. That is the point.',
    choices: {
      framework: { label: 'Open framework talks', result: 'A framework is signed in Singapore. Military exercises stop. The word "peace" is used without irony.', failResult: 'The talks collapse over a single word. Both sides blame the other.' },
      trade_first: { label: 'Start with a trade agreement', result: 'Tariffs fall across the strait. The politics wait.' },
      pause: { label: 'Not yet', result: 'Lin Ruoxi files the proposal. The generals are relieved.' },
    },
  },
  e4_us_president: {
    title: 'A New President in Washington',
    text: 'January 2029. A new American president takes office. Ambassador Whitfield reports that the new team is undecided about China and hungry for an early win.',
    choices: {
      bargain: { label: 'Propose a grand bargain', result: 'A summit, a joint statement, new rules for trade and Taiwan. A new détente.', failResult: 'The new team leaks the proposal and calls it a trap.' },
      test: { label: 'Test the new president', result: 'Aircraft carriers in the strait in the first month. Washington learns where it stands.' },
      wait: { label: 'Let them make the first move', result: 'Polite messages. Nothing else for a year.' },
    },
  },
  e4_scarborough: {
    title: 'Scarborough Shoal',
    text: 'Admiral Shen reports that dredgers are ready to turn Scarborough Shoal, 200 kilometres off Manila, into an island base. It would close the last gap in your South China Sea line.',
    choices: {
      build: { label: 'Build the island', result: 'Sand rises from the sea. Manila invites American bombers to stay permanently.' },
      code: { label: 'Sign a code of conduct instead', result: 'After thirty years of talks, a code of conduct with ASEAN. The admirals call it a cage.' },
    },
  },
  e4_health_rumour: {
    title: 'Where Is He?',
    text: 'You missed two public events in a row. Rumours about your health are trending abroad, and a few have leaked past the firewall. Director Bai wants instructions.',
    choices: {
      appear: { label: 'Walk through a factory on live TV', result: 'You inspect a battery plant for an hour. The rumours stop.' },
      arrest: { label: 'Arrest the rumour-mongers', result: 'Thirty people are detained for "spreading rumours". Abroad, this is taken as confirmation.' },
      ignore: { label: 'Ignore it', result: 'You reappear a week later. Nobody mentions it.', failResult: 'The rumours grow. In meetings, people start to look at each other instead of at you.' },
    },
  },
  e4_elders_letter: {
    title: 'A Letter from the Old Comrades',
    text: 'A dozen retired senior officials have signed a private letter urging a return to collective leadership and fixed terms. It is circulating among provincial chiefs. Your chief of staff has a copy.',
    choices: {
      tea: { label: 'Invite them to tea', result: 'A long afternoon in Zhongnanhai. The letter is withdrawn, with thanks.' },
      investigate: { label: 'Open files on the signatories', result: 'The inspectors visit each signatory. The letter stops circulating. So does trust.' },
      ignore: { label: 'Ignore it', result: 'The letter does the rounds. Nobody admits to having read it.' },
    },
  },
  e4_pension: {
    title: 'The Pension Gap',
    text: 'Eleven provinces have run out of money for pensions. Dr. Qian says the national fund can cover them for two years at most. After that, someone pays: workers, retirees or state companies.',
    choices: {
      pool: { label: 'Pool pensions nationally', result: 'Rich provinces pay for poor ones. Guangdong complains. Heilongjiang is grateful.' },
      cut: { label: 'Trim pensions', result: 'Retirees protest outside government offices across the northeast.' },
      soe_shares: { label: 'Transfer state firm shares to the fund', result: 'A third of the big state firms\' shares go to the pension fund. Their bosses lose a little power.' },
    },
  },
  e4_moon: {
    title: 'The Moon',
    text: 'A Chinese crew is ready to land on the Moon, the first since Apollo 17. General Zhao asks what should be planted beside the lander.',
    choices: {
      flag: { label: 'The national flag, and nothing else', result: 'A Chinese astronaut walks on the Moon. A billion people watch.' },
      partners: { label: 'Flags of all research station partners', result: 'Thirteen flags on the Moon. The partners will remember.' },
    },
  },
  e4_carbon_peak: {
    title: 'Peak Carbon',
    text: 'In 2020 you promised that China\'s emissions would peak before 2030. Dr. Qian has the data: they could be declared to have peaked. The coal provinces would like one more power plant each.',
    choices: {
      declare: { label: 'Declare the peak', result: 'Emissions have peaked. Climate summits applaud. Shanxi\'s coal mines start to close.' },
      coal: { label: 'Approve the coal plants', result: 'The lights stay on in the northeast. The promise slips.' },
    },
  },
  e4_robots: {
    title: 'The Robots Are Here',
    text: 'Humanoid robots now work in car factories, warehouses and restaurants. Lucy Hou\'s company sells them for less than a year\'s wages. Factory towns are emptying.',
    choices: {
      basic_income: { label: 'Pilot a basic income', result: 'A monthly payment to every adult in three provinces. The world watches closely.' },
      retrain: { label: 'Retrain workers for services', result: 'Millions learn to care for the elderly. There are many elderly.' },
      slow: { label: 'Slow the rollout', result: 'Quotas on robots per factory. Exporters complain. Workers are relieved.' },
    },
  },
  e4_ai_race: {
    title: 'The AI Race',
    text: 'The leading AI systems now design chips and write their own code. Lucy Hou says you are six months behind the Americans, or six months ahead, depending on the benchmark.',
    choices: {
      governance: { label: 'Propose a UN body for AI', result: 'A global AI agency, headquartered in Shanghai. Washington does not join, at first.' },
      race: { label: 'Race for the lead', result: 'Data centres in the western deserts, power plants to run them. The army gets the first access.' },
      licence: { label: 'License every model', result: 'Every AI must hold "core socialist values". The censors have never had better tools.' },
    },
  },
  e4_plan16: {
    title: 'The 16th Five-Year Plan',
    text: 'March 2031. The last plan before 2035, the year you promised "basic socialist modernisation". Your chief of staff asks what the final stretch should emphasise.',
    choices: {
      sprint: { label: 'A sprint for growth', result: 'Ambitious targets, cheap credit. The finish line is close.' },
      quality: { label: 'Quality of life', result: 'Clean air, good hospitals, short commutes. The plan reads like a brochure. People like the brochure.' },
      security: { label: 'Security above all', result: 'Stockpiles, self-sufficiency, readiness. The country braces for something.' },
    },
  },
  e4_strongman: {
    title: 'A Rising Star',
    text: 'Secretary Ma reports that a fellow provincial chief has become very popular: his own slogans, his own portraits in offices, his own songs. It is all praise of you, of course.',
    choices: {
      transfer: { label: 'Transfer him to a ministry in Beijing', result: 'A promotion, they call it. His portraits come down in a week.' },
      praise: { label: 'Praise his work', result: 'His province grows fast. So does his following.' },
    },
  },
  e4_moscow: {
    title: 'Trouble in Moscow',
    text: 'A struggle for power has broken out in the Kremlin. Wang Yi says several factions are calling Beijing, each asking for support.',
    choices: {
      incumbents: { label: 'Back the men in power', result: 'You call the incumbents your friends. They remember it.' },
      hedge: { label: 'Talk to everyone', result: 'Your envoys meet every faction. Whoever wins, you were there.' },
      pipeline: { label: 'Ask for a better gas price first', result: 'The new pipeline\'s price is rewritten in your favour. Friendship has limits after all.' },
    },
  },
  e4_korea: {
    title: 'The Yalu',
    text: 'Unrest has broken out in North Korea. Refugees are crossing the Yalu River. General Zhao says troops are ready, and that the Americans are watching from the south.',
    choices: {
      border: { label: 'Seal the border', result: 'Troops line the river. The refugees are sent back.' },
      aid: { label: 'Send food and keep the regime standing', result: 'Grain trains cross the bridge at Dandong. The regime survives, grateful and resentful.' },
      cross: { label: 'Send troops across to restore order', result: 'Your troops secure the north before anyone else can. A buffer, again.', failResult: 'Your troops are caught in the chaos. Seoul and Washington mobilise.' },
    },
  },
  e4_hong_kong_2030s: {
    title: 'Hong Kong\'s Future',
    text: 'Hong Kong\'s banks and lawyers are moving to Singapore. Secretary Ma says the city could still be a financial centre, if it is allowed to be different, or it could merge into the Greater Bay Area.',
    choices: {
      open: { label: 'Let Hong Kong be different again', result: 'Looser rules for foreign firms and the press. Some of the bankers come back.' },
      merge: { label: 'Merge it into the Greater Bay Area', result: 'One bay, one system, in all but name.' },
    },
  },
  e4_fifth_term: {
    title: 'The 22nd Congress',
    text: 'October 2032. You are 79. A fifth term is yours if you want it. Your chief of staff has prepared three speeches, and does not say which one he hopes you will give.',
    choices: {
      fifth: { label: 'A fifth term', result: 'Five more years. The delegates applaud at all the right moments.' },
      emeritus: { label: 'Step back, keep the military commission', result: 'A younger General Secretary. You keep the army, and a seat in every important meeting.' },
      age_norms: { label: 'Restore age limits for everyone else', result: 'The rule of "seven up, eight down" returns. For everyone but you.' },
    },
  },
  e4_slate_22: {
    title: 'The Next Generation',
    text: 'October 2032. Your chief of staff has the list for the new Standing Committee. The cadres born in the 1970s are waiting.',
    choices: {
      young: { label: 'Promote the 1970s generation', result: 'The youngest Standing Committee in forty years. They have never known a China that was poor.' },
      loyalists: { label: 'Keep the people you trust', result: 'Familiar faces, older each year.' },
    },
  },
  e4_review_2035: {
    title: 'Basic Socialist Modernisation',
    text: '2035. The year you promised "basic socialist modernisation". Your speechwriter has to sum up twenty-three years in one speech.',
    choices: {
      declare: { label: 'Declare the goal achieved', result: 'Modernisation is declared achieved. The next goal is 2049.' },
      honest: { label: 'Admit what was not done', result: 'A sober speech. Foreign analysts call it your best.' },
      next_goal: { label: 'Turn to the centenary of the republic', result: '2049: "a great modern socialist country". The work goes on.' },
    },
  },

  // ================================================================== more real events, 2018–2026
  e4_swine_fever: {
    title: 'African Swine Fever',
    text: 'Late 2018. A pig virus with no vaccine is moving from farm to farm, province to province. Half the world\'s pigs live in China, and pork is the price every family watches. Secretary Ma wants a decision before the Spring Festival shopping starts.',
    choices: {
      cull: { label: 'Cull every herd near an outbreak', result: 'Millions of pigs are buried in lime pits. The herd shrinks by about 40 percent, as happened, and pork prices double.' },
      reserves: { label: 'Release frozen pork reserves and import', result: 'The state reserves open and ships arrive from Spain, Brazil and the United States. Prices still rise, but more slowly.' },
      hide: { label: 'Keep the outbreak figures quiet', result: 'Officially the disease is under control. Farmers dump dead pigs in rivers to avoid the inspectors.' },
    },
  },
  e4_brf_2019: {
    title: 'The Second Belt and Road Forum',
    text: 'April 2019. Thirty-seven heads of state are coming to Beijing for the second Belt and Road Forum. Critics abroad call your loans a "debt trap". Wang Yi has two speeches for you.',
    choices: {
      green: { label: 'Promise a "clean, green" Belt and Road', result: 'You promise "zero tolerance for corruption" and greener projects, as happened. European guests nod politely.' },
      grand: { label: 'Announce bigger projects than ever', result: 'Ports, railways and power plants, signed in a single afternoon. The bankers in Beijing look pale.' },
    },
  },
  e4_hk_district: {
    title: 'The District Council Landslide',
    text: 'November 2019. After six months of protest, Hong Kong votes in its district council elections. Turnout is the highest ever, and the pro-democracy camp wins 17 of the 18 councils. Your chief of staff asks what the line is.',
    choices: {
      accept: { label: 'Accept the result and lower the temperature', result: 'Beijing says little. Some protesters go home; the hardliners say you blinked.' },
      blame: { label: 'Blame foreign interference', result: 'The People\'s Daily blames "black hands" from abroad. In Hong Kong, nobody is persuaded either way.' },
    },
  },
  e4_clean_plate: {
    title: 'The Clean Plate Campaign',
    text: 'August 2020. Floods and a pandemic have made food security a worry. Your propaganda chief proposes a national campaign against wasted food, with restaurants told to serve one dish fewer than the number of diners.',
    choices: {
      campaign: { label: 'Call food waste "shocking and distressing"', result: 'Your words lead the news, as happened. Live-stream eating shows are banned, and Wuhan restaurants try "N minus one".' },
      quiet: { label: 'Leave it to the restaurants', result: 'The banquets carry on. So does the waste.' },
    },
  },
  e4_yangtze: {
    title: 'Ten Years Without Fishing',
    text: '2020. The Yangtze river dolphin is gone, and the finless porpoise may follow. Dr Qian proposes a ten-year ban on all fishing in the river, which would end the trade of more than 200,000 fishermen.',
    choices: {
      ban: { label: 'Ban fishing for ten years', result: 'The nets come out of the river, as happened. Fishermen are paid to retrain. Porpoise numbers begin to recover.' },
      partial: { label: 'Close only the spawning grounds', result: 'A compromise that the fishermen like. The fish are not consulted.' },
    },
  },
  e4_vaccines: {
    title: 'Vaccine Diplomacy',
    text: 'Early 2021. Rich countries have bought up the Western vaccines. Sinovac and Sinopharm can make hundreds of millions of doses. A Shanghai firm also has a deal for the German mRNA vaccine, still waiting for approval.',
    choices: {
      donate: { label: 'Donate doses to poorer countries', result: 'Planes of vaccine land in Africa and Southeast Asia with the national flag on every box.' },
      sell: { label: 'Sell them at market prices', result: 'Most doses are sold, as happened. They are a little less effective than the Western ones, and buyers notice.' },
      mrna: { label: 'Approve the foreign mRNA vaccine at home', result: 'The old and frail get the stronger vaccine. Nationalist bloggers say you have no faith in Chinese science.' },
    },
  },
  e4_didi: {
    title: 'Didi Lists in New York',
    text: 'July 2021. The ride-hailing giant Didi has just listed in New York, against the advice of your regulators. It holds the travel data of hundreds of millions of people. The internet regulator wants to act.',
    choices: {
      probe: { label: 'Open a security review', result: 'Two days after the listing, Didi is pulled from app stores, as happened. The company later leaves New York.' },
      allow: { label: 'Let it trade', result: 'Didi\'s shares rise. Every tech firm in China starts planning a foreign listing.' },
    },
  },
  e4_gaming: {
    title: 'Three Hours a Week',
    text: 'August 2021. A state newspaper has called online games "spiritual opium". Regulators propose that children play only one hour a day on Fridays, weekends and holidays.',
    choices: {
      limit: { label: 'Limit children to three hours a week', result: 'The rule takes effect, as happened. Tencent\'s shares fall. Children borrow their grandparents\' ID numbers.' },
      leave: { label: 'Leave it to the parents', result: 'The games continue. So do the parents\' complaints.' },
    },
  },
  e4_power_cuts: {
    title: 'The Lights Go Out',
    text: 'September 2021. Coal is short and provinces are racing to meet their energy targets. Factories in Guangdong and Jiangsu are told to stop work, and homes in the north-east lose power. He Lifeng has two answers.',
    choices: {
      coal: { label: 'Order the mines to dig more coal', result: 'The mines run flat out and the lights come back, as happened. The climate targets slip a little.' },
      ration: { label: 'Keep rationing to meet the targets', result: 'The targets are met. The factories are not happy, and nor are their foreign buyers.' },
    },
  },
  e4_lithuania: {
    title: 'The Taiwanese Office in Vilnius',
    text: 'November 2021. Lithuania lets Taiwan open an office under the name "Taiwanese", not "Taipei". It is a small country, but the rest of Europe is watching how you react.',
    choices: {
      punish: { label: 'Downgrade ties and block its goods', result: 'Lithuanian goods vanish from your customs system, as happened. The EU takes you to the WTO.' },
      ignore: { label: 'Protest and move on', result: 'A sharp statement, then nothing. In Taipei they note how cheap it was.' },
    },
  },
  e4_solomons: {
    title: 'A Pact in the Pacific',
    text: 'April 2022. The Solomon Islands are ready to sign a security agreement with you, 2,000 kilometres from Australia. Canberra and Washington are sending envoys to stop it.',
    choices: {
      sign: { label: 'Sign the security pact', result: 'The pact is signed, as happened. Australia calls it a red line, and US diplomats reopen an embassy in Honiara.' },
      quiet: { label: 'Keep it to policing aid', result: 'A few police trainers and some vehicles. The neighbours relax.' },
    },
  },
  e4_chip_controls: {
    title: 'The October Rules',
    text: 'October 2022. Washington bans the sale of advanced chips and chipmaking tools to China, and bars Americans from working in your chip plants. Lucy Hou has the industry\'s response.',
    choices: {
      big_fund: { label: 'Pour state money into Chinese chips', result: 'A new national chip fund, the largest yet. Engineers at Huawei and SMIC work through the nights.' },
      smuggle: { label: 'Quietly buy through third countries', result: 'Chips arrive through Singapore and Malaysia. Washington tightens the rules a few months later.' },
      accept: { label: 'Make do with older chips', result: 'Factories run on older technology. Your AI labs fall behind for now.' },
    },
  },
  e4_population_peak: {
    title: 'The First Decline',
    text: 'January 2023. The statistics bureau reports that the population fell by 850,000 last year, the first fall since the famine of 1961. Dr Qian asks how to present it.',
    choices: {
      publish: { label: 'Publish the figures plainly', result: 'The numbers are released, as happened. Foreign newspapers write "India overtakes China".' },
      reframe: { label: 'Talk about "population quality" instead', result: 'Commentators speak of a "talent dividend". The maternity wards stay quiet.' },
    },
  },
  e4_spy_law: {
    title: 'The New Counter-Espionage Law',
    text: '2023. A revised counter-espionage law takes a broad view of "national security". Police have already raided the offices of foreign consultancies. Business chambers are asking whether due diligence is now spying.',
    choices: {
      enforce: { label: 'Enforce it strictly', result: 'The law takes effect in July, as happened. Foreign firms cut their research teams and avoid business trips.' },
      reassure: { label: 'Reassure foreign business', result: 'Ministers visit the chambers of commerce. Investment falls a little less.' },
    },
  },
  e4_fukushima: {
    title: 'The Water from Fukushima',
    text: 'August 2023. Japan begins releasing treated water from the Fukushima nuclear plant into the Pacific. The UN nuclear agency has approved it. Your public is alarmed.',
    choices: {
      ban: { label: 'Ban all Japanese seafood', result: 'The ban comes the same day, as happened. Shoppers in Shanghai buy up salt.' },
      monitor: { label: 'Monitor the water and wait', result: 'Your scientists sample the sea. The results are dull, which is good.' },
    },
  },
  e4_brics: {
    title: 'The BRICS Expansion',
    text: 'August 2023, Johannesburg. A long list of countries wants to join BRICS. India and Brazil prefer a small club; you can push for a larger one.',
    choices: {
      expand: { label: 'Push for a big expansion', result: 'Six countries are invited, including Saudi Arabia and Iran, as happened. Argentina later says no thanks.' },
      slow: { label: 'Let it grow slowly', result: 'One or two new members. India is pleased, which is unusual.' },
    },
  },
  e4_bri_10: {
    title: 'Ten Years of the Belt and Road',
    text: 'October 2023. The third Belt and Road Forum marks ten years. Lending has shrunk and some borrowers cannot pay. Wang Yi suggests a new tone.',
    choices: {
      small: { label: 'Promise "small and beautiful" projects', result: 'The slogan changes, as happened: fewer mega-projects, more solar farms and clinics.' },
      grand: { label: 'Announce another wave of mega-projects', result: 'New pledges worth hundreds of billions. The finance ministry asks who will pay.' },
    },
  },
  e4_myanmar_scams: {
    title: 'The Scam Compounds',
    text: 'Late 2023. In northern Myanmar, armed groups run compounds where trafficked Chinese workers are forced to swindle people online. Families at home are desperate, and the crime films are box-office hits.',
    choices: {
      crackdown: { label: 'Press Myanmar\'s rulers and the militias', result: 'Tens of thousands of suspects are handed over at the border, as happened. Some of the compounds move to Cambodia.' },
      tolerate: { label: 'Leave it to Myanmar', result: 'The phone calls keep coming. Victims\' families march outside police stations.' },
    },
  },
  e4_ev_tariffs: {
    title: 'Electric Cars and Brandy',
    text: '2024. The European Union is putting tariffs of up to 35 percent on Chinese electric cars. He Lifeng has three ways to answer.',
    choices: {
      brandy: { label: 'Hit French brandy and EU pork', result: 'Cognac makers are on the evening news in France, as happened. Paris begins to argue with Berlin.' },
      factories: { label: 'Build the cars in Europe instead', result: 'BYD opens factories in Hungary and Turkey. The tariffs stop mattering much.' },
      price_floor: { label: 'Offer a minimum price deal', result: 'Months of talks in Brussels about a price floor. The cars still sell.' },
    },
  },
  e4_tiktok: {
    title: 'Sell TikTok or Be Banned',
    text: '2024. The US Congress has passed a law: TikTok\'s Chinese owner must sell the app or it will be banned in America. Its recommendation algorithm is Chinese, and export rules say it cannot leave without your permission.',
    choices: {
      refuse: { label: 'Refuse to let the algorithm go', result: 'You say no forced sale, as happened. The deadline comes and goes; Washington keeps delaying.' },
      sell: { label: 'Allow a sale to American buyers', result: 'TikTok gets new American owners. Your hawks say you sold the crown jewel.' },
    },
  },
  e4_gaza: {
    title: 'The Palestinian Factions in Beijing',
    text: '2024. The war in Gaza goes on. Wang Yi could invite the rival Palestinian factions, Hamas and Fatah among them, to Beijing to sign a unity statement.',
    choices: {
      host: { label: 'Host the factions', result: 'Fourteen factions sign the "Beijing Declaration", as happened. It changes little in Gaza, and a lot in your headlines.' },
      stay_out: { label: 'Stay out of it', result: 'Statements of concern, issued on schedule.' },
    },
  },
  e4_low_altitude: {
    title: 'The Low-Altitude Economy',
    text: '2024. Drone deliveries, flying taxis and air shows: the "low-altitude economy" is in the Government Work Report for the first time. Lucy Hou wants the sky opened up.',
    choices: {
      boost: { label: 'Open the airspace to drones and air taxis', result: 'Shenzhen fills with delivery drones. Cities compete for flying-car factories.' },
      regulate: { label: 'Keep tight control of the sky', result: 'Every flight needs a permit. The air force is pleased.' },
    },
  },
  e4_kashmir: {
    title: 'Chinese Jets over Kashmir',
    text: 'May 2025. India and Pakistan fight a short air war. Pakistan says its Chinese-built J-10C fighters shot down Indian jets. Arms buyers around the world are paying attention.',
    choices: {
      showcase: { label: 'Promote your jets to new buyers', result: 'Shares in Chinese arms makers jump. Indonesia and Egypt ask for brochures.' },
      mediate: { label: 'Call for restraint and offer to mediate', result: 'You speak to both capitals. India does not forget whose jets they were.' },
    },
  },
  e4_sco_tianjin: {
    title: 'The Summit in Tianjin',
    text: 'August 2025. The Shanghai Cooperation Organisation meets in Tianjin. Putin is coming, and so is India\'s Prime Minister Modi, on his first visit in seven years. American tariffs have pushed Delhi closer.',
    choices: {
      india: { label: 'Make Modi the guest of honour', result: 'Warm photos with Modi, as happened. Direct flights resume. The border is quiet, for now.' },
      bloc: { label: 'Stage a show of unity against the West', result: 'You stand with Putin and Kim Jong Un a few days later. Western papers call it an "axis".' },
    },
  },
  e4_childcare_subsidy: {
    title: 'Paying for Babies',
    text: 'July 2025. Births keep falling. Aunt Zhang proposes the first national cash payment for families: 3,600 yuan a year for each child under three.',
    choices: {
      subsidy: { label: 'Pay the childcare subsidy', result: 'The payments begin, as happened. It covers a few months of nappies; it is a start.' },
      skip: { label: 'Leave it to the provinces', result: 'A few rich cities pay something. The national birth rate does not move.' },
    },
  },
  e4_nexperia: {
    title: 'The Nexperia Seizure',
    text: 'October 2025. The Dutch government takes control of Nexperia, a chipmaker owned by a Chinese firm. Its Chinese factory packs the basic chips that Europe\'s car makers depend on.',
    choices: {
      block: { label: 'Block chip exports from the Chinese plant', result: 'European car lines slow within weeks, as happened. The Dutch soon suspend their order.' },
      negotiate: { label: 'Negotiate quietly with The Hague', result: 'Talks behind closed doors. The car makers never learn how close they came.' },
    },
  },

  // ================================================================== repeatable cards, 2018–2035
  e4_rpt_viral_official: {
    title: 'A Viral Video',
    text: 'A video of a county official shouting at a grieving family has gone viral. Three hundred million views since breakfast. Director Bai asks what to do with it.',
    choices: {
      sack: { label: 'Sack the official', result: 'He is gone by lunchtime. Netizens cheer; other officials learn to smile at cameras.' },
      censor: { label: 'Delete the video', result: 'The video disappears. Screenshots of the deletion go viral instead.' },
      defend: { label: 'Back the official', result: 'You stand by the cadre. Every county chief is grateful; nobody else is.' },
    },
  },
  e4_rpt_megaproject: {
    title: 'The Empty New City',
    text: 'A province wants to celebrate its new district: towers, a museum and a high-speed station. Drone footage shows almost nobody living there.',
    choices: {
      audit: { label: 'Send in the auditors', result: 'The audit finds the money went into land, and some of it into officials\' pockets.' },
      praise: { label: 'Praise it as the future', result: 'The ribbon is cut. The museum has more staff than visitors.' },
    },
  },
  e4_rpt_food_scare: {
    title: 'A Food Scare',
    text: 'Inspectors have found something nasty in a popular brand: fake honey, cooking oil from drains, or meat that is not what it says. The story is spreading on WeChat.',
    choices: {
      recall: { label: 'Recall it and prosecute', result: 'The shelves are cleared and the bosses arrested. Trust in the label rises a little.' },
      hush: { label: 'Keep it out of the news', result: 'The story is deleted. The product is still on the shelves.' },
    },
  },
  e4_rpt_celebrity: {
    title: 'A Star Falls',
    text: 'A famous actor has been caught evading taxes, or worse. Fans are fighting online, and the tax bureau wants to make an example.',
    choices: {
      fine: { label: 'Fine them heavily', result: 'A fine with eight zeros. Other stars quietly pay their back taxes.' },
      erase: { label: 'Erase them from public life', result: 'Their films vanish from streaming sites and their faces are blurred in reruns.' },
      forgive: { label: 'Let them apologise and carry on', result: 'A tearful apology video. The fans forgive faster than the public.' },
    },
  },
  e4_rpt_journalist: {
    title: 'A Foreign Correspondent\'s Visa',
    text: 'A foreign correspondent who wrote critical stories has applied to renew a press card. The ambassador warns that expelling reporters is noticed abroad.',
    choices: {
      renew: { label: 'Renew the visa', result: 'The reporter stays. The stories keep coming, and some are fair.' },
      expel: { label: 'Refuse it', result: 'Another correspondent leaves Beijing. Their paper now covers China from Taipei.' },
    },
  },
  e4_rpt_graduate: {
    title: 'A Graduation Speech',
    text: 'A Chinese student\'s graduation speech at an American university praises "the fresh air of free speech". Nationalist bloggers are furious.',
    choices: {
      ignore: { label: 'Ignore it', result: 'The storm passes in three days. She is quietly grateful.' },
      denounce: { label: 'Let the state media denounce it', result: 'The Global Times is outraged. Her parents ask her not to come home for a while.' },
    },
  },

  // ================================================================== more fiction, 2027–2035
  e4_digital_yuan: {
    title: 'The Digital Yuan',
    text: 'The central bank\'s digital yuan works, but few people use it. Pan Gongsheng has three ideas for it.',
    choices: {
      cross_border: { label: 'Use it for trade outside the dollar', result: 'Oil from the Gulf and copper from Africa are paid in digital yuan. Washington starts to pay attention.' },
      domestic: { label: 'Make it the only way to pay wages', result: 'Every payment is now visible to the state. People keep cash under the bed.' },
      cash: { label: 'Keep cash as well', result: 'Banknotes stay legal. The pilot continues, slowly.' },
    },
  },
  e4_water: {
    title: 'Water for the North',
    text: 'The north is running out of water. Engineers propose a new canal from the Tibetan rivers, which also flow into India, Bangladesh and Southeast Asia.',
    choices: {
      build: { label: 'Build the western canal', result: 'The diggers move in. Delhi and Dhaka protest; downstream, the rivers fall.' },
      save: { label: 'Price water and save it', result: 'Water bills rise in Beijing. Farmers in Hebei switch crops, grudgingly.' },
    },
  },
  e4_heatwave: {
    title: 'The Great Heat',
    text: 'The red phone rings. Temperatures above 45°C for two weeks. The old are dying in their flats, and the power grid is near collapse.',
    choices: {
      cooling: { label: 'Open cooling centres and cut factory power', result: 'Gyms and metro stations become shelters. Factories close, and the old survive.' },
      coal: { label: 'Burn more coal and keep everything running', result: 'Every coal plant runs. Your climate pledges catch fire as well.' },
      blame: { label: 'Keep the death toll quiet', result: 'The official toll is small. The crematoriums are not.' },
    },
  },
  e4_arctic: {
    title: 'The Polar Silk Road',
    text: 'The Arctic ice is melting, and a shipping route over Russia is opening up. Admiral Shen wants icebreakers and ports, and Moscow is wary.',
    choices: {
      invest: { label: 'Build icebreakers and Arctic ports', result: 'Your ships reach Rotterdam ten days faster. NATO adds the Arctic to its agenda.' },
      wait: { label: 'Wait and watch', result: 'Russia keeps the route to itself, for now.' },
    },
  },
  e4_lying_flat: {
    title: 'Lying Flat',
    text: 'Young people are "lying flat": no house, no marriage, no overtime. A tuanpai think tank suggests a four-day week. Others want a patriotic labour campaign.',
    choices: {
      four_days: { label: 'Trial a four-day week', result: 'Shenzhen tries it first. Productivity barely falls; birth rates barely rise.' },
      patriotic: { label: 'Launch a "strive for the nation" campaign', result: 'Slogans on every metro screen. The young scroll past them.' },
    },
  },
  e4_cotton: {
    title: 'The Cotton Audits',
    text: 'European laws now ban goods made with forced labour. Xinjiang cotton is in a third of your textiles. The ambassador says buyers want independent audits.',
    choices: {
      audits: { label: 'Allow independent audits', result: 'Auditors visit the fields. Some of what they find is not reported.' },
      deny: { label: 'Refuse and call it slander', result: 'European buyers switch to Bangladesh. Your textile exports fall.' },
    },
  },
  e4_himalaya: {
    title: 'Trouble on the Roof of the World',
    text: 'Indian patrols are building roads near the disputed line again. General Zhao wants more troops in Ladakh before the passes close.',
    choices: {
      hold: { label: 'Reinforce the line', result: 'Two more divisions spend the winter at 5,000 metres. India does the same.' },
      talks: { label: 'Open new border talks', result: 'The commanders meet at a border post. A buffer zone is agreed, for now.' },
    },
  },
  e4_atlantic_base: {
    title: 'A Base on the Atlantic',
    text: 'A West African government offers you a naval base on the Atlantic coast. It would be your first navy port on that ocean. Washington would treat it as a provocation.',
    choices: {
      build: { label: 'Build the base', result: 'Your sailors arrive. The US Navy sends a carrier to the same coast.' },
      no: { label: 'Turn it down', result: 'A commercial port instead. The admirals sulk.' },
    },
  },
  e4_vatican: {
    title: 'The Bishops Agreement',
    text: 'The agreement with the Vatican on choosing bishops is up for renewal again. A new Pope wants more say. Your religious affairs officials want less.',
    choices: {
      renew: { label: 'Renew the agreement', result: 'Rome and Beijing sign again. Catholics in China are told to love both their country and their church.' },
      sinicize: { label: 'Appoint bishops without Rome', result: 'Beijing names its own bishops. The Pope expresses "great sorrow".' },
    },
  },
  e4_olympic_bid: {
    title: 'Another Olympic Bid',
    text: 'Shanghai wants to bid for the Summer Olympics. It would be your third Games in a generation. Director Bai likes the idea; the finance ministry does not.',
    choices: {
      bid: { label: 'Back the bid', result: 'The bid goes in with a parade on the Bund. The IOC is delighted to have a willing city.' },
      pass: { label: 'Let someone else host', result: 'No Games. The money stays in the budget.' },
    },
  },
  e4_treasuries: {
    title: 'The Dollar Pile',
    text: 'You still hold hundreds of billions in US government bonds. After the sanctions on Russia, your hawks fear they could be frozen. Pan Gongsheng has options.',
    choices: {
      sell: { label: 'Sell US bonds openly', result: 'The sale moves markets. US interest rates rise and so does the temperature in Washington.' },
      gold: { label: 'Buy gold quietly instead', result: 'The central bank buys gold every month. The price climbs; nobody admits why.' },
      hold: { label: 'Hold the bonds', result: 'The dollar pile stays. Your bankers sleep, your hawks do not.' },
    },
  },
  e4_new_virus: {
    title: 'A New Virus',
    text: 'A new respiratory virus is spreading in Southeast Asia. Dr Qian says it is not yet in China. Everyone in the room remembers 2020.',
    choices: {
      borders: { label: 'Close the southern borders', result: 'Trucks queue for kilometres at the border. The virus arrives anyway, but later.' },
      help: { label: 'Send doctors and share the data', result: 'Your teams are in Hanoi within days. The world says you have learned.' },
    },
  },
  e4_lunar_base: {
    title: 'A Base on the Moon',
    text: 'Your astronauts have walked on the Moon. General Zhao now proposes a permanent research station at the south pole, with Russia as a junior partner.',
    choices: {
      fund: { label: 'Fund the lunar base', result: 'The first modules launch. Children draw red flags on the Moon.' },
      pause: { label: 'Pause after the landing', result: 'The rockets wait. The Americans do not.' },
    },
  },
  e4_taiwan_business: {
    title: 'The Taiwanese Businessmen',
    text: 'Lin Ruoxi of the Taiwan Affairs Office reports that Taiwanese firms on the mainland are worried. Some want tax breaks to stay; others are leaving for Vietnam.',
    choices: {
      woo: { label: 'Give them tax breaks and welcome them', result: 'Factories stay in Kunshan. Some of their owners start to vote differently.' },
      squeeze: { label: 'Squeeze those who back independence', result: 'Fines for firms that fund the "separatists". The rest keep their heads down.' },
    },
  },
  e4_succession_talk: {
    title: 'Who Comes Next?',
    text: 'Your chief of staff has heard the question asked in three provinces this month: who comes after you? The elders want an answer.',
    choices: {
      name: { label: 'Hint at a successor', result: 'A name appears in the People\'s Daily, next to yours. The markets relax.' },
      silence: { label: 'Say nothing', result: 'The question is asked more quietly. It does not go away.' },
    },
  },
  e4_desert_solar: {
    title: 'Solar in the Desert',
    text: 'Gansu and Inner Mongolia want to cover the desert in solar panels and run power lines to the coast. Dr Qian says it could replace dozens of coal plants.',
    choices: {
      build: { label: 'Build the desert solar belt', result: 'Panels stretch to the horizon. The coal provinces ask what is in it for them.' },
      slow: { label: 'Go slowly', result: 'The coal plants keep running. The panels go to export instead.' },
    },
  },

  e4_elder_care: {
    title: 'Three Hundred Million Pensioners',
    text: 'One Chinese in four is now over sixty. Aunt Zhang says the care homes are full and the children are far away in the cities.',
    choices: {
      care_homes: { label: 'Build state care homes in every county', result: 'Care homes open across the country. Nurses become the fastest-growing job.' },
      family_duty: { label: 'Make children responsible by law', result: 'Children must visit their parents "often", says the law. The trains are full at weekends.' },
    },
  },
  e4_retirement_age: {
    title: 'Working Longer',
    text: 'The pension fund is running short. He Lifeng proposes raising the retirement age again, this time to sixty-five for men and sixty for women.',
    choices: {
      raise: { label: 'Raise the retirement age', result: 'The change passes. Grandparents who looked after the children are now still at work.' },
      keep: { label: 'Keep the current ages', result: 'Retirees are relieved. The finance ministry tops up the fund again.' },
    },
  },
  e4_ai_jobs: {
    title: 'The Machines Take the Desks',
    text: 'AI systems now do the work of clerks, translators and junior programmers. Lucy Hou reports that graduate unemployment has hit a new high.',
    choices: {
      basic_income: { label: 'Pilot a basic income for the young', result: 'Three cities pay a monthly stipend. Some use it to start firms; some to play games.' },
      retrain: { label: 'Retrain them for factories and care work', result: 'Training centres fill up. Not everyone wants to be a care worker.' },
    },
  },
  e4_rare_earths: {
    title: 'The Rare Earth Lever',
    text: 'You still refine most of the world\'s rare earths. Washington has new sanctions on your chipmakers. He Lifeng asks whether to use the lever again.',
    choices: {
      cut: { label: 'Cut exports to the West', result: 'Car and missile factories in America slow down. The West pays for new mines in Australia and Africa.' },
      sell: { label: 'Keep selling and stay the supplier', result: 'The magnets keep flowing. Your customers stay dependent, which is its own lever.' },
    },
  },
  e4_hk_2047: {
    title: 'After 2047',
    text: '"One country, two systems" was promised for fifty years, until 2047. Banks in Hong Kong are already writing contracts that run past that date. They want to know the rules.',
    choices: {
      extend: { label: 'Promise the system will continue', result: 'Bank shares rise. The promise is vaguer than the bankers would like.' },
      absorb: { label: 'Plan a gradual merger into Guangdong', result: 'Hong Kong becomes part of the Greater Bay plan in all but name. Some firms move to Singapore.' },
    },
  },
  e4_un_chief: {
    title: 'A Secretary-General from Asia?',
    text: 'The next UN Secretary-General will be chosen soon. Wang Yi says a Chinese candidate could win African and Asian votes. Washington would probably veto.',
    choices: {
      run: { label: 'Put forward a Chinese candidate', result: 'The campaign is noisy. Even if it fails, the Global South notices who asked.' },
      back_other: { label: 'Back a candidate from the South', result: 'You back a friend from Africa. Everyone owes you a little.' },
    },
  },
  e4_megaflood: {
    title: 'The Great Flood',
    text: 'The red phone. Weeks of rain on the Yangtze. The Three Gorges Dam is near its limit, and Wuhan is below the waterline.',
    choices: {
      divert: { label: 'Flood the farmland to save the cities', result: 'The dykes are opened upstream. Farmers lose everything; Wuhan stays dry.' },
      evacuate: { label: 'Evacuate millions and protect everyone', result: 'Soldiers move whole counties to higher ground. The cost is huge; the toll is small.' },
    },
  },
  e4_empty_towers: {
    title: 'The Empty Towers',
    text: 'Tens of millions of flats stand empty, many never finished. Secretary Ma says some will fall down on their own if nothing is done.',
    choices: {
      demolish: { label: 'Demolish the worst of them', result: 'Towers are blown up on live television. Developers watch nervously.' },
      social_housing: { label: 'Finish them as cheap public housing', result: 'Young families move in at low rents. Private landlords complain.' },
    },
  },
  e4_single_parents: {
    title: 'Children Outside Marriage',
    text: 'Aunt Zhang proposes that unmarried mothers get the same birth registration and benefits as married ones. Some delegates think it would undermine the family.',
    choices: {
      allow: { label: 'Give them equal rights', result: 'The law changes. A few more children are born, and a lot of paperwork disappears.' },
      traditional: { label: 'Keep benefits for married couples', result: 'The family stays traditional on paper. The birth rate stays low in fact.' },
    },
  },

  e4_ocean_fleet: {
    title: 'Fish for 1.4 Billion',
    text: 'Coastal waters are fished out. Your distant-water fleets are being chased off from Argentina to West Africa. Secretary Ma has two plans.',
    choices: {
      farms: { label: 'Build giant offshore fish farms', result: 'Steel cages the size of stadiums go out into the Yellow Sea. The fleets come home.' },
      fleets: { label: 'Send the fleets further, with coastguard escorts', result: 'More fish, more incidents. Coastal states start arresting crews.' },
    },
  },
  e4_mars_samples: {
    title: 'Rocks from Mars',
    text: 'Your probe has brought rocks back from Mars, years ahead of the Americans. Dr Qian asks whether to share them with foreign scientists.',
    choices: {
      share: { label: 'Share samples with foreign labs', result: 'Scientists from forty countries apply. NASA asks too, awkwardly.' },
      keep: { label: 'Keep them for Chinese scientists', result: 'Chinese papers fill the journals. The rocks go on show in Beijing.' },
    },
  },

  // ================================================================== yearly meetings, 2023–2035
  e4_two_sessions_late: {
    title: 'The Two Sessions',
    text: 'March in Beijing: the National People\'s Congress and its advisory twin gather in the Great Hall. The Premier must announce this year\'s growth target in the Government Work Report, now in a slower, older economy.',
    choices: {
      ambitious: { label: 'Set an ambitious target', result: 'A round "around 5 percent". Provinces quietly add a point to their own.' },
      realistic: { label: 'Set a lower, realistic target', result: 'Economists approve. Provincial chiefs worry about their promotions.' },
    },
  },
  e4_cewc_late: {
    title: 'Central Economic Work Conference',
    text: 'December. The Party\'s top economic meeting sets the tone for next year. Vice Premier He Lifeng has three keynotes ready.',
    choices: {
      stability: { label: '"Seek progress while maintaining stability"', result: 'The phrase leads every newspaper, again.' },
      market: { label: 'Deepen market reform', result: 'Private firms are encouraged. State-firm bosses ask for clarification.' },
      stimulus: { label: 'Another round of stimulus', result: 'Local governments break ground on everything. The debt grows.' },
    },
  },
};
