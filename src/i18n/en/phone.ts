// English text for the red phone as a tool (src/content/phone.ts, src/engine/phone.ts).
// The officers in the incoming calls are fictional. Lines belong to blocs, never to a real person.
import type { EventText } from '../../engine/types';
import type { ChoiceQuips } from './quips';

export const phoneEvents: Record<string, EventText> = {
  ph_plot: {
    title: 'The Red Phone: A Proposal',
    text: 'A senior figure from the {plotter} calls after midnight. The {target} have grown too comfortable, they say. Move against them together, and the seats they lose will not go to waste. Nobody else needs to know about this call.',
    choices: {
      join: {
        label: 'Join them. The {target} have it coming.',
        result: 'The {target} lose seats and suspect who helped. The {plotter} now think of you as a partner.',
      },
      feign: {
        label: 'Say yes, then tell the inspectors everything',
        result: 'The {plotter}\'s man repeats the plan to your inspectors, word for word. The {target} owe you, and the {plotter} file gets thicker.',
        failResult: 'The {plotter} smell a trap and drop the plan. They will not call you again soon.',
      },
      report: {
        label: 'Take it to the Politburo',
        result: 'You read the call into the record. The {target} are grateful, the {plotter} humiliated, and the rest of the room notes that you keep the rules.',
      },
    },
  },
  ph_mil_purge: {
    title: 'The Red Phone: The Inspectors Are Coming',
    text: 'General Zhao calls at two in the morning. The discipline inspectors are about to take Lieutenant General Gao Wenhai, a group army commander (a fictional officer). Gao has friends, the general says, and the friends have tanks. What should he tell them?',
    choices: {
      shield: { label: 'Tell them it stops with Gao\'s deputies', result: 'The inspectors take two colonels and a quartermaster. Gao keeps his command and owes you. The barracks breathe out.' },
      press_on: { label: 'The investigation goes all the way', result: 'Gao is taken from his headquarters at dawn. His friends say nothing, which is what worries General Zhao.' },
      names: {
        label: 'Ask the general to name names first',
        result: 'The general names five officers, all with thick files. You now know more about the army than it knows about itself.',
        failResult: 'The general hangs up and calls his friends instead. By morning the whole command knows you asked.',
      },
    },
  },
  ph_mil_tempo: {
    title: 'The Red Phone: The Tempo in the Strait',
    text: 'Admiral Shen calls from the Eastern Theater. The fleet is ready, he says, and the officers are restless. He wants more exercises around the island, closer in, more often. Or he wants to know why not.',
    choices: {
      faster: { label: 'More drills, closer in', result: 'Carrier groups circle the island every month. The officers are delighted. Washington is not.' },
      hold: { label: 'Keep the current tempo', result: 'The admiral says "understood" in the voice officers use when they mean the opposite.' },
      slower: { label: 'Ease off for now', result: 'The drills thin out. Taipei notices, and so does every wardroom in the fleet.' },
    },
  },
  ph_mil_loyalty: {
    title: 'The Red Phone: An Offer of Loyalty',
    text: 'Major General Fang Lei (a fictional officer), a rising commander, calls you directly, skipping three levels of the chain of command. He would like a seat on the Military Commission. In return, he says, his division answers to you and you alone.',
    choices: {
      promote: { label: 'Promote him. Loyalty is scarce.', result: 'Fang gets his seat. Older generals note that a phone call is now a career path.' },
      decline: { label: 'Thank him and hang up', result: 'Fang apologizes for the hour. He will try someone else.' },
      report: { label: 'Report the call to the discipline commission', result: 'Fang loses his command for factional activity. The army learns your number is not for sale, and resents the lesson.' },
    },
  },
  ph_mil_shots: {
    title: 'The Red Phone: Shots Fired',
    text: 'General Zhao again, after midnight. On a border exercise, a regiment commander (a fictional officer) ordered live fire without orders. Nobody was hurt, but a neighbor\'s patrol was close enough to film it. The footage will be online by breakfast.',
    choices: {
      cover: { label: 'Call it a scheduled exercise', result: 'The Foreign Ministry calls it routine training. Nobody abroad believes it. The regiment keeps its colonel.' },
      court_martial: { label: 'Court-martial the commander', result: 'The colonel is tried within a week. The army takes it as a lesson about who gives orders. Some take it as an insult.' },
    },
  },
};

