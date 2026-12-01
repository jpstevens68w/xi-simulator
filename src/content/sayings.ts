// Real quotations, shown on cards. Only words Xi is on record as saying, with the year and occasion.
// English follows official or widely used translations (The Governance of China, Xinhua, China Daily).
// Before adding one, check it against an official source. Never invent a quotation.

export interface Saying {
  cn: string;
  en: string;
  year: number;
  occasion: string;
}

export const SAYINGS: Record<string, Saying> = {
  iron: { cn: '打铁还需自身硬', en: 'To forge iron, one must be strong oneself.', year: 2012, occasion: 'First press appearance as General Secretary, 15 November' },
  empty_talk: { cn: '空谈误国，实干兴邦', en: 'Empty talk harms the country; hard work makes it flourish.', year: 2012, occasion: 'Visit to "The Road to Rejuvenation" exhibition' },
  dream: { cn: '实现中华民族伟大复兴，就是中华民族近代以来最伟大的梦想', en: 'Realizing the great rejuvenation of the Chinese nation is the greatest dream of the Chinese nation in modern times.', year: 2012, occasion: '"The Road to Rejuvenation" exhibition' },
  tigers: { cn: '老虎、苍蝇一起打', en: 'Tigers and flies must be fought together.', year: 2013, occasion: 'Plenary session of the discipline commission, January' },
  cage: { cn: '把权力关进制度的笼子里', en: 'Power should be caged by the system.', year: 2013, occasion: 'Plenary session of the discipline commission, January' },
  shoes: { cn: '鞋子合不合脚，自己穿了才知道', en: 'Only the wearer knows whether the shoes fit.', year: 2013, occasion: 'Speech at the Moscow State Institute of International Relations' },
  pacific: { cn: '宽广的太平洋有足够空间容纳中美两个大国', en: 'The vast Pacific Ocean has enough space for the two large countries of China and the United States.', year: 2013, occasion: 'Meeting with the US President at Sunnylands' },
  green: { cn: '绿水青山就是金山银山', en: 'Lucid waters and lush mountains are invaluable assets.', year: 2005, occasion: 'Visit to Yucun village, Anji, Zhejiang' },
  story: { cn: '讲好中国故事，传播好中国声音', en: 'Tell China\'s story well and make China\'s voice heard.', year: 2013, occasion: 'National conference on publicity work, August' },
  reform: { cn: '改革开放只有进行时没有完成时', en: 'Reform and opening up is always in progress and never complete.', year: 2013, occasion: 'Politburo study session, January' },
  new_normal: { cn: '新常态', en: 'The new normal.', year: 2014, occasion: 'Inspection tour of Henan, May' },
  community: { cn: '构建人类命运共同体', en: 'Build a community with a shared future for mankind.', year: 2013, occasion: 'Speech in Moscow; later in the Party constitution' },
  fight_win: { cn: '能打仗、打胜仗', en: 'Able to fight and win wars.', year: 2013, occasion: 'Plenary meeting of the PLA delegation at the NPC' },
  four_confidences: { cn: '道路自信、理论自信、制度自信、文化自信', en: 'Confidence in our path, our theory, our system and our culture.', year: 2016, occasion: 'Party\'s 95th anniversary, 1 July' },
  houses: { cn: '房子是用来住的、不是用来炒的', en: 'Houses are for living in, not for speculation.', year: 2016, occasion: 'Central Economic Work Conference, December' },
  sleeves: { cn: '撸起袖子加油干', en: 'Roll up our sleeves and work hard.', year: 2017, occasion: 'New Year address' },
  original: { cn: '不忘初心，牢记使命', en: 'Stay true to our original aspiration and keep our mission firmly in mind.', year: 2017, occasion: 'Report to the 19th Party Congress' },
  leads_all: { cn: '党政军民学，东西南北中，党是领导一切的', en: 'The Party exercises overall leadership over all areas of endeavor in every part of the country.', year: 2017, occasion: 'Report to the 19th Party Congress' },
  stability: { cn: '稳中求进', en: 'Seek progress while maintaining stability.', year: 2016, occasion: 'Central Economic Work Conference keynote' },
};
