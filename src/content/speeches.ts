import type { EventDef, Outcome } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// Speech readouts. At key meetings you choose how to phrase your speech from formulations Xi is on record
// using, each with the year and occasion it was first used. The choice of wording is the counterfactual part.
// Never invent a formulation. Check new ones against an official source (Xinhua, Qiushi, The Governance of China).

export interface Formulation extends Outcome {
  id: string;
  cn: string;
  en: string;
  year: number;
  occasion: string;
}

export interface SpeechOccasion {
  id: string;
  /** Turn of a meeting in the 2012–2017 card phase, or a Five-Year Plan id for the plan phase. */
  turn?: number;
  plan?: string;
  meeting: 'politburo' | 'plenum' | 'congress' | 'work_conference';
  options: Formulation[];
}

export const SPEECHES: SpeechOccasion[] = [
  {
    id: 'speech_2012',
    turn: 0,
    meeting: 'politburo',
    options: [
      {
        id: 'dream', cn: '中国梦', en: 'The Chinese Dream', year: 2012, occasion: '"The Road to Rejuvenation" exhibition, 29 November',
        effects: { mood: 4, power: 2 }, axes: { foreign: 4 }, blocs: { pla: 4, princelings: 3 },
      },
      {
        id: 'tigers', cn: '老虎苍蝇一起打', en: 'Strike tigers and flies together', year: 2013, occasion: 'Plenary session of the discipline commission, January',
        effects: { mood: 5, power: 3 }, axes: { politics: 5 }, blocs: { jiang: -5, security: -5 }, dirt: { jiang: 5, security: 5 },
      },
      {
        id: 'cage', cn: '把权力关进制度的笼子里', en: 'Put power in the cage of institutions', year: 2013, occasion: 'Plenary session of the discipline commission, January',
        effects: { mood: 3, international: 2 }, axes: { politics: -5 }, blocs: { tuanpai: 6, elders: 3 },
      },
    ],
  },
  {
    id: 'speech_2013',
    turn: dateToTurn(2013, 4),
    meeting: 'plenum',
    options: [
      {
        id: 'market', cn: '使市场在资源配置中起决定性作用', en: 'Let the market play the decisive role in allocating resources', year: 2013, occasion: 'Third Plenum decision, November',
        effects: { economy: 4, international: 2 }, axes: { economics: -8 }, blocs: { tuanpai: 6, jiang: 3, security: -3 },
      },
      {
        id: 'green', cn: '绿水青山就是金山银山', en: 'Lucid waters and lush mountains are invaluable assets', year: 2005, occasion: 'Visit to Anji county, Zhejiang',
        effects: { mood: 4, economy: -1, international: 2 }, blocs: { tuanpai: 3 },
      },
      {
        id: 'law', cn: '全面推进依法治国', en: 'Comprehensively advance the rule of law', year: 2014, occasion: 'Fourth Plenum, October',
        effects: { power: 2, international: 1 }, axes: { politics: 3 }, blocs: { security: -4 }, organs: { polileg: true },
      },
    ],
  },
  {
    id: 'speech_2015',
    turn: dateToTurn(2015, 4),
    meeting: 'plenum',
    options: [
      {
        id: 'supply_side', cn: '供给侧结构性改革', en: 'Supply-side structural reform', year: 2015, occasion: 'Financial and economic affairs leading group, November',
        effects: { economy: 3, mood: -2 }, axes: { economics: -4 }, blocs: { jiang: -3, tuanpai: 2 },
      },
      {
        id: 'sharing', cn: '共享发展', en: 'Shared development', year: 2015, occasion: 'Fifth Plenum, the new development philosophy, October',
        effects: { mood: 4, economy: -1 }, axes: { economics: 5 }, blocs: { tuanpai: 3 },
      },
      {
        id: 'housing', cn: '房子是用来住的、不是用来炒的', en: 'Houses are for living in, not for speculation', year: 2016, occasion: 'Central Economic Work Conference, December',
        effects: { mood: 3, economy: -2 }, axes: { economics: 4 }, blocs: { jiang: -5 }, clearFlags: ['debt_up'],
      },
    ],
  },
  {
    id: 'speech_2017',
    turn: dateToTurn(2017, 4),
    meeting: 'congress',
    options: [
      {
        id: 'new_era', cn: '新时代中国特色社会主义', en: 'Socialism with Chinese characteristics for a new era', year: 2017, occasion: '19th Party Congress report, October',
        effects: { power: 5 }, axes: { politics: 5 }, blocs: { xi: 6, elders: -3 }, setFlags: ['xi_thought'],
      },
      {
        id: 'party_leads', cn: '党政军民学，东西南北中，党是领导一切的', en: 'Party, government, army, society and education, east, west, south, north and centre: the Party leads everything', year: 2017, occasion: '19th Party Congress report, October',
        effects: { power: 7, mood: -2, international: -2 }, axes: { politics: 10 }, blocs: { tuanpai: -6, elders: -4, security: 3 },
      },
      {
        id: 'shared_future', cn: '人类命运共同体', en: 'A community with a shared future for mankind', year: 2013, occasion: 'Speech at the Moscow State Institute of International Relations, March',
        effects: { international: 5 }, axes: { foreign: -5 }, regions: { all: 3 }, blocs: { pla: -3 },
      },
    ],
  },
  {
    id: 'speech_plan13',
    plan: 'plan13',
    meeting: 'work_conference',
    options: [
      {
        id: 'struggle', cn: '敢于斗争、敢于胜利', en: 'Dare to struggle, dare to win', year: 2019, occasion: 'Central Party School, September',
        effects: { power: 3, military: 2, international: -2 }, axes: { foreign: 8 }, blocs: { pla: 5, tuanpai: -3 }, strait: { deterrence: 6 },
      },
      {
        id: 'reform_ongoing', cn: '改革开放只有进行时没有完成时', en: 'Reform and opening up is always a work in progress', year: 2018, occasion: '40th anniversary of reform and opening up, December',
        effects: { economy: 3, international: 3 }, axes: { economics: -6 }, blocs: { tuanpai: 5 },
      },
      {
        id: 'green_plan', cn: '绿水青山就是金山银山', en: 'Lucid waters and lush mountains are invaluable assets', year: 2005, occasion: 'Visit to Anji county, Zhejiang',
        effects: { mood: 4, international: 2, economy: -1 },
      },
    ],
  },
  {
    id: 'speech_plan14',
    plan: 'plan14',
    meeting: 'work_conference',
    options: [
      {
        id: 'common_prosperity', cn: '共同富裕', en: 'Common prosperity', year: 2021, occasion: 'Central Financial and Economic Affairs Commission, August',
        effects: { mood: 5, economy: -3 }, axes: { economics: 10 }, blocs: { jiang: -6, princelings: -2 },
      },
      {
        id: 'dual_circulation', cn: '双循环', en: 'Dual circulation', year: 2020, occasion: 'Politburo Standing Committee, May',
        effects: { economy: 3, international: -2 }, axes: { economics: 3, foreign: 3 },
      },
      {
        id: 'time_on_side', cn: '时与势在我们一边', en: 'Time and momentum are on our side', year: 2021, occasion: 'Central Party School, January',
        effects: { mood: 3, power: 3, international: -3 }, axes: { foreign: 6 }, blocs: { pla: 4 }, strait: { tension: 6, deterrence: 4 },
      },
    ],
  },
  {
    id: 'speech_plan15',
    plan: 'plan15',
    meeting: 'work_conference',
    options: [
      {
        id: 'new_productive', cn: '新质生产力', en: 'New quality productive forces', year: 2023, occasion: 'Inspection tour of Heilongjiang, September',
        effects: { economy: 5, military: 1 }, axes: { economics: 3 }, blocs: { pla: 2 },
      },
      {
        id: 'chinese_modernization', cn: '中国式现代化', en: 'Chinese-style modernization', year: 2022, occasion: '20th Party Congress report, October',
        effects: { power: 3, mood: 2 }, axes: { politics: 4 },
      },
      {
        id: 'global_security', cn: '全球安全倡议', en: 'The Global Security Initiative', year: 2022, occasion: 'Boao Forum for Asia, April',
        effects: { international: 4 }, axes: { foreign: -3 }, regions: { all: 4 }, strait: { tension: -6 },
      },
    ],
  },
  {
    id: 'speech_plan16',
    plan: 'plan16',
    meeting: 'work_conference',
    options: [
      {
        id: 'self_revolution', cn: '自我革命', en: 'The Party\'s self-revolution', year: 2022, occasion: 'Plenary session of the discipline commission, January',
        effects: { power: 4, mood: 2 }, axes: { politics: 5 }, blocs: { others: -3 }, dirt: { jiang: 6, tuanpai: 6, security: 6 },
      },
      {
        id: 'original_aspiration', cn: '不忘初心，牢记使命', en: 'Stay true to our original aspiration and keep our mission firmly in mind', year: 2017, occasion: '19th Party Congress theme',
        effects: { mood: 3, power: 2 }, blocs: { elders: 6 },
      },
      {
        id: 'irreversible', cn: '中华民族伟大复兴进入了不可逆转的历史进程', en: 'The rejuvenation of the Chinese nation has entered an irreversible historical process', year: 2021, occasion: 'Centenary of the Party, 1 July',
        effects: { mood: 4, power: 3, international: -2 }, axes: { foreign: 5 }, blocs: { pla: 3 },
      },
    ],
  },
];

/** The card-phase occasions as events. Text comes from the locale (i18n/en/speeches.ts). */
export const SPEECH_EVENTS: EventDef[] = SPEECHES.filter((o) => o.turn !== undefined).map((o) => ({
  id: o.id,
  character: 'speechwriter',
  from: o.turn as number,
  to: o.turn as number,
  priority: 'must',
  meeting: o.meeting,
  choices: o.options.map(({ cn: _cn, en: _en, year: _y, occasion: _o, ...rest }) => rest),
}));

export function speechForPlan(planId: string): SpeechOccasion | undefined {
  return SPEECHES.find((o) => o.plan === planId);
}

export function formulation(occasionId: string, id: string): Formulation | undefined {
  return SPEECHES.find((o) => o.id === occasionId)?.options.find((f) => f.id === id);
}
