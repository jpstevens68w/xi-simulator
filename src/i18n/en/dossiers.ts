// Dossiers on the factions, opened from the Dossiers panel. Sections unlock as the inspectors' file thickens
// and as you open investigations. Entries carry the year they became public and stay hidden until the game
// reaches it.
//
// Rules: "Public record" and "Cases" use only official announcements, court verdicts and major press
// reporting. "Inspectors' notes" are fictional and say so; they never name a real person.
//
// Notes open one at a time, in order, as the inspectors' work on a file deepens (NOTES.ladder in
// content/statecraft.ts). Each file has exactly one note per rung, and later notes follow up earlier ones.

export interface DossierEntry {
  /** Year the fact became public. Hidden while the game is earlier than this. */
  year?: number;
  text: string;
}

export interface Dossier {
  codename: string;
  overview: string;
  figures: DossierEntry[];
  cases: DossierEntry[];
  /** Fictional inspectors' notes, in the order they open. The UI labels each one as fiction. */
  notes: string[];
}

export const dossiers: Record<string, Dossier> = {
  tuanpai: {
    codename: 'File 团-1 · The League',
    overview:
      'Alumni of the Communist Youth League, the Party\'s training ground for young cadres. Hu Jintao led the League in the early 1980s and promoted its graduates as General Secretary from 2002 to 2012. Strong in the State Council and the provinces; weaker in the security services and the army. They favour consensus, technocratic rule and steady reform.',
    figures: [
      { text: 'Hu Jintao: League first secretary 1984–85, General Secretary 2002–12. Handed over the Party and the Military Commission together in 2012.' },
      { text: 'Li Keqiang: League first secretary 1993–98. Premier from 2013 to 2023.' },
      { text: 'Wang Yang: Party secretary of Chongqing, then of Guangdong. Vice Premier from 2013, chairman of the CPPCC from 2018 to 2023.' },
      { text: 'Hu Chunhua: League first secretary 2006–08. Party secretary of Guangdong from 2012. Vice Premier 2018–23; left the Politburo in 2022.' },
      { text: 'Ling Jihua: Hu Jintao\'s chief of staff as head of the General Office, 2007–12. Moved to the United Front Work Department in September 2012.' },
    ],
    cases: [
      { year: 2012, text: 'March 2012: a fatal crash in Beijing involving a Ferrari, later reported to have been driven by Ling Jihua\'s son. Ling is moved from the General Office that September.' },
      { year: 2014, text: 'December 2014: Ling Jihua placed under investigation by the discipline commission.' },
      { year: 2016, text: 'February 2016: a discipline commission inspection criticises the League as "bureaucratic, administrative, aristocratic and entertainment-oriented". Reports say its central budget is cut sharply that year.' },
      { year: 2016, text: 'July 2016: Ling Jihua sentenced to life in prison for bribery, illegally obtaining state secrets and abuse of power.' },
      { year: 2023, text: 'October 2023: Li Keqiang dies of a heart attack in Shanghai, months after leaving office. Crowds leave flowers at his childhood home in Hefei.' },
    ],
    notes: [
      'League alumni in three provinces exchange New Year greetings by private messenger rather than phone. The habit predates your term.',
      'A retired League cadre keeps a list of former members now at deputy-minister rank. The list has been copied.',
      'The list has 214 names. Thirty-one have been promoted since it was written. Inspectors cannot find a single favour that changed hands, and this is what worries them.',
      'A League-trained provincial governor keeps a second, unpublished set of growth figures. They are lower than the official ones, and more accurate. He shows them only to visitors from Beijing he trusts.',
      'League alumni at a central ministry play badminton every Wednesday. The inspector sent to join them lost every match, learned nothing, and was asked, kindly, how his transfer request was going.',
      'A deputy governor\'s speeches quote the State Council\'s work reports four times as often as your own speeches. His staff say the reports are simply easier to quote.',
      'After its budget was cut, a provincial League committee moved its archive to a university basement. The archive holds personnel evaluations back to 1985, with handwritten comments in the margins.',
      'The margin comments are candid. Several cadres now in your own camp are described as "pliable", and one as "ambitious, watch closely".',
      'A former deputy in the old General Office network kept copies of meeting minutes from 2007 to 2012. The minutes are dull. That copies exist is not.',
      'Two League alumni now serving as provincial secretaries each named the same retired mentor as "the greatest influence on my thinking" in their self-criticism sessions. The mentor is ninety and receives visitors every Thursday.',
      'The Thursday visitors are logged. Read in order, the log looks like a shadow personnel committee.',
      'Asked under questioning what the League network actually wanted, a former official answered: "To be asked." The inspectors recommend taking this seriously.',
    ],
  },
  jiang: {
    codename: 'File 江-1 · The Shanghai Gang',
    overview:
      'Officials who rose under Jiang Zemin, General Secretary from 1989 to 2002, many of them through Shanghai. Jiang kept the chair of the Military Commission until 2004 and remained a kingmaker long after. Strong in propaganda, finance and the coastal provinces. They favour growth, business ties and a say in every appointment.',
    figures: [
      { text: 'Jiang Zemin: Party secretary of Shanghai, then General Secretary 1989–2002 and Military Commission chairman to 2004.' },
      { text: 'Zeng Qinghong: Jiang\'s chief of staff and strategist. Vice President 2003–08. Widely reported to have backed your elevation in 2007.' },
      { text: 'Zhang Dejiang, Liu Yunshan and Zhang Gaoli: Standing Committee members from 2012, often grouped with Jiang\'s network by analysts.' },
      { text: 'Han Zheng: mayor of Shanghai 2003–12 and Party secretary 2012–17, then Standing Committee member and Vice President from 2023.' },
    ],
    cases: [
      { year: 2008, text: '2008: former Shanghai Party secretary Chen Liangyu sentenced to 18 years for bribery and abuse of power, after the city pension fund scandal of 2006.' },
      { year: 2022, text: '30 November 2022: Jiang Zemin dies in Shanghai, aged 96.' },
    ],
    notes: [
      'Several Shanghai financial firms share an accountant who also advises retired officials. The accountant has agreed to talk.',
      'A deputy propaganda official delays your speeches\' front-page placement by a day, every time. Coincidence is not ruled out.',
      'The accountant\'s ledger shows management fees paid by eleven firms to a consultancy with no staff, no website and one office: a flat overlooking the Bund.',
      'The flat is rented by a Hong Kong company whose sole director is the former driver of a retired port official.',
      'The front-page delay is traced to a deputy editor who holds any story "for verification" if it quotes a particular phrase of yours. He says he has always done this. The records say he started in 2013.',
      'A securities firm\'s trading desk bought heavily the day before three separate policy announcements in your first term. Its compliance officer has resigned and moved to Vancouver.',
      'A club for retired cadres in Shanghai has excellent tea and a guest book. Visitors from four ministries have signed it under names that appear in no ministry directory.',
      'A property developer kept a tally of the villas it "lent" to officials\' relatives in the 2000s: ninety-two. The tally was found under a false floor in a sauna.',
      'Most of the developer\'s loans were approved by one bank branch manager, who has retired to the countryside to keep bees. He is happy to talk about bees.',
      'He has started talking about loans.',
      'The consultancy\'s fees peaked in the quarter before each Party Congress. The inspectors\' report calls this, in a rare joke, "election season".',
      'A safe deposit box holds a sealed envelope marked "In case of trouble". Inside: a list of officials who signed off on the pension-fund loans of 2006, and a note in pencil that reads "They all knew."',
    ],
  },
  princelings: {
    codename: 'File 太-1 · The Princelings',
    overview:
      'Children of the revolutionary generation, raised in the leadership compounds and connected by marriage and old friendships. You are one of them: your father, Xi Zhongxun, was a guerrilla leader and Vice Premier. They are not a formal network but share a sense that the Party is their family\'s inheritance, and expect to be consulted.',
    figures: [
      { text: 'Bo Xilai: son of Bo Yibo. Commerce minister, then Party secretary of Chongqing from 2007, where his "red songs" and anti-gang campaigns made him a national figure.' },
      { text: 'Wang Qishan: son-in-law of Vice Premier Yao Yilin. Ran the discipline commission from 2012 to 2017; Vice President 2018–23.' },
      { text: 'Yu Zhengsheng: from a prominent revolutionary family. Shanghai Party secretary, then chairman of the CPPCC 2013–18.' },
      { text: 'Liu Yuan: son of Liu Shaoqi. PLA general who pressed the case against Gu Junshan; stepped down at the end of 2015.' },
    ],
    cases: [
      { year: 2012, text: 'August 2012: Bo Xilai\'s wife, Gu Kailai, given a suspended death sentence for the murder of British businessman Neil Heywood.' },
      { year: 2013, text: 'September 2013: Bo Xilai sentenced to life in prison for bribery, embezzlement and abuse of power.' },
      { year: 2021, text: '2021: Desmond Shum\'s memoir "Red Roulette" describes how elite families and private business became intertwined in the 2000s.' },
    ],
    notes: [
      'The sons and daughters of four retired generals meet monthly at a private club in Beijing. The menu is excellent. The conversation is recorded.',
      'An investment fund registered offshore lists, among its quiet partners, the grandchild of a Long March veteran. The fund\'s returns are implausible.',
      'The fund\'s returns come from buying stakes in firms weeks before they win state contracts. The pattern holds across nine deals.',
      'The club recordings show no plot. The guests mostly complain: about a proposed property tax, about their children\'s visas, and about you. One calls you "the cousin who forgot where he came from".',
      'A general\'s daughter runs a gallery that sells ink paintings by an unknown artist for several million yuan each. Every buyer is a state-owned company. The artist is her driver.',
      'The driver has painted 140 works in three years. The inspectors\' assessment: "genuinely talented, and very fast".',
      'Two old revolutionary families are negotiating a marriage between their grandchildren. The terms under discussion include a seat on a bank\'s board.',
      'Friends of your late father\'s generation keep asking for "just one meeting". Every request comes with a business card from a different company. All the companies use the same accountant.',
      'A memorial event for a revolutionary hero was used to pass round a petition on "collective leadership". It gathered forty signatures. Eleven signers later asked for their names to be removed.',
      'A grandchild of a founding marshal posts photos from a yacht in the Mediterranean on a private account with 23 followers. One of the followers is the inspectorate.',
      'A princeling businessman has hired a man from your old security detail as his head of security. The man reports to the inspectors every week, unprompted.',
      'The families have drawn up their own succession list: three names for 2022, two for 2027. None of them is your choice. All of them are their children.',
    ],
  },
  security: {
    codename: 'File 政-1 · Security and Oil',
    overview:
      'The network built by Zhou Yongkang across three empires: the oil industry, Sichuan province, and the security apparatus. As head of the Political-Legal Commission from 2007 to 2012, Zhou controlled the police, courts and prosecutors, with a "stability maintenance" budget reported to rival the military\'s.',
    figures: [
      { text: 'Zhou Yongkang: general manager of China National Petroleum Corporation, Party secretary of Sichuan 1999–2002, Minister of Public Security 2002–07, Standing Committee member and political-legal chief 2007–12.' },
      { text: 'Jiang Jiemin: chairman of PetroChina\'s parent CNPC, then head of the state assets commission in 2013.' },
      { text: 'Li Dongsheng: vice minister of public security, formerly a senior state television executive.' },
      { text: 'Since 2012 the political-legal chief no longer sits on the Standing Committee.' },
    ],
    cases: [
      { year: 2013, text: 'September 2013: Jiang Jiemin removed as head of the state assets commission and placed under investigation.' },
      { year: 2014, text: 'July 2014: Zhou Yongkang placed under investigation, the first former Standing Committee member to be formally investigated since 1949.' },
      { year: 2015, text: 'June 2015: Zhou Yongkang sentenced to life in prison for bribery, abuse of power and intentionally disclosing state secrets.' },
      { year: 2015, text: 'October 2015: Jiang Jiemin sentenced to 16 years and former Sichuan deputy Party secretary Li Chuncheng to 13 years, both for bribery and abuse of power.' },
      { year: 2016, text: 'January 2016: Li Dongsheng sentenced to 15 years for bribery.' },
    ],
    notes: [
      'A provincial public security bureau still routes part of its "stability" budget through a consultancy owned by a former oil executive.',
      'Two local police chiefs have asked, separately, whether their old phone numbers are still being listened to. They are.',
      'The same consultancy sold surveillance cameras to seven counties at three times the market price. Two of the counties have no record of receiving any cameras.',
      'A retired oil executive keeps a collection of rare jade in a villa in Sichuan. The catalogue lists the donors by their initials. Inspectors are working through the alphabet.',
      'A senior prosecutor\'s doctoral thesis was written by a team at a police academy. They were paid in apartments.',
      'A county "stability maintenance" office kept files on 3,000 petitioners and on 40 Party officials. The officials\' files are thicker.',
      'Several of those 40 officials are now on your side. Their files have gone missing from the archive.',
      'A hotel run by a police chief\'s companion stocks its minibars with spirits from a seized-goods warehouse. The warehouse inventory has not balanced since 2009.',
      'Inspectors have found a private network of retired officers once paid to watch serving officials. It reports to no one now, but its members still file reports, to a mailbox nobody empties.',
      'Someone has started emptying the mailbox again.',
      'A coded address book from a former official\'s safe uses oilfield names for people. One name, "Daqing", appears forty times.',
      '"Daqing" is not a person. It is a meeting. Its minutes describe a contingency plan for "an unexpected change at the top", drawn up before 2012. Nobody admits to having read it.',
    ],
  },
  pla: {
    codename: 'File 军-1 · The Old Brass',
    overview:
      'Senior officers promoted under the former Military Commission vice-chairmen Xu Caihou and Guo Boxiong, who ran the armed forces day to day under Hu Jintao. Officials and reporters later described a market in which ranks and posts were bought. The reforms of 2015–16 broke up their old power bases.',
    figures: [
      { text: 'Xu Caihou: Military Commission vice-chairman 2004–12, responsible for personnel.' },
      { text: 'Guo Boxiong: Military Commission vice-chairman 2002–12.' },
      { text: 'Gu Junshan: lieutenant general and deputy head of the General Logistics Department, in charge of military land and construction.' },
    ],
    cases: [
      { year: 2014, text: 'June 2014: Xu Caihou expelled from the Party for taking bribes in exchange for promotions. He dies of cancer in March 2015, before trial.' },
      { year: 2015, text: 'August 2015: Gu Junshan given a suspended death sentence for embezzlement, bribery, misuse of public funds and abuse of power.' },
      { year: 2016, text: 'January–February 2016: the four general departments are abolished and the seven military regions replaced by five theatre commands.' },
      { year: 2016, text: 'July 2016: Guo Boxiong sentenced to life in prison for bribery.' },
      { year: 2024, text: 'June 2024: former defence ministers Li Shangfu and Wei Fenghe expelled from the Party, after a purge that began in the Rocket Force in 2023.' },
    ],
    notes: [
      'A retired colonel keeps a ledger of what each promotion in his old military region cost. He would like to discuss his pension.',
      'A logistics depot lists 400 more trucks than its commander can find.',
      'The colonel\'s ledger prices a division command above a regiment, as you would expect, and a staff post in Beijing above both. Prices, he notes, rose faster than the economy.',
      'The 400 trucks are found, repainted in civilian colours, working for a construction firm chaired by a former logistics officer.',
      'A naval base signed a repair contract for a ship that was decommissioned in 2004. The repairs were completed on time.',
      'Military land in a coastal city was leased out for a golf course, a hotel and a wine cellar. The cellar holds 6,000 bottles and a register of who drank them.',
      'The register is thorough. Some of the names now command theatres.',
      'A missile brigade\'s fuel requisitions match a brigade twice its size. Its readiness reports match one half its size.',
      'Several senior officers have published essays on the army\'s absolute loyalty to the Party that are identical apart from the author\'s name. The template came from a ghost-writing service that also works for their rivals.',
      'A political commissar keeps a cabinet of the gifts he has received: calligraphy, watches, a gold-plated model aircraft carrier. He says it reminds him to resist temptation.',
      'In the month the military reforms were announced, a dozen officers took out life insurance naming relatives living abroad as beneficiaries.',
      'A memo drafted in a theatre headquarters asks, in careful language, what the army\'s duty would be "if the Party centre were divided". The memo was never sent. It was never shredded either.',
    ],
  },
  elders: {
    codename: 'File 元-1 · The Elders',
    overview:
      'Retired leaders who still expect to be heard, above all at the summer gathering at the seaside resort of Beidaihe. They have no office and no vote, but their approval, or silence, shapes how the Party sees you. They guard the informal rules: collective leadership, retirement ages and term limits.',
    figures: [
      { text: 'Jiang Zemin and Hu Jintao: your two predecessors as General Secretary.' },
      { text: 'Zhu Rongji: Premier 1998–2003, the reformer who took China into the WTO.' },
      { text: 'Song Ping: born 1917, the patron who helped launch Hu Jintao\'s career. Still attending Party events past his 100th birthday.' },
      { text: 'The informal retirement rule known as "seven up, eight down" (七上八下): leaders aged 67 may be promoted at a Congress, those aged 68 retire.' },
    ],
    cases: [
      { year: 2018, text: 'March 2018: the National People\'s Congress removes the two-term limit on the presidency.' },
      { year: 2022, text: '22 October 2022: Hu Jintao is led out of the closing session of the 20th Party Congress in front of the cameras. State media later say he was unwell.' },
    ],
    notes: [
      'No investigations into the elders are on file. The elders are not investigated; they are consulted.',
      'The guest list for this year\'s Beidaihe dinners has been obtained. Two names are missing from it. Two new ones have been added.',
      'The staff at Beidaihe privately grade each dinner "warm", "correct" or "cold". Your last three have been "correct".',
      'A retired leader\'s calligraphy hangs in thirty provincial offices. When one governor hung yours beside it, he received four phone calls in a single afternoon.',
      'A retired vice-premier is writing his memoirs. A draft chapter on the 2012 transition has been read by three people. One of them was an inspector.',
      'The chapter is generous to you. One footnote is not.',
      'An elder\'s former secretaries hold a reunion every year. Between them they have staffed six ministries. They pose for the photograph in order of seniority; this year, two of them moved up.',
      'The elders\' medical reports are state secrets. So are the hospital\'s visitor logs. The logs are more informative.',
      'More serving officers attended a retired general\'s 95th birthday than the army\'s 1 August reception. The cake was shaped like a tank.',
      'An elder\'s grandchild applied to a foreign university with a reference signed by a serving Politburo member. The member does not remember signing it.',
      'The elders have a private nickname for you. The inspectors have heard it three times and decline to put it in writing.',
      'An unsent handwritten letter from an elder to the Standing Committee warns against "one man\'s word becoming the Party\'s word". It is dated the day after the next Party Congress.',
    ],
  },
};