export const quipsPhone: Record<string, Record<string, ChoiceQuips>> = {
  ph_mil_purge: {
    shield: { pla: 'Thank you. The army cleans its own house, gently.', aside: { security: 'Two colonels and a quartermaster. The usual tithe.' } },
    press_on: { pla: 'Gao fought for this country. Now his own side comes for him at dawn?', aside: { princelings: 'A general is a cadre with a uniform. The rules apply.' } },
    names: { pla: 'You want a general to inform on his comrades. Do you know what that costs a man?' },
  },
  ph_mil_tempo: {
    faster: { pla: 'At last. The fleet was not built to sit in port.', aside: { tuanpai: 'Closer in, more often. Until the day someone misjudges a distance.' } },
    hold: { pla: 'Same drills, same lines. The Americans have learned the schedule.' },
    slower: { pla: 'Ease off? Taipei will read it as a gift.', aside: { jiang: 'Quieter waters are good for shipping. Somebody should say it.' } },
  },
  ph_mil_loyalty: {
    promote: { pla: 'A fighting general on the Commission. The officers will take note.', aside: { security: 'A division that answers to one man. Interesting precedent.' } },
    decline: { pla: 'A young officer reaches out, and you hang up on him.' },
    report: { pla: 'Reporting a comrade for a phone call. The army will remember that.' },
  },
  ph_mil_shots: {
    cover: { pla: 'Good. The army does not hang its own over an exercise.' },
    court_martial: { pla: 'A colonel tried in a week, over a drill. Our enemies never treated us like that.' },
  },
};

export const phoneUi = {
  call: 'Call',
  hangUp: 'Hang up',
  ringsOut: 'Rings out',
  ringsOutHint: 'They no longer pick up. A faction that stops answering has stopped trusting you: an early warning, whatever your reports say.',
  pledged: 'Pledged',
  pledgedHint: 'They agreed on the phone to stay quiet on the next item they would oppose this quarter.',
  promise: 'You promised {offer} until {date}',
  grudge: 'Broke your word ×{n}',
  grudgeHint: 'They remember. Two broken promises and they stop answering.',
  dealTitle: 'Offer a deal before the vote',
  dealNote: 'They hold their objection to the next item they would oppose this quarter. Break the promise and they remember.',
  intelTitle: 'Ask what they know',
  intelNote: 'Free, but your source may lie, above all about a story they planted or one about themselves.',
  intelCold: 'Only a friendly faction tells you anything.',
  intelNone: 'Nothing on the agenda to ask about.',
  askRumor: 'Is “{story}” true?',
  askAgenda: 'What are the {bloc} really after?',
  warnTitle: 'Lean on them',
  warnNote: 'Works only if you hold enough on them.',
  offers: {
    province: { label: 'Leave their provincial secretaries alone', short: 'to leave their provincial secretaries in place', note: 'Free. Broken if you replace one of their provincial secretaries.' },
    ministry: { label: 'A ministry for one of theirs', short: 'a ministry for one of theirs', note: '−{cost} capital, and they gain seats. Broken if you install a loyalist in an organ they hold.' },
    leniency: { label: 'Go easy on one of their people', short: 'to go easy on one of their people', note: 'Free. Broken if you investigate them or strike at them.' },
  } as Record<string, { label: string; short: string; note: string }>,
  blocked: {
    silent: 'They let it ring.',
    grudge: 'They will not deal with you after a broken promise.',
    pledged: 'Already pledged this quarter.',
    capital: 'Not enough capital.',
    no_posts: 'They hold no provinces.',
  } as Record<string, string>,
  wiretap: 'Wiretap',
  wiretapHint: 'Listen in on the two least friendly factions. Uses a call. Chance it comes out: {pct}%. If it does, coup risk rises.',
  wiretapLocked: 'Wiretaps need the Ministry of State Security and the armed police or the legal commission.',
  heard: 'Wiretap, this quarter: the {a} ({x}) and the {b} ({y}). {verdict}',
  heardAlliance: 'They are closing ranks against you.',
  heardQuiet: 'Grumbling, no plan.',
  tipCard: 'On the red phone, the {bloc} told you: “{says}”',
  tipTrue: 'It\'s true.',
  tipPlanted: 'It was planted.',
  agendaTip: 'On the red phone, the {bloc} said they are after: {agenda}. Unconfirmed.',
  agendaTipWrong: 'The {bloc} lied to you about this on the phone.',
  callerPlot: 'A senior figure, {bloc}',
  news: {
    phone_deal: 'On the red phone, the {bloc} agree to hold their tongue at the next vote. In return you promised {offer}.',
    phone_broken: 'You broke your word to the {bloc}: you had promised {offer}. They will remember, and so will everyone else.',
    phone_kept: 'You kept your word to the {bloc}. It is noticed.',
    phone_tip_true: 'On the red phone, the {bloc} say “{story}” is true.',
    phone_tip_planted: 'On the red phone, the {bloc} say “{story}” was planted.',
    phone_tip_agenda: 'On the red phone, the {bloc} say the {target} are really after this: {agenda}.',
    phone_tap_alliance: 'The wiretap picks up the {bloc} and the {other} closing ranks against you.',
    phone_tap_quiet: 'The wiretap picks up the {bloc} and the {other}. Grumbling, but no plan.',
    phone_tap_exposed: 'The wiretap is discovered. The {bloc} and the {other} are furious, and the army is talking.',
    phone_rings_out: 'The red phone rings out at the {bloc}. Nobody picks up.',
    phone_answers: 'The {bloc} pick up the red phone again.',
  } as Record<string, string>,
};
