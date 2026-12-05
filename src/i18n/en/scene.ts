// Strings for the meeting scene around the event card (src/ui/scene.tsx):
// the presenter's opening line, the source formats and the objections members raise.

export const scene = {
  ui: {
    sceneYou: 'You',
    sceneChair: 'Chair',
    sceneAgreed: '同意',
    sceneNoObjection: 'No objections around the table.',
    sceneHoverHint: 'Point at an option to see how the room reacts.',
    sceneSilent: 'looks at the papers',
  },
  /** What the presenter says as they table the item, by source format. */
  intro: {
    directive: ['Comrade General Secretary, the next item on the agenda.', 'A draft for the meeting to consider.', 'The General Office has circulated this one. It needs a decision today.'],
    neican: ['This came up through Xinhua\'s internal channel. It is not in any newspaper.', 'An internal reference report. Leaders\' eyes only.', 'Our reporters filed this one quietly. You should read it before anyone else does.'],
    cable: ['Our embassy sent this overnight.', 'Cable traffic from abroad. It changes the picture.', 'The Foreign Ministry flagged this one as urgent.'],
    leak: ['Our people obtained a copy of this cable. They do not know we have it.', 'A foreign embassy\'s cable. Read what they really think of us.'],
    flash: ['Flash traffic from the theatre command.', 'The Joint Staff wants an answer before dawn.'],
    weibo: ['This is trending. The censors are holding it, for now.', 'Screenshots from this afternoon. It has been reposted a million times.', 'The public opinion office says this one will not go away by itself.'],
    phone: ['…Are you there? Good. Listen carefully.', 'I am sorry for the hour. This cannot wait until morning.'],
  },
  formats: {
    directive: { label: 'Central Committee document', cn: '中共中央文件' },
    neican: { label: 'Internal Reference', cn: '内部参考', publisher: 'Xinhua News Agency · for leading comrades only', classified: '绝密', issue: 'Issue {n}, {year}' },
    cable: { label: 'Cable', cn: '密电', from: 'FM: PRC EMBASSY', to: 'TO: MFA BEIJING', classified: '机密 · CONFIDENTIAL' },
    leak: { label: 'Leaked cable', cn: '截获', from: 'FM: ████ EMBASSY BEIJING', to: 'TO: ████ CAPITAL', classified: 'SENSITIVE // NOFORN', note: 'Obtained by the Ministry of State Security' },
    flash: { label: 'Flash telegram', cn: '军委急电', from: 'FM: CMC JOINT STAFF', to: 'TO: CHAIRMAN CMC', classified: '特急 · FLASH' },
    weibo: { label: 'Public opinion digest', cn: '舆情快报', trending: 'Hot search #{n}', reposts: 'Reposts', comments: 'Comments', likes: 'Likes', handle: 'netizen', time: '2 hours ago', note: 'Screenshot attached by the Propaganda Department' },
    phone: { label: 'Red phone transcript', cn: '红机 · 通话记录', you: 'YOU', note: 'Not for the minutes' },
  },
  /** Fictional social-media handles for the Weibo screenshots, by presenting character. */
  handles: {
    aunt_zhang: '@广场舞张阿姨',
    lucy_hou: '@LucyHou_founder',
    director_bai: '@吃瓜群众2049',
    li_keqiang: '@北京雾霾观察',
    chief_of_staff: '@热心市民小王',
    default: '@用户7731905',
  } as Record<string, string>,
  /** Objections a bloc raises, in its own voice. */
  objections: {
    xi: ['With respect, this is not the line we agreed on.', 'This will be read as weakness.'],
    tuanpai: ['The provinces cannot carry this.', 'Ordinary people will pay for this. We should hear from the grassroots first.', 'Collective leadership means we discuss before we decide.'],
    jiang: ['Shanghai will not like this. Neither will the markets.', 'Business confidence is fragile enough already.', 'Let us not throw away what reform has built.'],
    princelings: ['Our fathers did not build this country to see it done by halves.', 'This lacks resolve.'],
    security: ['Stability comes first. This opens a door we cannot close.', 'Public security cannot guarantee order if we do this.'],
    pla: ['The army must not be an afterthought.', 'Our officers will ask why they were not consulted.', 'This leaves our flank exposed.'],
    elders: ['The old comrades will hear of this at Beidaihe.'],
  },
  /** Prototype Bravo: the room seen from your chair (src/ui/bravo.tsx). */
  bravo: {
    switchLabel: 'Event card prototype',
    names: { alpha: 'Alpha', bravo: 'Bravo' },
    alt: 'Qinzheng Hall, seen from your chair at the head of the table: six members of the Standing Committee around a lacquered table, tea cups, a microphone, and the briefing paper under your hands.',
    cmcAlt: 'The Central Military Commission meeting room: the red Bayi star above a Great Wall painting, red flags, and six officers in army, navy and air force uniform around a long table.',
    jingxiAlt: 'A conference hall at the Jingxi Hotel: long tables in green cloth with name cards and microphones, a red banner on the far wall, rows of officials, and winter trees beyond tall windows.',
    hallAlt: 'The Great Hall of the People seen from the rostrum: the red star in the ceiling, two balconies and the floor filled with thousands of delegates, some in ethnic dress or uniform, red flags at both sides.',
    routing: 'Submitted by',
    roomHint: 'Tap an option to hear how the room reacts.',
    slip: 'Your instruction',
    hint: 'Tap an option to hear the room. Tap it again, or press the microphone, to sign.',
    sign: 'Sign it',
    announce: 'Announce',
    micIdle: 'Choose first',
    sealed: 'Circled and read',
    minutes: 'Minutes of the meeting',
    /** 2012, before you take office: you advise from a side seat; the chair decides. */
    advise: {
      alt: 'Qinzheng Hall in 2012, seen from a seat partway down the table: the outgoing General Secretary in the chair at the head, Standing Committee members on both sides, tea cups and red folders.',
      slip: 'Your view',
      hint: 'You are not in the chair yet. Tap an option to weigh it, then pass your note up the table.',
      sign: 'Pass the note',
      mic: 'Not your chair yet',
      quiet: 'Nobody looks your way. Not yet.',
      chair: 'The chair',
      chairRole: 'General Secretary, until November',
      chairLine: 'Noted. Your view goes into the minutes.',
      minutes: 'Minutes, as the chair summed up',
    },
    /** The red phone, in your office: the handset is where you answer. */
    phone: {
      alt: 'Your office after midnight: a green desk lamp, the red phone with its handset off the cradle, tea, folders and reading glasses on the desk, and Zhongnanhai dark outside the window.',
      answer: 'Give your answer',
      idle: 'Listen',
      hint: 'Tap an option to weigh it. Tap it again, or press the handset, to give your answer.',
    },
    /** The move to the head of the table on the first card after you take office. */
    seat: {
      date: '15 November 2012',
      line: 'You leave your old seat and walk to the head of the table. The room stands until you sit down.',
      skip: 'Skip to your new chair',
    },
    stance: {
      idle: 'Waiting to hear what you decide.',
      support: 'Nods. They will back this.',
      oppose: 'Frowns. They will vote against this.',
      silent: 'Looks at the papers. They will not fight it.',
    },
  },
  /** Objections tied to the meter an option hurts most. */
  meterObjections: {
    mood: 'The people will feel this. Petitions will double.',
    economy: 'Growth will pay for this, and growth is what keeps us here.',
    military: 'The generals will take this badly.',
    international: 'The world will read this the wrong way.',
    power: 'This weakens the centre. Others will notice.',
  },
};
