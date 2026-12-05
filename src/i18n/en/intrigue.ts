// English text for the rumor mill and elite intrigue (src/content/intrigue.ts).
// Every cadre with a secret here is fictional. The two cards on real, public events (ig_v_hu_exit,
// ig_v_ministers_2023) are labelled unverified gossip and never say what "really" happened.
import type { EventText } from '../../engine/types';

export const intrigueEvents: Record<string, EventText> = {
  // ================================================================== the rumor mill (小道消息)
  ig_r_villa: {
    title: 'A Villa in Vancouver',
    text: 'The story is everywhere at dinners in Beijing: Qiu Dehai, vice-mayor of a coastal city and a reliable man of the Shanghai network, owns a seaside villa in Vancouver under his sister-in-law\'s name. Nobody has seen the deeds. Everybody has seen the photographs, or says so.',
    choices: {
      probe: { label: 'Have the inspectors dig quietly', result: 'Two inspectors book flights to Canada as tourists.' },
      bury: { label: 'Deny it and delete the posts', result: 'The posts vanish. The dinner conversations do not.' },
      ignore: { label: 'Let it blow over', result: 'Gossip is cheap. You have more important things on the agenda.' },
      strike: { label: 'Leak it to the People\'s Daily yourself', result: 'Qiu\'s name appears in a front-page editorial on "naked officials".' },
    },
  },
  ig_r_salon: {
    title: 'The Reading Salon',
    text: 'Every second Thursday, a dozen Youth League alumni meet at a teahouse near the Central Party School. Officially they read classics. Your chief of staff hears they are drafting an "alternative" Five-Year Plan, with a chapter on term limits.',
    choices: {
      probe: { label: 'Send someone to join the salon', result: 'A young researcher discovers a sudden love of the classics.' },
      bury: { label: 'Tell them, kindly, to read at home', result: 'The teahouse closes for renovation. Indefinitely.' },
      ignore: { label: 'Let them read', result: 'A book club is a book club, until it is not.' },
      strike: { label: 'Call it factionalism in a Politburo circular', result: 'The circular uses the word "cliques" four times. Everyone knows which one.' },
    },
  },
  ig_r_toast: {
    title: 'A Toast to the Next Chairman',
    text: 'At a red-family banquet, Lu Zhiyuan, grandson of a founding general, is said to have raised his glass "to the next chairman". The name he gave was not yours. Three guests report it. Their stories do not quite match.',
    choices: {
      probe: { label: 'Ask for the guest list and the waiters', result: 'The inspectors interview the kitchen staff. Kitchen staff hear everything.' },
      bury: { label: 'Let it be known you are not offended', result: 'You laugh it off at the next Politburo meeting. Several people laugh a little too long.' },
      ignore: { label: 'Banquets are banquets', result: 'Wine talks. You have heard worse at weddings.' },
      strike: { label: 'Have Lu removed from his post', result: 'Lu Zhiyuan is "transferred to other duties". His grandfather\'s old comrades take note.' },
    },
  },
  ig_r_wiretap: {
    title: 'Ears in the Walls',
    text: 'A rumor from inside the security apparatus: Kang Lifu, a deputy minister of public security, keeps recordings of Standing Committee members\' phone calls. Yours among them. It would not be the first time a security chief listened to his betters.',
    choices: {
      probe: { label: 'Have the phones swept, quietly', result: 'Technicians from the guard bureau arrive at midnight with suitcases.' },
      bury: { label: 'Say it is enemy disinformation', result: 'The Ministry of Public Security issues a firm statement. Kang signs it himself.' },
      ignore: { label: 'Assume everyone is listening anyway', result: 'You simply start saying less on the phone.' },
      strike: { label: 'Detain Kang and take over the legal commission', result: 'Kang is detained at an airport. Your man moves into the political-legal commission.' },
    },
  },
  ig_r_ranks: {
    title: 'The Price of a Star',
    text: 'Officers whisper that Lt. Gen. Wei Baoshan of the logistics department sells promotions. A colonel\'s rank is said to cost two million yuan, a general\'s star ten. Some say there is a price list. Some say the list is a forgery made to ruin him.',
    choices: {
      probe: { label: 'Send the army\'s own inspectors', result: 'Military discipline teams start counting the cash in officers\' basements.' },
      bury: { label: 'Keep it inside the army', result: 'The Central Military Commission thanks you for your trust. Wei sends flowers.' },
      ignore: { label: 'Every army has its gossip', result: 'The rumor stays in the barracks. For now.' },
      strike: { label: 'Arrest Wei in front of the troops', result: 'Wei is taken from a meeting in handcuffs. Training stops for a week of "study".' },
    },
  },
  ig_r_tigerlist: {
    title: 'The List of Ten Tigers',
    text: 'A list is passed from phone to phone: the "next ten tigers" your discipline inspectors will catch. Seven of the names are Shanghai men. Some officials on it are already selling their flats. Nobody knows who wrote it.',
    choices: {
      probe: { label: 'Find out who wrote the list', result: 'The inspectors trace the first forward to a phone in Beijing.' },
      bury: { label: 'Call it a fabrication and calm the markets', result: 'A Xinhua commentary condemns "rumor-mongers". Property prices in Shanghai recover.' },
      ignore: { label: 'Let them sweat', result: 'Fear is a useful tool. It is also contagious.' },
      strike: { label: 'Open a case on the first name', result: 'The first name on the list is detained. The other nine stop sleeping.' },
    },
  },
  ig_r_heirdeal: {
    title: 'Jobs in the Next Administration',
    text: 'Lu Mingxuan, a princeling vice-minister, is said to promise jobs "in the next administration" to provincial cadres. In return they pledge their votes at the coming Central Committee plenum. If it is true, someone is already planning for life after you.',
    choices: {
      probe: { label: 'Have the inspectors talk to the cadres', result: 'Provincial cadres are invited to Beijing for "study sessions".' },
      bury: { label: 'Leave it alone, publicly', result: 'You show no concern. Lu shows a great deal.' },
      ignore: { label: 'Ignore it', result: 'Promises are cheap. You are the one who hands out jobs.' },
      strike: { label: 'Dismiss Lu for "organisational indiscipline"', result: 'Lu is out. The provincial cadres who met him develop amnesia.' },
    },
  },
  ig_r_parade: {
    title: 'Trucks Before the Parade',
    text: 'Overseas Chinese websites claim that armed police units moved toward Beijing the night before last month\'s parade, on orders from their deputy commissar, Shi Yong, without your knowledge. The sites are known for inventing things. They are also sometimes right.',
    choices: {
      probe: { label: 'Check the unit logs yourself', result: 'You ask for the logbooks of every unit within two hundred kilometres.' },
      bury: { label: 'Have the sites blocked and the rumor denied', result: 'The sites go dark. The People\'s Armed Police reaffirms its absolute loyalty.' },
      ignore: { label: 'Laugh it off', result: 'Coup rumors are a Beijing tradition. Like duck.' },
      strike: { label: 'Remove Shi Yong anyway', result: 'Shi Yong is retired with honours, and a guard on his door.' },
    },
  },

  // ================================================================== disappearing officials
  ig_v_minister: {
    title: 'The Vice-Minister Goes Quiet',
    text: 'Vice-Minister of Commerce Hua Zhen has missed three meetings and a trade delegation. His biography has disappeared from the ministry website. Foreign diplomats ask where he is. Your officials say he is "on leave". Is he ill, under investigation, or hiding from someone?',
    choices: {
      probe: { label: 'Find out where he is, first', result: 'The inspectors have a quiet word with the vice-minister\'s driver.' },
      replace: { label: 'Replace him without a word', result: 'A new name appears on the website. The old one is never mentioned again.' },
      purge: { label: 'Announce an investigation', result: 'The commission announces "serious violations of discipline". Hua is not heard from again.' },
      reinstate: { label: 'Bring him back to work', result: 'Hua Zhen reappears at a trade fair, a little thinner, smiling for the cameras.' },
    },
  },
  ig_v_general: {
    title: 'The Missing Base Commander',
    text: 'Maj. Gen. Peng Dalu, who commands a missile base in the northwest, has not been seen for six weeks. His deputy signs his orders. Officers say he was taken away at night. Others say he simply had surgery.',
    choices: {
      probe: { label: 'Ask the CMC for his file', result: 'The file arrives, thinner than you expected.' },
      replace: { label: 'Appoint a new commander quietly', result: 'A new commander arrives. The officers stop asking out loud.' },
      purge: { label: 'Announce his expulsion from the Party', result: 'The army newspaper publishes a stern editorial. The base holds a "study session".' },
      reinstate: { label: 'Send him back to his base', result: 'Peng returns, gives a speech on loyalty and does not mention where he was.' },
    },
  },
  ig_v_banker: {
    title: 'The Banker Who Missed a Board Meeting',
    text: 'Song Wenyu, deputy governor of a big state bank and a Youth League graduate, has missed two board meetings. The bank\'s shares fall four percent. Hong Kong papers say he was taken in for questioning. The bank says he is "cooperating with an inquiry", which could mean anything.',
    choices: {
      probe: { label: 'Ask what the inquiry is really about', result: 'You request a briefing from the discipline commission.' },
      replace: { label: 'Name a successor and steady the markets', result: 'The new deputy governor talks about stability. Shares recover.' },
      purge: { label: 'Make an example of him', result: 'A televised confession follows. The markets wobble.' },
      reinstate: { label: 'Have him chair the next meeting', result: 'Song chairs the meeting. He looks tired, and very grateful.' },
    },
  },
  ig_v_hu_exit: {
    title: 'The Video from the Closing Session',
    text: 'October 2022. At the closing session of the 20th Party Congress, cameras catch your predecessor Hu Jintao being led from his seat beside you and out of the hall. Xinhua says he was unwell. Overseas sites are full of other theories. None of them can be checked, and none of it is settled here.',
    choices: {
      unwell: { label: 'Let Xinhua\'s explanation stand', result: 'One line in English on Twitter, as happened: he was not feeling well. Nothing in Chinese.' },
      scrub: { label: 'Scrub every clip of it from the internet', result: 'Searches for "Hu Jintao" return nothing for weeks. Abroad, the clip has millions of views.' },
      visit_hu: { label: 'Let it be known you visited him', result: 'A photo of a courteous visit circulates. The elders appreciate the gesture.' },
    },
  },
  ig_v_ministers_2023: {
    title: 'Two Empty Chairs',
    text: 'Summer 2023. Your foreign minister, Qin Gang, has not appeared in public for a month. In July he is replaced. In August the defence minister, Li Shangfu, stops appearing too, and in October he is removed. No reason is given for either. Foreign newspapers fill the silence with unverified stories.',
    choices: {
      say_nothing: { label: 'Explain nothing', result: 'The spokesperson says "I have no information to offer", as happened, many times.' },
      health_reasons: { label: 'Cite health reasons', result: 'Nobody abroad believes it. Nobody at home asks.' },
      brief_envoys: { label: 'Brief key ambassadors privately', result: 'A few capitals are told that the posts are filled and the line has not changed.' },
    },
  },

  // ================================================================== elder politics
  ig_e_eulogy: {
    title: 'The Eulogy',
    text: 'Comrade Tian Shouyi, a retired vice premier, has died at 94. His family wants the official eulogy to call him a "great proletarian revolutionary" and to praise his reforms by name. The elders will read every word of it. So will everyone else.',
    choices: {
      full_title: { label: 'Give him the full title', result: 'The eulogy is generous. Retired cadres at the funeral nod approvingly.' },
      standard: { label: 'Use the standard wording', result: '"An outstanding Party member." The family is polite. The elders count the adjectives.' },
      yourself: { label: 'Attend and bow three times', result: 'You stand at the head of the mourners. The photo makes every paper.' },
    },
  },
  ig_e_memoir: {
    title: 'The Memoir',
    text: 'Comrade Yan Lizhi, a retired vice premier, has finished his memoirs. One chapter, gently, warns against "one person having the final say". A Hong Kong publisher has already asked for the manuscript.',
    choices: {
      edit: { label: 'Send editors to help him revise', result: 'The chapter is "improved". Yan agrees, with a tight smile.' },
      publish: { label: 'Let it be published as written', result: 'The book sells out in a week. Retired cadres send each other copies.' },
      block: { label: 'Seize the manuscript', result: 'The manuscript is "lost" in the post. Yan\'s grandson owns a scanner.' },
    },
  },
  ig_e_birthday: {
    title: 'A Hundredth Birthday',
    text: 'Madam Hong, widow of the founding general Lu Tianhe, turns one hundred. The whole red aristocracy will be at the banquet. An invitation in gold ink sits on your desk.',
    choices: {
      attend: { label: 'Go, and give a toast', result: 'You toast the old revolution. Three retired Standing Committee members shake your hand.' },
      flowers: { label: 'Send flowers and a letter', result: 'The flowers are lovely. The empty seat is noticed.' },
      deputy: { label: 'Send a deputy', result: 'Your deputy is seated near the kitchen. The message is received in both directions.' },
    },
  },
  ig_e_hospital: {
    title: 'A Bedside Request',
    text: 'Comrade Fang Zhengyuan, 91, a former vice chairman of the National People\'s Congress, is in hospital and asks to see you. His aide hints at what he wants: a provincial governorship for his son.',
    choices: {
      promote_son: { label: 'Visit, and promise the son a post', result: 'The son becomes a governor. The old man sleeps well. The Youth League men grumble.' },
      visit: { label: 'Visit, and promise nothing', result: 'You hold his hand and talk about the old days. He understands.' },
      decline: { label: 'Send fruit and regrets', result: 'The fruit is good. The old man tells his visitors about it at length.' },
    },
  },
  ig_e_word: {
    title: 'Word from the Seaside',
    text: 'An aide drives up from the coast with a message from three retired Standing Committee members. They do not write it down. They suggest that the discipline campaign has "gone far enough", and that the Party needs "stability and unity".',
    choices: {
      heed: { label: 'Slow the campaign down', result: 'The inspectors are told to finish current cases and open few new ones.' },
      refuse: { label: 'Send word back: the campaign goes on', result: 'Your reply is shorter than their message.' },
      split: { label: 'Offer them something else', result: 'A few of their protégés get good posts. The campaign continues, a little more quietly.' },
    },
  },
  ig_e_ultimatum: {
    title: 'The Elders Close Ranks',
    text: 'For years you could ignore the elders. Not any more. A dozen retired leaders have signed a joint request for an enlarged Politburo meeting "to review the Party\'s direction". They have spoken to the army. The army has not said no.',
    choices: {
      concede: { label: 'Hold the meeting and make concessions', result: 'You give up two posts and a policy. The elders go back to the beach.' },
      face_down: { label: 'Refuse, and remind them who holds the files', result: 'The request is withdrawn. Nobody forgets that you were asked.' },
      buy_off: { label: 'Visit each signatory, with gifts', result: 'A long, expensive week of courtesy calls. The signatures come off, one by one.' },
    },
  },

  // ================================================================== princeling feuds and red-family scandals
  ig_p_crash: {
    title: 'A Ferrari at Three in the Morning',
    text: 'Lu Haoran, 23, grandson of the founding general Lu Tianhe, has crashed a Ferrari on Beijing\'s Fourth Ring Road at three in the morning. Two young women in the car are badly hurt. A taxi driver has a video. The family is already calling.',
    choices: {
      shield: { label: 'Make it go away', result: 'The video disappears. The police report names a different driver.' },
      punish: { label: 'Let the courts handle it, in public', result: 'Lu Haoran is tried and sentenced. Netizens cheer. The red families do not.' },
      settle: { label: 'Have the family pay the victims, quietly', result: 'Large envelopes change hands. The story fades.' },
    },
  },
  ig_p_offshore: {
    title: 'The Harbour Papers',
    text: 'Millions of files leak from a Hong Kong law firm. Foreign journalists find offshore companies belonging to the relatives of three red families: shell firms in the Caribbean, and property in London and Sydney.',
    choices: {
      scrub: { label: 'Block the story at home', result: 'The words "Harbour Papers" are blocked. Abroad they lead every newspaper.' },
      repatriate: { label: 'Tell the families to bring the money home', result: 'Quiet phone calls. Several billion yuan return. Nobody says thank you.' },
      prosecute: { label: 'Prosecute one family as an example', result: 'One family is charged. The other two make generous donations to poverty relief.' },
    },
  },
  ig_p_weibo: {
    title: '@LittlePrincessYan',
    text: 'A 19-year-old granddaughter of a founding general posts photos of her handbags, her Lamborghini and her grandfather\'s medals on Weibo, with the caption "Our family earned it". Netizens are working out what her father earns.',
    choices: {
      delete: { label: 'Delete the account, apologise quietly', result: 'The account vanishes. Screenshots do not.' },
      punish_father: { label: 'Investigate the father', result: 'Her father, a state-firm executive, is put under investigation. Netizens are delighted.' },
      private: { label: 'Call it a private family matter', result: 'The red families appreciate the discretion. Weibo does not.' },
    },
  },
  ig_p_wedding: {
    title: 'A Red Wedding',
    text: 'A grandson of the Ma family marries in a five-star hotel: three hundred guests, a military band, imported wine. It breaks almost every one of your eight-point rules. Photos are spreading online.',
    choices: {
      overlook: { label: 'Overlook it', result: 'The band played well. The eight-point rules look a little thinner.' },
      discipline: { label: 'Discipline the officials who attended', result: 'Eleven officials receive warnings. The bride\'s family stops speaking to yours.' },
      send_gift: { label: 'Send a wedding gift', result: 'A tasteful porcelain vase. The red families notice who remembers them.' },
    },
  },
  ig_p_feud: {
    title: 'Two Families, One Shipping Company',
    text: 'The Lu and Ma families, both descended from founding generals, are fighting over who will chair Sinoharbour, a state shipping giant. The Lus have the army\'s old guard. The Mas have Shanghai\'s bankers. Both expect you to choose them.',
    choices: {
      back_lu: { label: 'Give it to the Lus', result: 'A Lu takes the chair. The Mas hold a very long dinner in Shanghai.' },
      back_ma: { label: 'Give it to the Mas', result: 'A Ma takes the chair. The old generals call you ungrateful.' },
      technocrat: { label: 'Appoint a professional manager', result: 'A Youth League engineer gets the job. Both families are equally offended.' },
    },
  },

  // ================================================================== the rival in the provinces
  ig_rv_rise: {
    title: 'The Longcheng Model',
    text: 'Gao Lian, Party secretary of the inland megacity of Longcheng, is a star. He sings red songs on television, jails gangsters by the hundred and reports nine percent growth. Foreign papers call him a contender. Some of your colleagues call him one too.',
    choices: {
      promote: { label: 'Bring him to Beijing, where you can watch him', result: 'Gao gets a desk in Zhongnanhai and no power. He smiles at every meeting.' },
      transfer: { label: 'Transfer him to a quiet post', result: 'Gao is moved to a remote province "to gain experience". His fans are outraged.' },
      investigate: { label: 'Look into his gangster trials', result: 'Inspectors start reading the Longcheng case files.', failResult: 'The inspectors find nothing, and Gao tells the press that he is being persecuted. His ratings rise.' },
      let_be: { label: 'Let him shine', result: 'Gao gets a new television series. Provincial chiefs start copying his model.' },
    },
  },
  ig_rv_model: {
    title: 'Red Songs on National Television',
    text: 'Gao Lian\'s "Longcheng model" has gone national. Five provinces copy his red song campaigns. Party newspapers quote him almost as often as they quote you. A poll from a university, quickly deleted, puts him ahead of you among young cadres.',
    choices: {
      rein_in: { label: 'Order the provinces to stop copying', result: 'A Central Committee notice bans "local personality cults". Everyone knows whose.' },
      adopt: { label: 'Take over his model as your own', result: 'Red songs are now your idea. Gao\'s name quietly disappears from the coverage.' },
      investigate: { label: 'Look into Longcheng\'s finances', result: 'The audit finds the hole in Longcheng\'s accounts. Gao\'s star dims overnight.', failResult: 'The audit finds nothing. Gao thanks you for "confirming his integrity".' },
    },
  },
  ig_rv_lobby: {
    title: 'Gao Lian Counts Votes',
    text: 'Before the next plenum, Gao Lian\'s people are calling Central Committee members one by one. They talk about "collective leadership" and "fresh blood". Some of the people they call report it to you. Some do not.',
    choices: {
      bring_in: { label: 'Offer him a Standing Committee seat', result: 'Gao joins the Standing Committee. He is inside the tent now, for better or worse.' },
      counter: { label: 'Make your own calls, with favours', result: 'You spend a week on the phone. Most of the members remember who appoints them.' },
      arrest: { label: 'Have him detained before the plenum', result: 'Gao is taken from his office. The plenum is very quiet.', failResult: 'Word leaks before the arrest. Gao gives a speech in Longcheng, surrounded by supporters.' },
    },
  },
  ig_rv_showdown: {
    title: 'The Challenge',
    text: 'At the plenum, Gao Lian\'s allies call for a "review of the work of the General Secretary". It is the first open challenge to you since you took office. The room waits to see what you do.',
    choices: {
      premier: { label: 'Make him premier, and share power', result: 'Gao becomes premier. Two suns in the sky. The newspapers do not know whose photo to print first.' },
      vote: { label: 'Call the vote and trust the Central Committee', result: 'The vote is not close. Gao\'s allies apologise one by one.', failResult: 'You win, but barely. Everyone saw how many raised their hands against you.' },
      detain: { label: 'Have the guard bureau take him', result: 'Gao is led out of the hall. The vote is never held.' },
    },
  },

  // ================================================================== military whispers
  ig_m_fuel: {
    title: 'Water in the Missiles',
    text: 'A strange story, unverified, from foreign intelligence circles: in one Rocket Force brigade, some missile fuel tanks were filled with water, and the money for fuel went into officers\' pockets. General Zhao thinks it is Western propaganda. Probably.',
    choices: {
      probe: { label: 'Open the tanks and look', result: 'Inspection teams arrive at the brigade with wrenches.' },
      bury: { label: 'Call it Western propaganda', result: 'The defence ministry spokesman laughs at the question. It is a good laugh.' },
      ignore: { label: 'Missiles are not your department', result: 'The brigade continues its training. On paper, it is excellent.' },
      strike: { label: 'Purge the brigade\'s command', result: 'Six officers are removed. The brigade gets new commanders and very new fuel.' },
    },
  },
  ig_m_reshuffle: {
    title: 'The Overnight Reshuffle',
    text: 'Three deputy theatre commanders were replaced overnight. The orders bear the seal of the Central Military Commission. But General Zhao cannot tell you who asked for them, and officers are whispering that someone is placing his own men.',
    choices: {
      probe: { label: 'Trace who signed the orders', result: 'You ask for the paper trail, original copies only.' },
      bury: { label: 'Endorse the changes after the fact', result: 'You sign. The new men salute. Somebody owes you now, or thinks you owe them.' },
      ignore: { label: 'Trust the system', result: 'The army runs itself. Mostly.' },
      strike: { label: 'Reverse the orders and punish the staff', result: 'The three new men are sent home. The staff office learns how you like your paperwork.' },
    },
  },
  ig_m_garrison: {
    title: 'Trucks at Two in the Morning',
    text: 'Residents of western Beijing film convoys of the Beijing Garrison moving at two in the morning. Online, people whisper "coup". The garrison says it was a routine exercise. The people who whisper are not sure who to blame. Neither are you.',
    choices: {
      probe: { label: 'Ask the guard bureau what it saw', result: 'The guard bureau files a report that night.' },
      bury: { label: 'Call it an exercise and delete the videos', result: 'A neat statement. The videos are deleted, and copied, and deleted again.' },
      ignore: { label: 'Exercises happen', result: 'You sleep well. Or try to.' },
      strike: { label: 'Put your own man in charge of the garrison', result: 'A loyal general takes over the garrison by breakfast.' },
    },
  },
  ig_m_parade: {
    title: 'The Empty Place on the Stand',
    text: 'At the parade, one general was missing from the reviewing stand: Gen. Xu Zhenbang, a theatre commander. Foreign analysts noticed within minutes. The officers on the stand noticed before that.',
    choices: {
      explain: { label: 'Announce that he was ill', result: 'A short statement: General Xu is recovering. He appears at a meeting a month later.' },
      silence: { label: 'Say nothing', result: 'Silence is the Party\'s oldest answer. It is also the one that starts the most rumors.' },
      demote: { label: 'Take the chance to replace him', result: 'Xu is moved to an academy post. His officers are moved too.' },
    },
  },
  ig_m_essay: {
    title: '"The Army Belongs to the State"',
    text: 'An essay in a military academy journal argues that the army should serve the state, not the Party. Within the Party, that idea is heresy. It has been downloaded forty thousand times in a week, mostly by officers.',
    choices: {
      purge_authors: { label: 'Expel the authors and pulp the journal', result: 'The journal\'s editors are retired. Every officer studies "the Party commands the gun" for a month.' },
      debate: { label: 'Allow a debate', result: 'A lively debate in the journal. The old generals are horrified. Young officers read every word.' },
      reassign: { label: 'Quietly reassign the authors', result: 'The authors are now teaching in remote garrisons. The essay is still online.' },
    },
  },

  // ================================================================== wild cards
  ig_w_bankrun: {
    title: 'The Village Banks Freeze',
    text: 'Four rural banks in a central province have frozen withdrawals. Depositors who travel to the provincial capital to protest find that their health codes have mysteriously turned red, so they cannot board trains. The story is spreading.',
    choices: {
      pay_out: { label: 'Pay depositors back from state funds', result: 'Depositors get their money in instalments. Bank bosses get a visit from the police.' },
      red_codes: { label: 'Keep the protesters at home', result: 'Health codes keep the crowds away, as happened in Henan in 2022. The anger stays.' },
      arrest_bosses: { label: 'Arrest the bank bosses', result: 'The chairman is detained. He has friends in Shanghai, who are now worried.' },
    },
  },
  ig_w_whistle: {
    title: 'The Engineer\'s Video',
    text: 'Ding Wei, a young engineer, has posted a video showing cracked concrete and cheap steel in a new river bridge. He says his managers told him to keep quiet. The video has ten million views. The builder is well connected in Shanghai.',
    choices: {
      thank: { label: 'Thank him and inspect the bridge', result: 'Ding Wei is praised on state TV. The bridge is closed for repairs. The builder is not happy.' },
      detain: { label: 'Detain him for "spreading rumors"', result: 'Ding Wei signs a statement admitting he spread rumors. The bridge stays open.' },
      fix_quietly: { label: 'Fix the bridge, say nothing', result: 'The bridge gets new steel at night. Ding Wei is offered a promotion in another city.' },
    },
  },
  ig_w_defector: {
    title: 'A Police Chief at the Consulate',
    text: 'Ren Jianguo, police chief of a western city, has driven to the US consulate in his region with a briefcase of files. He says his boss wants him dead. The consulate is surrounded by armed police. Nobody knows what is in the briefcase.',
    choices: {
      surround: { label: 'Keep the consulate surrounded until he comes out', result: 'After thirty hours, Ren walks out and is taken to Beijing.' },
      let_go: { label: 'Let the Americans deal with it', result: 'Ren is gone. So is the briefcase.' },
      negotiate: { label: 'Send state security to talk him out', result: 'Ren comes out with state security, and so does the briefcase.', failResult: 'The talks fail. Ren stays put, and the story leaks to the foreign press.' },
    },
  },
  ig_w_assassin: {
    title: 'A Rumor in the Provinces',
    text: 'During your inspection tour of a southern province, overseas websites claim that a gunman tried to shoot you. Your guards saw nothing. Your schedule for the next three days is public.',
    choices: {
      cancel_trip: { label: 'Cut the tour short', result: 'You fly back to Beijing early. The websites take this as proof.' },
      carry_on: { label: 'Carry on, and shake hands in public', result: 'You walk among the crowds in a market. The photos are excellent.', failResult: 'A scuffle in the crowd, nothing more. But the photos of your guards drawing guns spread fast.' },
      purge_local: { label: 'Fire the province\'s security chief', result: 'The provincial police chief is replaced. The rumor-mongers are delighted to be taken seriously.' },
    },
  },
  ig_w_health: {
    title: 'Are You Ill?',
    text: 'You missed two public events last month. Foreign websites say you are seriously ill. Some say you are dying. The rumors are spreading among cadres faster than any official news ever does.',
    choices: {
      appear: { label: 'Appear in public, looking well', result: 'You inspect a factory and climb a staircase two steps at a time. The cameras are everywhere.' },
      say_nothing: { label: 'Say nothing. Rumors die.', result: 'They do not die. They multiply.' },
      arrest_gossips: { label: 'Arrest people spreading the rumor', result: 'Several bloggers are detained. Foreign papers report that you "may be ill and are cracking down".' },
    },
  },

  // ================================================================== comebacks (text shared; {story} is the card they follow up)
  ig_cb_scandal: {
    title: 'It Comes Back',
    text: 'You thought it had gone away: "{story}". It has not. A foreign newspaper has the documents, the dates and the names. This time the story is true, and everyone knows you knew.',
    choices: {
      come_clean: { label: 'Admit it and punish those responsible', result: 'A rare admission: the Party "has found problems". Those responsible are punished. So is your reputation.' },
      scapegoat: { label: 'Blame a junior official', result: 'A deputy department head confesses on television. He is not very convincing.' },
      crush: { label: 'Deny everything and block it', result: 'Firewall, statements, threats against the newspaper. Abroad, it only makes the story bigger.' },
    },
  },
  ig_cb_military: {
    title: 'The Army\'s Bad Day',
    text: 'You let it go: "{story}". Now it shows. A live-fire drill goes wrong in front of foreign observers, and the investigation leads straight back to that old story. The officers involved are still in post.',
    choices: {
      purge_command: { label: 'Purge the whole command', result: 'Generals are removed in a single afternoon. The army is cleaner, and smaller.' },
      cover: { label: 'Cover it up', result: 'The drill becomes "a complete success". The foreign observers do not agree.' },
      overhaul: { label: 'Pay for a full overhaul', result: 'New equipment, new inspectors, new bills. The army grumbles and improves.' },
    },
  },
  ig_cb_whistle: {
    title: 'The Bridge',
    text: 'The bridge from "{story}" has partly collapsed during the morning rush hour. Ding Wei\'s old video is being shared again, with the caption "He told you". The builder\'s phone is switched off.',
    choices: {
      come_clean: { label: 'Apologise and free the engineer', result: 'Ding Wei is released and honoured. The builder is arrested. People remember who was right.' },
      scapegoat: { label: 'Blame the local officials', result: 'The county chief and his deputy are fired. The builder\'s friends stay in Shanghai.' },
      crush: { label: 'Control the story', result: 'Rescue workers, not the bridge, lead every broadcast. Ding Wei\'s video is deleted again.' },
    },
  },

  // ================================================================== Beidaihe, every summer
  ig_bd_rules: {
    title: 'Beidaihe: Rules for the Old Comrades',
    text: 'Your first August at the seaside as General Secretary. Seven retired leaders wait around the tea table, the sea behind them. Comrade Wen speaks first: "Your eight rules are good rules, young man. Tell us whether they are also for us: our offices, our staff, our cars, our say in who gets promoted." Whatever you answer becomes the Party\'s rule for its elders for a generation.',
    choices: {
      strict: { label: '"They are for everyone. Including this table."', result: 'The elders lose staff, cars and the right to recommend cadres. Wen pours his own tea for the rest of the week.' },
      gentle: { label: '"Fewer cars. The same respect."', result: 'Wen nods slowly. "Fewer cars. We walked to Yan\'an, we can walk to dinner."' },
      exempt: { label: '"The rules are for serving cadres, not for you."', result: 'The elders keep everything and toast your wisdom. Your inspectors note the exemption.' },
    },
  },
  ig_bd_tigers: {
    title: 'Beidaihe: How High Do the Tigers Go?',
    text: 'After dinner, the elders ask you to stay. Comrade Wen speaks quietly: "In this Party, no one who sat on the Standing Committee has ever been put on trial. That is not an accident. It is how we stopped killing each other after Mao. Promise us that line holds." Your inspectors have files that go higher.',
    choices: {
      no_ceiling: { label: '"No one is above the Party. No one."', result: 'You give no promise. The elders swim alone for the rest of the week. The discipline campaign now has no roof.' },
      ceiling: { label: '"The line will hold."', result: 'A handshake by the sea. Some files go back into the safe, and the old peace is kept, for now.' },
      case_by_case: { label: '"I will consult you before any case at that level."', result: 'Wen smiles. "Consultation. A good Party word." Neither side quite believes the other.' },
    },
  },
  ig_bd_economy: {
    title: 'Beidaihe: The Line on the Economy',
    text: 'The economists bring charts; the elders bring memories of 1989 and 1998. "Growth keeps people quiet," says one old vice premier. "Debt makes them loud later," says another. Comrade Wen turns to you: "Pick one. Whatever is agreed at this table is the Party\'s economic line by winter."',
    choices: {
      growth: { label: 'Growth first: credit and building', result: 'The elders agree warmly. The credit taps open and local governments start digging again.' },
      deleverage: { label: 'Cut debt, even if growth slows', result: '"Brave," says Wen, which is not a compliment. The banks are told to stop lending to the weakest borrowers.' },
      common_prosperity: { label: 'Common prosperity: share the wealth', result: 'The old socialists at the table brighten. Billionaires are asked to give "voluntarily", and do, very quickly.' },
    },
  },
  ig_bd_military: {
    title: 'Beidaihe: Who Does the Army Obey?',
    text: 'A retired marshal\'s son, now an old general himself, raps the table: "The army must obey the Party, not one man." Comrade Wen adds: "And the Party must look after the army." The elders want to hear how you mean to rule the gun for the next decade.',
    choices: {
      budget: { label: 'Promise a double-digit budget rise', result: 'The old general is satisfied. The finance minister, who was not invited, is not.' },
      clean_house: { label: '"The inspections continue. Every rank."', result: 'The old general leaves the table early. His aides stay and ask questions.' },
      rotate: { label: 'Rotate every theatre commander yourself', result: 'Wen raises an eyebrow. "Nobody will have time to build a network. Except you." The rotation goes ahead.' },
    },
  },
  ig_bd_slate: {
    title: 'Beidaihe: The List',
    text: 'The Party Congress is coming, and here the real list is drawn up: who joins the Politburo, who retires, who rises. Each elder slides a folded note across the table. Comrade Wen taps the notebook in front of you: "This list decides who rules China for five years. Perhaps ten. Choose carefully, and remember who helped you."',
    choices: {
      own_men: { label: 'Fill the list with your own people', result: 'Your old colleagues from Fujian and Zhejiang fill the list. The folded notes go back unread. The elders are polite, and furious.' },
      balanced: { label: 'Share the seats between the factions', result: 'Every faction gets something. It costs you a great many favours, and buys you a quiet congress.' },
      elders_pick: { label: 'Let the elders choose half the names', result: 'The elders are delighted. Your own people are less so. "A wise young man," says Wen.' },
    },
  },
  ig_bd_succession: {
    title: 'Beidaihe: After You',
    text: 'On the last evening, Comrade Wen walks with you along the beach. "Deng chose Jiang. Deng chose Hu. Who chooses after you, and when?" he asks. "The Party survived Mao only because it learned to hand over power. The old comrades want an answer before the summer ends."',
    choices: {
      promise: { label: '"I will name a successor in good time."', result: 'Wen grips your arm. "Good." The elders relax. You now have a promise to keep, or to break.' },
      later: { label: '"It is too early to say."', result: 'Wen looks at the sea for a long time. "They all said that," he says.' },
      rule_out: { label: '"The question is closed for now."', result: 'Silence over dinner. One elder leaves before dessert. The Party will have to plan for you staying.' },
    },
  },
  ig_bd_line: {
    title: 'Beidaihe: The Party Line',
    text: 'This summer the elders have come to talk about the Party itself. The notebook in front of you lists the agenda: the line, the core, collective leadership. Comrade Wen speaks for them all: "Every generation writes the line in its own words. Deng wrote \'seek truth from facts\'. What will yours say, and who will it bind?"',
    choices: {
      core: { label: 'Your Thought is the line. The Party has a core.', result: 'The line will be written in your words and taught in every school. The elders sign the communiqué without looking up.' },
      collective: { label: 'Restore collective leadership', result: 'The elders applaud, softly. Decisions will be made by the whole Standing Committee again, at least on paper. Your own people are dismayed.' },
      facts: { label: 'Back to "seek truth from facts"', result: 'A pragmatic line: what works, works. Wen smiles for the first time all week. Business notices.' },
    },
  },
  ig_bd_family: {
    title: 'Beidaihe: The Children',
    text: 'Every family at the table has a son in finance or a granddaughter on a board. Comrade Wen raises it himself: "Our children are making the Party look like a family business. The people notice. Either we fix it, or one day someone fixes us." Whatever you decide applies to every family here. Some of them yours.',
    choices: {
      divest: { label: 'Make the families sell up', result: 'Funds wound up, shares sold, villas listed. The table goes very quiet. Wen alone nods.' },
      register: { label: 'Make them declare their holdings', result: 'Forms are filled in. Some of them are even accurate. "A start," says Wen.' },
      look_away: { label: 'Leave the families alone', result: 'The elders thank you warmly. The public is not invited to comment.' },
    },
  },
  ig_bd_world: {
    title: 'Beidaihe: China and the World',
    text: 'The old diplomats at the table helped Deng open China to the world. "Hide your strength, bide your time," Comrade Wen reminds you. "That served us for thirty years. Why do we now pick fights we do not need?" Across the table a retired general disagrees, loudly. The line you choose here guides your diplomats for years.',
    choices: {
      lie_low: { label: 'Lower the temperature abroad', result: 'Your diplomats get quieter instructions. The old general sulks. Wen pours you more tea.' },
      stand_tall: { label: '"The time for biding is over."', result: 'The elders shake their heads. The old general cheers. So does the internet.' },
      trade_first: { label: 'Put trade before everything', result: 'Trade delegations go out in every direction. "Sensible," says Wen. "Deng would approve."' },
    },
  },
};

