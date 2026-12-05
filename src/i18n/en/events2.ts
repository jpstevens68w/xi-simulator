// English text for v2 events (src/content/events2.ts). Historical facts follow official announcements,
// court verdicts and major press reporting. Player choices are the counterfactual part.
import type { EventText } from '../../engine/types';

export const events2: Record<string, EventText> = {
  pro_bo: {
    title: 'The Chongqing Affair',
    text: 'February 2012. Chongqing\'s police chief, Wang Lijun, has fled to the US consulate in Chengdu. Within weeks his boss, the charismatic Party chief Bo Xilai, is removed. Bo\'s wife, Gu Kailai, will be convicted of murdering a British businessman. Bo himself will be expelled and tried. The Standing Committee wants your view on how the case should be handled.',
    choices: {
      public: { label: 'A full, public prosecution', result: 'You back an open case. Bo will be sentenced to life in 2013 for bribery, embezzlement and abuse of power.' },
      quiet: { label: 'Keep it inside the Party as far as possible', result: 'You counsel discretion. The trial will happen anyway, with a carefully managed microblog.' },
    },
  },
  pro_family: {
    title: 'Following the Money',
    text: 'June 2012. Bloomberg News publishes an investigation into the business interests of your extended family. It traces investments by your older sister, her husband and their daughter in companies with total assets of $376 million, plus property in Hong Kong. It also reports that no assets were traced to you, your wife or your daughter, and finds no indication of wrongdoing by you or your relatives.',
    choices: {
      divest: { label: 'Ask your relatives to sell their holdings', result: 'A quiet word is had. What the relatives think of it is not recorded.' },
      block: { label: 'Block the outlet\'s website', result: 'Bloomberg\'s website is blocked in China, as historically happened. Foreign editors take note.' },
      silence: { label: 'Say nothing', result: 'The story fades from the news. It does not fade from the files of your rivals.' },
    },
  },
  pro_ling: {
    title: 'A Car Crash in Beijing',
    text: 'September 2012. Ling Jihua, Hu Jintao\'s chief of staff, is moved to a lesser post after a fatal Ferrari crash involving his son was covered up. Ling is one of Hu\'s closest men.',
    choices: {
      leave_to_hu: { label: 'Leave it to Hu to handle his own aide', result: 'Hu is grateful for your discretion. Ling keeps a seat, for now.' },
      press: { label: 'Quietly press for a deeper look', result: 'A file is opened. Ling will be investigated in 2014 and sentenced to life in 2016.' },
    },
  },
  pro_handover: {
    title: 'The Handover',
    text: 'November 2012. Hu Jintao will hand you the Party and the Military Commission in one go, unlike his own predecessor. The new Standing Committee is being finalized, and the networks of former leader Jiang Zemin are well represented.',
    choices: {
      thank: { label: 'Thank Hu publicly and promise continuity', result: 'Hu leaves with dignity. The Youth League network relaxes.' },
      own_agenda: { label: 'Accept quietly and prepare your own agenda', result: 'You say little and listen a great deal.' },
      jiang: { label: 'Court Jiang Zemin\'s network for support', result: 'An old man in Shanghai is pleased. Hu\'s people notice.' },
    },
  },
  two_sessions: {
    title: 'The Two Sessions',
    text: 'March in Beijing: the National People\'s Congress and its advisory twin gather in the Great Hall. Premier Li Keqiang must announce this year\'s growth target in the Government Work Report.',
    choices: {
      ambitious: { label: 'Set an ambitious target', result: 'The target is announced to warm applause. Provinces quietly add a point to their own.' },
      realistic: { label: 'Set a lower, realistic target', result: 'Economists approve. Provincial chiefs worry about their promotions.' },
    },
  },
  cewc: {
    title: 'Central Economic Work Conference',
    text: 'December. The Party\'s top economic meeting sets the tone for next year. Liu He has three keynotes ready.',
    choices: {
      stability: { label: '"Seek progress while maintaining stability"', result: 'The phrase leads every newspaper. Everyone agrees that stability is good.' },
      market: { label: 'Deepen market reform', result: 'Reformers are encouraged. State-firm bosses ask for clarification.' },
      stimulus: { label: 'Another round of stimulus', result: 'Local governments break ground on everything. The debt grows.' },
    },
  },
  polileg_downgrade: {
    title: 'The Security Czar\'s Seat',
    text: 'The head of the Political-Legal Commission, which runs police, courts and prosecutors, has sat on the Standing Committee for a decade. The new line-up could leave the post out.',
    choices: {
      downgrade: { label: 'Take the security chief off the Standing Committee', result: 'The security apparatus loses its seat at the top table, as it historically did. Its old network is unhappy.' },
      keep: { label: 'Keep the seat', result: 'The security apparatus keeps its voice. It is grateful, and powerful.' },
    },
  },
  surnamed_party: {
    title: 'Surnamed Party',
    text: 'You are touring the newsrooms of People\'s Daily, Xinhua and CCTV. A screen reads: "CCTV\'s family name is Party. We are absolutely loyal."',
    choices: {
      surnamed: { label: '"Party media must be surnamed Party"', result: 'Editors across the country understand perfectly.' },
      loosen: { label: 'Allow a little more room for investigative reporting', result: 'A few critical stories run. Some local officials are embarrassed.' },
    },
  },
  guard_bureau: {
    title: 'Who Guards the Guards',
    text: 'The Central Guard Bureau protects the top leaders and their compound at Zhongnanhai. A new director is needed.',
    choices: {
      loyalist: { label: 'Appoint a trusted aide from your own security detail', result: 'Your own man now commands the guards. Colleagues note who is guarding whom.' },
      professionals: { label: 'Let the professionals choose', result: 'A career officer is promoted. The elders approve.' },
    },
  },
  mss_chief: {
    title: 'State Security',
    text: 'The Ministry of State Security, China\'s civilian intelligence service, needs a new minister. One candidate comes from the discipline commission.',
    choices: {
      ccdi_man: { label: 'Appoint the discipline commission veteran', result: 'An anti-corruption investigator now runs the spies, as historically happened.' },
      incumbent: { label: 'Promote from within the ministry', result: 'The ministry looks after its own.' },
    },
  },
  pap_reform: {
    title: 'The Armed Police',
    text: 'The People\'s Armed Police, hundreds of thousands strong, answers to both the State Council and the Military Commission. General Zhao proposes placing it under the Commission alone.',
    choices: {
      under_cmc: { label: 'Place it under the Military Commission', result: 'From 1 January 2018 the armed police answer to the Commission, which you chair.' },
      leave: { label: 'Keep the dual command', result: 'Provincial security chiefs keep their own force.' },
    },
  },
  four_consciousnesses: {
    title: 'The Four Consciousnesses',
    text: 'Director Bai proposes a new formula for cadres: political consciousness, big-picture consciousness, core consciousness and alignment consciousness. In short: know where the core is, and align with it.',
    choices: {
      all_cadres: { label: 'Require every cadre to study them', result: 'Study sessions are held in 4 million Party branches. Attendance is excellent.' },
      politburo_only: { label: 'Keep it to the Politburo for now', result: 'The formula appears in a communiqué and is quietly memorized.' },
    },
  },
  xu_caihou: {
    title: 'A General in the Dock',
    text: 'Xu Caihou, recently retired vice-chairman of the Military Commission, is under investigation for taking bribes in exchange for promotions. He is gravely ill.',
    choices: {
      expel: { label: 'Expel him and hand him to military prosecutors', result: 'Xu is expelled from the Party, as historically announced. Officers across the army reconsider their promotion paperwork.' },
      retire: { label: 'Let illness close the case quietly', result: 'The case goes no further. The army is relieved, and remembers.' },
    },
  },
  ling_purge: {
    title: 'The Former Chief of Staff',
    text: 'Investigators have a file on Ling Jihua, Hu Jintao\'s former chief of staff, now head of the United Front Work Department.',
    choices: {
      investigate: { label: 'Open a formal investigation', result: 'Ling is placed under investigation. He will be sentenced to life for bribery and illegally obtaining state secrets.' },
      spare: { label: 'Spare him out of respect for Hu', result: 'Ling keeps his post. Hu\'s network breathes again.' },
    },
  },
  zhou_verdict: {
    title: 'The Verdict on Zhou Yongkang',
    text: 'The former security chief has been convicted of bribery, abuse of power and leaking state secrets. He is the most senior official tried since the Gang of Four.',
    choices: {
      televise: { label: 'Show the verdict on the evening news', result: 'A grey-haired Zhou hears his life sentence on CCTV. Nobody in the Politburo misses the message.' },
      bulletin: { label: 'Release a short Xinhua bulletin', result: 'Three paragraphs. The elders appreciate the restraint.' },
    },
  },
  guo_boxiong: {
    title: 'The Second General',
    text: 'Guo Boxiong, the other former vice-chairman of the Military Commission, is now under investigation.',
    choices: {
      expel: { label: 'Expel him and prosecute', result: 'Guo will be sentenced to life for bribery. Both of Hu\'s top generals are now gone.' },
      retire: { label: 'Close the case with a reprimand', result: 'Guo keeps his pension. The old guard owes you one.' },
    },
  },
  sun_zhengcai: {
    title: 'The Chongqing Successor',
    text: 'Sun Zhengcai, Party chief of Chongqing and widely tipped for the next leadership, is accused by investigators of serious violations of discipline.',
    choices: {
      remove: { label: 'Remove him before the Congress', result: 'Sun is replaced by Chen Min\'er, your former propaganda chief in Zhejiang, and will be sentenced to life for bribery.' },
      keep: { label: 'Let him stay', result: 'Sun keeps his post and his ambitions.' },
    },
  },
  pers_discipline: {
    title: 'After Wang Qishan',
    text: 'The anti-corruption chief is 69. The unwritten rule, "seven up, eight down", says those 68 or older at a Congress retire. Who runs the discipline commission next?',
    choices: {
      wang_stays: { label: 'Keep Wang Qishan, despite the age rule', result: 'The norm bends. Everyone wonders which norm is next.' },
      zhao_leji: { label: 'Promote Zhao Leji (historical)', result: 'Zhao, an old Shaanxi hand, takes over the commission.' },
      youth_league: { label: 'Give it to a Youth League figure', result: 'A gesture of balance. The commission becomes slightly less frightening.' },
    },
  },
  pers_heir: {
    title: 'An Heir Apparent?',
    text: 'Since the 1990s, each Congress has signaled the next leader by promoting a younger man to the Standing Committee. Candidates include Hu Chunhua of the Youth League and Chen Min\'er, who ran propaganda for you in Zhejiang.',
    choices: {
      no_heir: { label: 'Promote no one young (historical)', result: 'The new line-up has no obvious successor. The question hangs over the next decade.' },
      hu_chunhua: { label: 'Elevate Hu Chunhua', result: 'The Youth League has a crown prince. So do your rivals.' },
      chen_miner: { label: 'Elevate Chen Min\'er', result: 'Your former Zhejiang subordinate is now first in line. The elders frown.' },
    },
  },
  pers_slate: {
    title: 'The Remaining Seats',
    text: 'Two more Standing Committee seats remain. The historical choice was Wang Huning, the Party\'s chief theorist, and Han Zheng of Shanghai.',
    choices: {
      historical: { label: 'Wang Huning and Han Zheng (historical)', result: 'A theorist and a Shanghai manager join the top seven.' },
      loyalists: { label: 'Two loyalists from your own network', result: 'The top table is now firmly yours. The Jiang network is now firmly displeased.' },
      balanced: { label: 'One seat each to the main networks', result: 'A careful balance. Nobody is delighted, nobody is humiliated.' },
    },
  },
  tianjin: {
    title: 'The Red Phone: Tianjin',
    text: 'The red phone rings at midnight. A chemical warehouse at the port of Tianjin has exploded. The death toll will reach 173, many of them firefighters. The warehouse\'s owners had political connections.',
    choices: {
      open: { label: 'Order a full investigation and hold officials accountable', result: 'Dozens of officials and executives will be punished. The report is published.' },
      control: { label: 'Control the coverage first', result: 'Websites are closed and reporters kept away. The anger moves online.' },
    },
  },
  midnight_general: {
    title: 'The Red Phone: A General Calls',
    text: 'General Zhao calls on the red phone late at night. Officers who lost their posts in the reorganization are talking among themselves, and some of the talk is about you.',
    choices: {
      pay: { label: 'Raise officers\' pay and pensions', result: 'Grumbling becomes gratitude, at a price.' },
      inspectors: { label: 'Send in the discipline inspectors', result: 'The talk stops. So does some of the enthusiasm.' },
    },
  },
  the_fixer: {
    title: 'The Red Phone: A Fixer',
    text: 'A fictional what-if. Madam Su, a businesswoman who brokers deals between officials\' families and developers, has been arranging a land deal for the relatives of a retired leader. Your chief of staff asks what to do.',
    choices: {
      look_away: { label: 'Look away. The elders are pleased.', result: 'The deal closes. The elders are warm toward you, and Madam Su knows your number.' },
      detain: { label: 'Have the discipline commission detain her', result: 'Madam Su disappears into custody. Her files prove very interesting.' },
      use: { label: 'Use what she knows against your rivals', result: 'Her ledgers make excellent reading. Some pages mention your own people.' },
    },
  },
  too_close: {
    title: 'Too Close to Home',
    text: 'A fictional what-if. Investigators have found that Governor Lin, an old colleague of yours from Fujian, took bribes for years. The campaign has reached your own network.',
    choices: {
      prosecute: { label: 'Prosecute him. Nobody is above discipline.', result: 'The public is impressed. Your old colleagues are frightened.' },
      retire: { label: 'Retire him quietly', result: 'Lin retires "for health reasons". The file stays in a drawer.' },
    },
  },
};
