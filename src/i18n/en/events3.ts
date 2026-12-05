// English text for v3 events (src/content/events3.ts) and speech readouts (src/content/speeches.ts).
// Speech choice labels are built from the formulations themselves, so a wording is never paraphrased.
import type { EventText } from '../../engine/types';
import { SPEECHES } from '../../content/speeches';

/** Short consequence lines for each formulation, keyed by formulation id. */
export const speechResults: Record<string, string> = {
  dream: 'The phrase is everywhere within a month: on posters, in schoolbooks, on the side of buses.',
  tigers: 'Officials of every rank check their consciences, and their bank accounts.',
  cage: 'Liberal academics are briefly hopeful. The cage, it turns out, has a door with one key.',
  market: 'Economists abroad call it the boldest reform document in decades. Your planners read the fine print.',
  green: 'Factory chimneys in Hebei go cold. The sky over Beijing turns blue for the cameras, and sometimes without them.',
  law: 'Courts get more money and more cases. Which law, and whose, stays a matter for the Party.',
  supply_side: 'Steel mills and coal mines are told to shrink. Some do.',
  sharing: 'Development will now be shared. Exactly how is left for later plans.',
  housing: 'Property developers wince. Every family with a second flat wonders what it means.',
  new_era: 'Your thought enters the Party constitution with your name on it, an honour no leader since Mao has had while in office.',
  party_leads: 'The line goes into the Party constitution. Nobody in the hall disagrees out loud.',
  shared_future: 'Diplomats repeat the phrase in a dozen languages. Some of them even mean it.',
  struggle: 'The word "struggle" runs through the whole speech. Generals approve.',
  reform_ongoing: 'Foreign chambers of commerce issue cautiously warm statements.',
  green_plan: 'Solar farms spread across the desert. So do the slogans.',
  common_prosperity: 'Tech billionaires announce large charitable gifts, quickly.',
  dual_circulation: 'Analysts spend a year working out what it means. So do your ministers.',
  time_on_side: 'A confident speech. Across the strait, and across the Pacific, people take notes.',
  new_productive: 'Every province rebrands its industrial park overnight.',
  chinese_modernization: 'Modernization, it is explained, need not mean Westernization.',
  global_security: 'A new initiative with a new acronym. Several capitals sign on politely.',
  self_revolution: 'The discipline inspectors take it as an instruction. Files thicken across the Party.',
  original_aspiration: 'The old comrades nod. It is the right thing to say, and you say it well.',
  irreversible: 'Long applause in the hall. The word "irreversible" carries across the strait.',
};

const speechTitles: Record<string, { title: string; text: string }> = {
  speech_2012: {
    title: 'Your First Speech',
    text: 'Your speechwriter has three drafts for your first big speech as General Secretary. Each turns on a phrase you will be quoted on for years. Choose the wording.',
  },
  speech_2013: {
    title: 'The Third Plenum Speech',
    text: 'The Third Plenum will set the course of reform. The plenum decision is drafted; your speech decides which line the cadres hear loudest.',
  },
  speech_2015: {
    title: 'The Fifth Plenum Speech',
    text: 'The next Five-Year Plan is being written. Growth is slowing and debts are rising. Your speechwriter wants to know which theme leads.',
  },
  speech_plan13: {
    title: 'Forty Years of Reform',
    text: 'December 2018. The Great Hall marks forty years since reform and opening up began. Tariffs are flying across the Pacific. Your speechwriter asks which note the anniversary speech should strike.',
  },
  speech_plan14: {
    title: 'The Centenary Speech',
    text: 'July 2021. The Party turns one hundred. You will speak from the Tiananmen rostrum, in a grey Mao suit, to seventy thousand people in the square. One line will carry the day.',
  },
  speech_plan15: {
    title: 'The 20th Congress Report',
    text: 'October 2022. A third term is all but settled. Your report runs to seventy-two pages. Which formulation should carry the headlines?',
  },
  speech_plan16: {
    title: 'The 21st Congress Report',
    text: 'October 2027. The army turns one hundred this year and the Party\'s second centenary goal is twenty-two years away. Your speechwriter has three openings for the report.',
  },
  speech_2017: {
    title: 'The 19th Congress Report',
    text: 'You will speak for three and a half hours. Most of it is settled. One formulation will define the report and your second term.',
  },
};

export function speechLabel(cn: string, en: string, year: number): string {
  return `“${en}” · ${cn} (${year})`;
}

const speechEvents: Record<string, EventText> = Object.fromEntries(
  SPEECHES.map((o) => [
    o.id,
    {
      title: speechTitles[o.id]?.title ?? 'Your Speech',
      text: speechTitles[o.id]?.text ?? 'Choose the formulation your speech will be remembered for.',
      choices: Object.fromEntries(o.options.map((f) => [f.id, { label: speechLabel(f.cn, f.en, f.year), result: speechResults[f.id] ?? '' }])),
    },
  ]),
);

export const events3: Record<string, EventText> = {
  strait_tsai: {
    title: 'A New President in Taipei',
    text: 'May 2016. Tsai Ing-wen of the Democratic Progressive Party takes office in Taiwan. Her inaugural speech does not endorse the "1992 Consensus" that Beijing treats as the basis for talks. Foreign Minister Wang Yi asks how to respond.',
    choices: {
      suspend: { label: 'Suspend official contact until she accepts it', result: 'The cross-strait hotline goes quiet, as it historically did in June 2016.' },
      drills: { label: 'Order large exercises near the island', result: 'Warships and aircraft circle. Taipei protests; Washington sends a destroyer of its own.' },
      wait: { label: 'Wait and keep the channels open', result: 'You choose patience. The generals call it something else in private.' },
    },
  },
  strait_call: {
    title: 'A Phone Call',
    text: 'December 2016. The US president-elect has taken a congratulatory call from Taiwan\'s president, the first publicly known contact at that level since 1979. Washington\'s new team says it was just a courtesy.',
    choices: {
      petty_trick: { label: 'Call it "a petty trick" by Taipei and move on', result: 'Your foreign minister blames Taiwan, as he historically did. The incoming administration is spared, for now.' },
      carrier: { label: 'Sail the carrier Liaoning around Taiwan', result: 'The Liaoning circles the island, as it historically did that winter. The message is received.' },
      pressure: { label: 'Lean on American companies in China', result: 'Regulators find sudden problems with several American firms. Their lobbyists call Washington.' },
    },
  },
  cyber_law: {
    title: 'The Cybersecurity Law',
    text: 'June 2017. The Cybersecurity Law takes effect. It requires data to be stored in China and real-name registration online. Director Bai asks how hard to enforce it.',
    choices: {
      strict: { label: 'Enforce it to the letter', result: 'VPN sellers vanish from online stores. Foreign businesses review their servers.' },
      light: { label: 'Enforce it lightly, for now', result: 'The law sits on the books, ready when you need it.' },
    },
  },
  ...speechEvents,
};