export const intrigueUi = {
  meeting: { name: 'Beidaihe summer retreat', cn: '北戴河会议', place: 'Beidaihe, Hebei, by the sea' },
  beidaiheAlt: 'The Beidaihe summer retreat: seven retired elders, one in uniform, around a polished table with blue-and-white teacups and a bowl of peaches, pine trees and the sea beyond the open windows, and your notebook open in front of you.',
  beidaiheIntro: [
    'The old comrades would like a word, before the tea gets cold.',
    'We are retired. We are not finished. Sit down.',
    'The sea is calm this year. Let us see if the Party is.',
  ],
  unverified: 'Unverified',
  unverifiedCn: '未经证实',
  unverifiedHint: 'Gossip, not established fact. On fictional cadres, the truth is hidden and changes each game.',
  margin: {
    true: 'Inspectors\' margin note: "This fits what our file has on the {bloc}."',
    planted: 'Inspectors\' margin note: "This does not fit our file on the {bloc}. Ask who benefits."',
  },
  reveal: {
    probeTrue: 'The inspectors\' finding: the story is true. The {bloc} file gets thicker.',
    probePlanted: 'The inspectors\' finding: the story was planted, by the {planter}. Their file gets thicker.',
    strikeTrue: 'It was true, and the {bloc} takes the blow.',
    strikePlanted: 'It was planted, by the {planter}, and you swallowed it whole.',
    unknown: 'Whether it was true stays in the drawer, for now.',
  },
  news: {
    agenda_revealed: 'The inspectors work out what the {bloc} really want: {agenda}.',
    rival_grows: 'Gao Lian\'s following in the provinces grows ({n}).',
  },
  agendaTitle: 'Hidden agenda',
  agendaLocked: 'The inspectors do not yet know what this faction really wants. Keep them working on the file, or catch the faction planting a story.',
  agendaGuessed: 'What they really want:',
  agendas: {
    heir: { name: 'An heir of their own', desc: 'They want the next leader to be one of theirs. They warm to you if you name their candidate, and sour if you name someone else\'s.' },
    money: { name: 'Keep the money safe', desc: 'Their fortunes are abroad. Every purge makes them nervous, and they plant stories to keep the inspectors busy elsewhere.' },
    hawk: { name: 'A harder line on Taiwan', desc: 'They want the Strait tense. They warm to you when tension is high, and cool when it is low.' },
    market: { name: 'Markets, not plans', desc: 'They want a market economy. The further you push toward state control, the less they like you.' },
    grudge: { name: 'An old score with the {target}', desc: 'They want the {target} cut down. They plant stories about them, and cheer whenever the {target} lose seats.' },
    elders: { name: 'The elders\' errand', desc: 'They take their cue from the retired leaders. When the elders are pleased with you, so are they.' },
    patient: { name: 'Wait it out', desc: 'They keep their heads down and quietly gather seats, waiting for you to stumble.' },
  } as Record<string, { name: string; desc: string }>,
  rivalLabel: 'Gao Lian\'s following',
  unrestLabel: 'Military whispers',
  intrigueTitle: 'Rumor mill',
  intrigueHint: 'Whispers in the army and a rival with a following both raise coup risk.',
};
