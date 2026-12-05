// Faction comments for the rumor mill and intrigue cards (src/content/intrigue.ts). Same shape and voices as
// ./quips.ts. Lines belong to blocs, never to a real person; the cadres they talk about are fictional.
import type { ChoiceQuips } from './quips';

export const quipsIntrigue: Record<string, Record<string, ChoiceQuips>> = {
  // ================================================================== the rumor mill
  ig_r_villa: {
    probe: { jiang: 'Inspectors in Vancouver? On whose budget? Qiu has never even skied.', aside: { security: 'We could have told you about the villa. You only had to ask.' } },
    bury: { jiang: 'Very wise. Half of Beijing has a sister-in-law somewhere.', aside: { tuanpai: 'Deleting posts does not delete villas.' } },
    ignore: { aside: { princelings: 'Gossip about Shanghai men. My favourite kind.', xi: 'Shall we… just move on to the next item?' } },
    strike: { jiang: 'A front page, on a rumor? You will find the photographs were of a hotel.', aside: { tuanpai: 'Naked officials. We have been saying it for years.', security: 'The editorial was well researched. We assume.' } },
  },
  ig_r_salon: {
    probe: { tuanpai: 'Spying on a book club. Will the inspector want to borrow our Mencius?', aside: { security: 'Our people enjoy literature. Very much.' } },
    bury: { tuanpai: 'We were reading Confucius. He also believed in rules for rulers.', aside: { jiang: 'A teahouse closed for renovation. The oldest story in Beijing.' } },
    ignore: { aside: { xi: 'They are only reading. Aren\'t they?', princelings: 'Let the League read. Somebody in this Party should.' } },
    strike: { tuanpai: '"Cliques." Four times. You could at least have used a thesaurus.', aside: { princelings: 'Good. Book clubs are how revolutions start. We should know.', security: 'Factionalism is a serious charge. We have forms for it.' } },
  },
  ig_r_toast: {
    probe: { princelings: 'Interrogating waiters about a toast. Our grandfathers fought the Japanese for this?', aside: { jiang: 'The kitchen staff always know. That is why we tip.' } },
    bury: { princelings: 'Gracious. A young man had too much Moutai. It happens in the best families.', aside: { xi: 'We laughed too, but not too long. Just the right length.' } },
    ignore: { aside: { tuanpai: 'Red families toasting red families. What else is new?', pla: 'In the army, a toast like that ends in the stockade.' } },
    strike: { princelings: 'You remove a general\'s grandson over a toast? The old comrades will not forget.', aside: { security: 'He will be fine. Transferred people usually are.' } },
  },
  ig_r_wiretap: {
    probe: { security: 'Sweep away. You will find nothing. We are very good at this.', aside: { jiang: 'Please sweep mine too. I have some interesting calls.' } },
    bury: { security: 'Enemy disinformation. Exactly. We said so ourselves, in writing.', aside: { tuanpai: 'The man accused of listening signs the denial. Efficient.' } },
    ignore: { aside: { princelings: 'Everybody listens to everybody. That is called a Politburo.', pla: 'We use couriers. On bicycles.' } },
    strike: { security: 'You arrest a deputy minister on a rumor, and take the legal commission too? Bold.', aside: { xi: 'Our man in the legal commission. That is a relief, frankly.', tuanpai: 'Due process, comrades. Even for security chiefs.' } },
  },
  ig_r_ranks: {
    probe: { pla: 'The army inspects itself. It always finds everything in order.', aside: { security: 'Count the basements. You would be surprised what fits in a basement.' } },
    bury: { pla: 'Correct. The army settles its own affairs. Quietly. With flowers.', aside: { jiang: 'Ten million for a star? In Shanghai that is a modest flat.' } },
    ignore: { aside: { pla: 'Barracks gossip. Always the same three stories.', tuanpai: 'If ranks are for sale, so is the army.' } },
    strike: { pla: 'Handcuffs, in front of the troops? Morale is not a toy.', aside: { princelings: 'My father would have done it in front of the whole regiment.', xi: 'A strong signal. A very strong signal.' } },
  },
  ig_r_tigerlist: {
    probe: { jiang: 'Find the author, please. Several of our friends would like a word.', aside: { security: 'A phone in Beijing. We know whose. We are only waiting to be asked.' } },
    bury: { jiang: 'Thank you. The property market sends its warmest regards.', aside: { princelings: 'Seven Shanghai names out of ten. Whoever wrote it knows their tigers.' } },
    ignore: { aside: { jiang: 'Let them sweat? Some of them are on blood-pressure pills.', tuanpai: 'A list that writes itself. Convenient for someone.' } },
    strike: { jiang: 'You act on an anonymous list? Then anyone with a phone runs the discipline commission.', aside: { security: 'Name one is a start. We have names two to nine ready too.' } },
  },
  ig_r_heirdeal: {
    probe: { princelings: 'Study sessions for provincial cadres. How very educational.', aside: { tuanpai: 'Jobs in the next administration. Is there a next administration? Asking for the provinces.' } },
    bury: { princelings: 'Wise. Young Lu talks big. He hands out nothing.', aside: { security: 'He is worried. We have noticed him being worried.' } },
    ignore: { aside: { xi: 'Nobody else gives out jobs. Only you. Right?', jiang: 'Promises are cheap. We are bankers; we know.' } },
    strike: { princelings: '"Organisational indiscipline." The phrase they use when they cannot prove anything.', aside: { tuanpai: 'The cadres who met him have forgotten his face already.' } },
  },
  ig_r_parade: {
    probe: { security: 'Every logbook? The armed police are delighted to share. Every page.', aside: { pla: 'The garrison logs are ours. Ask nicely.' } },
    bury: { security: 'The armed police reaffirm their absolute loyalty. Absolutely.', aside: { tuanpai: 'Blocking a website does not move a truck back.' } },
    ignore: { aside: { pla: 'Coup rumors every parade. Like the weather.', jiang: 'Like duck, yes. Best with plum sauce and a little scepticism.' } },
    strike: { security: 'Retired with honours, and a guard on the door. We know that move.', aside: { xi: 'Better safe. Always better safe.' } },
  },

  // ================================================================== disappearing officials
  ig_v_minister: {
    probe: { jiang: 'He is ill. Or tired. Or in Macau. Do we really need inspectors for a man on leave?' },
    replace: { jiang: 'A new name on the website. Our old friend becomes a ghost.', aside: { security: 'Ghosts are very cooperative.' } },
    purge: { jiang: '"Serious violations." Which ones? Commerce is full of violations. That is what commerce is.', aside: { princelings: 'One fewer Shanghai man in Commerce. I can live with that.' } },
    reinstate: { jiang: 'Welcome back, Hua. A little thinner. The trade fair suits him.', aside: { security: 'He is back. We will keep an eye on his diet.' } },
  },
  ig_v_general: {
    probe: { pla: 'His file is thin because he is a good officer. Good officers do not have thick files.' },
    replace: { pla: 'A new commander. Fine. Nobody asks where the old one went. Nobody ever does.', aside: { security: 'He had surgery. We heard it went well, mostly.' } },
    purge: { pla: 'Expelled in the army newspaper, for the whole base to read. Morale will love that.', aside: { xi: 'The base is loyal now. Very loyal.' } },
    reinstate: { pla: 'Sent back to his missiles. He will be the most loyal man in the northwest.', aside: { tuanpai: 'Nobody will ask him where he went. That is how it works.' } },
  },
  ig_v_banker: {
    probe: { tuanpai: 'Cooperating with an inquiry. So is half the State Council, on some days.' },
    replace: { tuanpai: 'A successor already? Song had a good record. He may still have one.', aside: { jiang: 'Shares recovered. That is what matters. Isn\'t it?' } },
    purge: { tuanpai: 'A televised confession from one of our best financial minds. Charming.', aside: { jiang: 'The markets do not like confessions. They prefer earnings.' } },
    reinstate: { tuanpai: 'Song chairs the meeting. Grateful, tired and very careful.', aside: { security: 'Grateful men are the easiest to manage.' } },
  },
  ig_v_hu_exit: {
    unwell: { tuanpai: 'He was unwell. That is the explanation. We accept it, and we will not discuss it.', aside: { security: 'Nothing in Chinese. Good.' } },
    scrub: { tuanpai: 'Erasing a former General Secretary from the internet? He served this Party for sixty years.', aside: { jiang: 'Abroad it has millions of views. At home it never happened. Very modern.' } },
    visit_hu: { tuanpai: 'A courteous visit. That is how a Party treats its elders.', aside: { princelings: 'The photo is well composed. Somebody worked on that.' } },
  },
  ig_v_ministers_2023: {
    say_nothing: { aside: { jiang: '"No information to offer." The spokesperson could do it in her sleep.', pla: 'Two empty chairs. One of them was ours.' } },
    health_reasons: { security: 'Health reasons. A classic. Our doctors will sign anything.', aside: { tuanpai: 'Nobody abroad believes it. At least we gave them something.' } },
    brief_envoys: { security: 'Briefing foreigners about personnel? That is not their business.', aside: { jiang: 'The ambassadors appreciate it. So do the markets.' } },
  },

  // ================================================================== elder politics
  ig_e_eulogy: {
    full_title: { tuanpai: 'He earned it. A man of the reforms deserves the word "great".', aside: { princelings: 'The family will frame it.' } },
    standard: { aside: { xi: 'Standard wording. Safe. Very safe.', tuanpai: 'The elders count adjectives. You just saved two.' } },
    yourself: { xi: 'Three bows, at the head of the mourners. The perfect photo.', aside: { jiang: 'Good optics. The elders will remember who came.' } },
  },
  ig_e_memoir: {
    edit: { aside: { tuanpai: 'Improved. That is one word for it.', security: 'Our editors are very thorough.' } },
    publish: { tuanpai: 'Let the old man speak. A Party that cannot hear its own veterans has a problem.', aside: { security: 'Copies by post. We are making a list of who sends them.' } },
    block: { tuanpai: 'Seizing a vice premier\'s manuscript? He will be very hurt, and so will we.', aside: { pla: 'Lost in the post. It happens to our pensions too.' } },
  },
  ig_e_birthday: {
    attend: { princelings: 'You toast the old revolution. The old revolution toasts you back.', aside: { xi: 'Three handshakes from three retired members. Very good handshakes.' } },
    flowers: { aside: { princelings: 'Flowers are lovely. Chairs are lovelier when they are filled.', jiang: 'An empty seat is a message. Usually a short one.' } },
    deputy: { princelings: 'A deputy, seated by the kitchen. The widow of a founding general will not forget.', aside: { security: 'Your deputy ate well. We checked.' } },
  },
  ig_e_hospital: {
    promote_son: { princelings: 'A son for a father\'s service. That is how the Party used to work.', tuanpai: 'A governorship as a get-well card? We have qualified cadres waiting for years.' },
    visit: { aside: { tuanpai: 'A visit, no promise. Respectful and cheap.', princelings: 'He understands. The old ones always understand.' } },
    decline: { aside: { jiang: 'Fruit. Lovely fruit. He will talk about it for months.', princelings: 'The old man has a long memory, and many visitors.' } },
  },
  ig_e_word: {
    heed: { xi: 'Slow down now? We were just getting started. The cases are half built!', jiang: 'Stability and unity. Exactly what we have been saying over dinner.' },
    refuse: { princelings: 'Good. The beach does not run the Party.', aside: { security: 'Their message had more words. Yours had more weight.' } },
    split: { aside: { tuanpai: 'A trade. The oldest form of Party consensus.', jiang: 'Protégés in good posts. Everybody wins, except perhaps the inspectors.' } },
  },
  ig_e_ultimatum: {
    concede: { xi: 'Two posts and a policy? Those were our posts.', tuanpai: 'Collective leadership, restored. Partly. For now.', aside: { security: 'The beach goes quiet. We will listen to it anyway.' } },
    face_down: { tuanpai: 'Threatening the people who built this Party? That is how splits begin.', jiang: 'Files on retired leaders. Who keeps files on you, I wonder?', aside: { pla: 'The army notes the request was withdrawn. And who withdrew it.' } },
    buy_off: { aside: { jiang: 'A week of courtesy calls with gifts. Very Shanghai. We approve.', princelings: 'Gifts for the old comrades. My father would have sent a car.' } },
  },

  // ================================================================== princeling feuds and red-family scandals
  ig_p_crash: {
    shield: { princelings: 'Thank you. The boy is foolish, not wicked. The family will remember.', aside: { tuanpai: 'A different driver in the report. We have seen this before. In 2012.' } },
    punish: { princelings: 'A general\'s grandson in court like a common hooligan. Shameful, and noted.', aside: { xi: 'The courts are independent. In this case. Very independent.' } },
    settle: { princelings: 'Envelopes, quietly. The family can live with that. So can the victims, one hopes.', aside: { jiang: 'Envelopes. The most efficient legal system in the world.', security: 'The taxi driver has also been compensated. Generously.' } },
  },
  ig_p_offshore: {
    scrub: { princelings: 'Good. Our cousins\' business is our business.', jiang: 'A sensible firewall. Offshore is not illegal. Merely discreet.' },
    repatriate: { princelings: 'Bring it home? To what, the stock market?', jiang: 'Billions moving home at once. The bankers will need a drink.' },
    prosecute: { princelings: 'One family as an example. Which family is next is the question everyone is asking.', jiang: 'Prosecute for offshore? Then prosecute half of Hong Kong.', aside: { tuanpai: 'Finally. The rules apply upward too.' } },
  },
  ig_p_weibo: {
    delete: { princelings: 'Children. They post anything. Delete it and let us move on.' },
    punish_father: { princelings: 'Investigating a father for his daughter\'s handbags? Where does it stop?', aside: { tuanpai: 'The handbags were not the problem. The salary was.' } },
    private: { princelings: 'A private matter. Thank you. Some of us still have private matters.', aside: { security: 'Weibo will not agree. We will handle Weibo.' } },
  },
  ig_p_wedding: {
    overlook: { princelings: 'A wedding is a wedding. Even revolutionaries danced.', pla: 'The band was ours. They played magnificently.' },
    discipline: { princelings: 'Warnings for wedding guests. Next you will ban birthday cake.', pla: 'Our band was only doing its duty. It was a very good duty.', aside: { tuanpai: 'Eight points. All eight. Even for weddings.' } },
    send_gift: { princelings: 'A porcelain vase. Tasteful. Remembered.', aside: { jiang: 'A vase for a rule. Shanghai prices.' } },
  },
  ig_p_feud: {
    back_lu: { princelings: 'The Lus. A wise choice. Their grandfather fought at Pingxingguan.', pla: 'The old guard thanks you. So do our pensions.', jiang: 'A general\'s family running a shipping company. What could go wrong?' },
    back_ma: { jiang: 'The Mas understand money. A sound choice.', pla: 'You chose the bankers over the soldiers. The soldiers will remember.', princelings: 'The Mas, then. Either family would do. It is the principle of being asked.' },
    technocrat: { princelings: 'A League engineer running a red-family company? Neither family will forgive you.', tuanpai: 'A professional manager. Merit at last.' },
  },

  // ================================================================== the rival in the provinces
  ig_rv_rise: {
    promote: { princelings: 'A desk in Zhongnanhai for Gao. Close to the action, far from his fans.', aside: { security: 'We will provide his office. And his phone.' } },
    transfer: { princelings: 'A star sent to the frontier. His supporters will call it exile.', aside: { tuanpai: 'Experience in a poor province is good for anyone.' } },
    investigate: { princelings: 'Reading his gangster trials? Gao convicted gangsters. That is the point.', aside: { security: 'Some of those trials took nine minutes. We could read them all in a day.' } },
    let_be: { princelings: 'Red songs and growth. Finally a cadre with some spirit.', aside: { xi: 'He is very popular. That is… fine. Isn\'t it?', tuanpai: 'We remember the last red-song star. It did not end well.' } },
  },
  ig_rv_model: {
    rein_in: { princelings: 'Banning red songs. The founders are rolling in their graves.', aside: { tuanpai: 'Local personality cults. Yes. Let us ban all of them, everywhere.' } },
    adopt: { princelings: 'Red songs as your own idea. Gao will hate that. We love it.', jiang: 'State-led everything, red songs on every channel. Our investors are packing.' },
    investigate: { princelings: 'Auditing Longcheng? Every city has a hole in its accounts.', aside: { security: 'Gao\'s accountants have been very nervous lately.' } },
  },
  ig_rv_lobby: {
    bring_in: { princelings: 'Gao on the Standing Committee. Now we have two princes in the room.', aside: { xi: 'Inside the tent. With us. All of us. Hmm.' } },
    counter: { princelings: 'Favours by phone. Gao does it too. The question is who has more.', aside: { jiang: 'A week on the phone. The bill will be enormous.' } },
    arrest: { princelings: 'Arresting a Politburo member before a plenum? Even Mao waited for a vote.', security: 'We have the car ready. Just give the word.', aside: { tuanpai: 'We have seen this before. Nobody liked how it ended.' } },
  },
  ig_rv_showdown: {
    premier: { princelings: 'Gao as premier. Two suns. The old sayings warned against this.', aside: { tuanpai: 'Power shared. Accidentally, but shared.' } },
    vote: { aside: { tuanpai: 'A real vote in the Central Committee. How exciting. How rare.', jiang: 'Trusting the Central Committee. Bold. Some of them owe Gao money.' } },
    detain: { princelings: 'Led out of the hall like a common criminal. Nobody will ever sleep easy again.', pla: 'Using the guard bureau against a Central Committee member? The army was not consulted.', aside: { security: 'Clean and quick. Exactly as rehearsed.' } },
  },

  // ================================================================== military whispers
  ig_m_fuel: {
    probe: { pla: 'Open the tanks? Fine. They are full. Of fuel. Probably.', aside: { security: 'Bring a match. No, wait. Don\'t.' } },
    bury: { pla: 'Western propaganda. Our spokesman laughed beautifully.', aside: { tuanpai: 'A laugh is not an inspection.' } },
    ignore: { aside: { pla: 'Excellent on paper. We are very good at paper.', jiang: 'Water is cheaper than fuel. Somebody did the arithmetic.' } },
    strike: { pla: 'Six officers removed over a foreign rumor. Next you will believe what CNN says about the navy.', aside: { xi: 'New commanders. Very new fuel. Very good.' } },
  },
  ig_m_reshuffle: {
    probe: { pla: 'Original copies only? You doubt our photocopiers?', aside: { security: 'The paper trail leads somewhere. They always do.' } },
    bury: { pla: 'You signed. Good. The army respects a commander who backs the system.', aside: { tuanpai: 'Signing after the fact. That is how the Commission loses control.' } },
    ignore: { aside: { pla: 'The army runs itself. That is the whole point of an army.', jiang: 'Mostly is a big word.' } },
    strike: { pla: 'Reversing CMC orders. The staff will be very careful with paper from now on. Very slow too.', aside: { xi: 'They learn how we like our paperwork. Signed, by us.' } },
  },
  ig_m_garrison: {
    probe: { security: 'The guard bureau sees everything. Its report will say so.', aside: { pla: 'The garrison was exercising. We exercise at night. Like owls.' } },
    bury: { security: 'An exercise. Deleted. Copied. Deleted again. Our favourite rhythm.', aside: { tuanpai: 'If it was routine, why delete it?' } },
    ignore: { aside: { pla: 'Trucks move at night. That is when roads are empty.', jiang: 'You sleep. We are going to stay up.' } },
    strike: { security: 'A new garrison chief by breakfast? Without consulting the Ministry?', aside: { pla: 'The garrison was ours. Now it is yours. Noted.', xi: 'Our general, our garrison. Much better.' } },
  },
  ig_m_parade: {
    explain: { aside: { pla: 'Ill. He was ill. We all saw him sneeze in March.', security: 'A month later, at a meeting. Healthy and silent.' } },
    silence: { aside: { pla: 'Silence starts rumors. Rumors start in barracks.', tuanpai: 'Silence is the Party\'s oldest answer, and its worst.' } },
    demote: { pla: 'An academy post for a theatre commander? And his officers too? You are emptying a command.', aside: { xi: 'Fresh officers. Our officers.' } },
  },
  ig_m_essay: {
    purge_authors: { pla: 'Correct. The Party commands the gun. A month of study will cure the infection.', tuanpai: 'Expelled for an essay. In an academy. Where they are supposed to think.' },
    debate: { pla: 'A debate on whether the army obeys the Party? Have you lost your mind?', tuanpai: 'A real debate. In a military journal. The young officers will be better for it.' },
    reassign: { pla: 'Remote garrisons are good for authors. Very quiet. Lots of time to rethink.' },
  },

  // ================================================================== wild cards
  ig_w_bankrun: {
    pay_out: { tuanpai: 'Pay the depositors. They are ordinary people. They did nothing wrong.', jiang: 'Bailing out bad banks with state funds. Who pays for that? We do.' },
    red_codes: { security: 'Health codes are a very flexible tool. We are proud of them.', tuanpai: 'Turning people\'s health codes red to stop them protesting? That is not health policy.' },
    arrest_bosses: { jiang: 'The chairman has friends in Shanghai. Those friends would like a phone call.', aside: { security: 'Detained before lunch. Efficient.' } },
  },
  ig_w_whistle: {
    thank: { jiang: 'Praising a man who films concrete. Every builder in China is now nervous.', aside: { tuanpai: 'A young engineer told the truth. Let us not punish that.' } },
    detain: { security: 'Spreading rumors. We have a form for it. He signed it very neatly.', aside: { tuanpai: 'He will be right, and we will be wrong, and everyone will remember.' } },
    fix_quietly: { jiang: 'New steel at night, a promotion in another city. That is how Shanghai fixes things.', aside: { princelings: 'Practical. A little shameful. Mostly practical.' } },
  },
  ig_w_defector: {
    surround: { security: 'Thirty hours. He came out. They always come out.', aside: { jiang: 'The Americans will not forget the armed police outside their windows.' } },
    let_go: { security: 'Let him go, with the files? Do you know what is in those files? We do.', aside: { tuanpai: 'Better a quiet loss than a public siege.' } },
    negotiate: { aside: { security: 'Our negotiators are very persuasive.', pla: 'State security talking. Hope they talk faster than they file.' } },
  },
  ig_w_assassin: {
    cancel_trip: { aside: { security: 'Cutting the tour short is the safe choice. Please choose the safe choice.', xi: 'Back to Beijing. Better safe.' } },
    carry_on: { aside: { xi: 'Shaking hands in a market! Brave. Very brave. Please wear the vest.', security: 'Our men will be every second face in that crowd.' } },
    purge_local: { security: 'Firing a provincial police chief over a website story? Who did you hear it from?', aside: { tuanpai: 'Now the rumor-mongers know their stories work.' } },
  },
  ig_w_health: {
    appear: { aside: { xi: 'Two steps at a time. Wonderful. Please be careful on the stairs.', jiang: 'A healthy leader is good for markets.' } },
    say_nothing: { aside: { security: 'Rumors do not die on their own. We usually help them.', princelings: 'Silence about your health. The old men are already measuring the curtains.' } },
    arrest_gossips: { security: 'Bloggers detained. Health rumors stopped. At home, at least.', aside: { tuanpai: 'Arresting people for asking whether you are well? That makes it look worse.' } },
  },

  // ================================================================== comebacks (shared text; the subject faction changes from card to card)
  ig_cb_scandal: {
    come_clean: {
      jiang: 'An admission? Our friends abroad will hear the word "problems" for a decade.',
      tuanpai: 'Honesty, late. Better than never, but late.',
      princelings: 'Admit it in public? Our families do not do public.',
      security: 'An admission sets a precedent. Precedents become files.',
      pla: 'The army would rather not be found to have problems. Ever.',
    },
    scapegoat: {
      jiang: 'A junior man takes the fall. He will need a very good lawyer, and we have one.',
      tuanpai: 'Blaming a deputy department head. He was probably the only honest one.',
      princelings: 'A small man for a big story. Nobody believes it, but it is tradition.',
      security: 'He confessed on television. He was very well prepared.',
      pla: 'Scapegoats. The army has a long list of volunteers.',
    },
    crush: { aside: { security: 'Block, deny, threaten. Our full service.', tuanpai: 'Denying a true story makes it bigger. Every time.' } },
  },
  ig_cb_military: {
    purge_command: {
      pla: 'A whole command in one afternoon? Who leads the drill tomorrow?',
      security: 'Removed in an afternoon. We provided the cars.',
      aside: { xi: 'Clean. Smaller, but clean.' },
    },
    cover: { aside: { pla: 'A complete success. On paper, that is what it was.', tuanpai: 'The foreign observers had cameras.' } },
    overhaul: { pla: 'New inspectors and new bills. We like the bills. Not the inspectors.', security: 'An overhaul means new staff. New staff need new vetting. Ours.' },
  },
  ig_cb_whistle: {
    come_clean: { jiang: 'Arresting the builder? He has a great many friends in Shanghai.', aside: { tuanpai: 'Free the engineer. He was right, and he was brave.' } },
    scapegoat: { jiang: 'The county chief? Fine. He was not one of ours.', aside: { tuanpai: 'The county chief signed what he was told to sign.' } },
    crush: { aside: { security: 'Rescue workers on every channel. Heroism photographs well.', tuanpai: 'Deleting the video twice does not make the bridge stand up.' } },
  },

  // ================================================================== Beidaihe
  ig_bd_rules: {
    strict: { princelings: 'Cut our fathers\' cars and staff? They built this country.', aside: { xi: 'Rules for everyone. Even on the beach.' } },
    gentle: { aside: { tuanpai: 'Respect, and fewer cars. Good.', jiang: 'A gentle trim. Like a haircut. Nobody notices.' } },
    exempt: { jiang: 'The elders keep everything. Wise. They will remember your generosity.', aside: { tuanpai: 'Rules for cadres, but not for their fathers?' } },
  },
  ig_bd_tigers: {
    no_ceiling: { jiang: 'No ceiling. So everyone is a tiger now, retired or not.', aside: { xi: 'No one is above the Party. Very well said.', security: 'We have files that go up. Higher than people think.' } },
    ceiling: { jiang: 'A handshake on the beach. That is how this Party has always kept the peace.', aside: { tuanpai: 'Some files back in the safe. Which ones, I wonder?' } },
    case_by_case: { aside: { security: 'Consult first, strike later. We can work with that.', jiang: 'Promises from both sides. Neither believes the other. Business as usual.' } },
  },
  ig_bd_economy: {
    growth: { jiang: 'Credit, building, growth. Finally, some sense.', tuanpai: 'Growth now, debt later. As long as the provinces get their share.' },
    deleverage: { jiang: 'Cutting credit to our friends? You will make many enemies in Shanghai.', aside: { tuanpai: 'Somebody has to stop the borrowing. Better us than the market.' } },
    common_prosperity: { jiang: 'Asking billionaires to give "voluntarily". The market has heard that word before.', princelings: 'Common prosperity. Our fathers called it socialism.' },
  },
  ig_bd_military: {
    budget: { pla: 'Double digits. The generals swim happily. So do the ships.', aside: { jiang: 'Who pays for the ships? We do, eventually.' } },
    clean_house: { pla: 'Inspections, inspections. When does the army get to train?', aside: { xi: 'The campaign does not stop for uniforms.' } },
    rotate: { pla: 'Every theatre a new commander. Nobody knows their own staff any more.', aside: { security: 'No time to build networks. Good. Networks are our job.' } },
  },
  ig_bd_slate: {
    own_men: { xi: 'Fujian, Zhejiang, Shanghai. Our old friends. We will serve with great loyalty!', tuanpai: 'A Politburo full of one man\'s colleagues. Collective leadership was nice while it lasted.', jiang: 'Shanghai\'s seats given away to Zhejiang. We will remember this list.' },
    balanced: { tuanpai: 'Seats for everyone. That is how the Party should work.', jiang: 'A balanced list. Expensive, but balanced.', aside: { xi: 'Fewer seats for us? We understand. We think.' } },
    elders_pick: { tuanpai: 'Let the elders choose. They chose well before.', princelings: 'The old comrades know the families. A sound choice.', aside: { xi: 'Half the list? Half?' } },
  },
  ig_bd_succession: {
    promise: { tuanpai: 'A successor, named in time. The rules come back, a little.', aside: { xi: 'A promise to keep. Or to break. We will see.' } },
    later: { aside: { tuanpai: 'Too early. It has been too early for a long time.', princelings: 'Every emperor said it was too early.' } },
    rule_out: { xi: 'The question is closed. We are relieved.', tuanpai: 'Closed? The question of succession does not close. It waits.' },
  },
  ig_bd_line: {
    core: { xi: 'The line in your own words. Every school, every textbook. We will lead the study sessions!', tuanpai: 'One man\'s thought as the Party\'s line. We said never again in 1981.', aside: { security: 'Easier to enforce one line than seven.' } },
    collective: { xi: 'Collective leadership? After everything we built together?', tuanpai: 'Collective leadership. The Party remembers why it wrote those rules.', aside: { jiang: 'Shanghai can live with a committee. Committees are slow, and slow is good for business.' } },
    facts: { jiang: 'Seek truth from facts. And the facts say: markets work.', aside: { tuanpai: 'Deng\'s words. They are always safe to quote.', pla: 'Facts are fine. Budgets are facts too.' } },
  },
  ig_bd_family: {
    divest: { princelings: 'Our children cannot work? Our grandchildren either? Shall they plant rice?', jiang: 'Selling funds in a hurry. Somebody will buy them very cheap.' },
    register: { princelings: 'Forms. We are very good at forms. Some of them will even be accurate.', aside: { security: 'We will read every form. Carefully.' } },
    look_away: { princelings: 'Thank you. The families are deeply grateful.', jiang: 'Business continues. Business thanks you.' },
  },
  ig_bd_world: {
    lie_low: { pla: 'Quieter instructions? The world respects strength, not silence.', aside: { tuanpai: 'Hide your strength, bide your time. It worked for thirty years.' } },
    stand_tall: { pla: 'At last. The army has waited thirty years to hear that.', aside: { jiang: 'Our trading partners heard it too.' } },
    trade_first: { jiang: 'Trade delegations everywhere. Exactly right.', aside: { pla: 'Trade first, navy second. As usual.' } },
  },
};
