import type { MeetingKind, Outcome } from '../engine/types';

// v2 additions to the v1 events: which meeting tables them, the quotation shown,
// and how each choice moves the ideology axes, specific blocs, organs and regions.
// Bloc effects here replace the generic `others` effect converted from v1 "Party loyalty".

export interface Overlay {
  meeting?: MeetingKind;
  saying?: string;
  choices?: Record<string, Partial<Outcome>>;
}

export const OVERLAY: Record<string, Overlay> = {
  eight_points: {
    meeting: 'politburo', saying: 'iron',
    choices: {
      ban: { axes: { politics: 8 }, blocs: { jiang: -8, security: -6, elders: -4, tuanpai: -2 } },
      remind: { axes: { politics: -4 }, blocs: { jiang: 4, security: 4 } },
    },
  },
  tigers_flies: {
    meeting: 'politburo', saying: 'tigers',
    choices: {
      both: { axes: { politics: 12 }, blocs: { security: -20, jiang: -12, pla: -8, elders: -6, princelings: 6 }, organs: { ccdi: true }, dirt: { security: 10 } },
      flies: { axes: { politics: 5 }, blocs: { security: -4, jiang: -3 }, organs: { ccdi: true } },
      committee: { axes: { politics: -6 }, blocs: { security: 8, jiang: 8, princelings: -6 } },
    },
  },
  chinese_dream: {
    meeting: 'politburo', saying: 'dream',
    choices: {
      rejuvenation: { axes: { foreign: 8, politics: 4 }, blocs: { pla: 6, tuanpai: -3 } },
      prosperity: { axes: { economics: -4 }, blocs: { tuanpai: 5 } },
    },
  },
  airpocalypse: {
    meeting: 'psc', saying: 'green',
    choices: {
      war: { axes: { economics: 4 }, blocs: { tuanpai: 6, jiang: -4 } },
      hide: { axes: { politics: 6 }, blocs: { security: 4 } },
    },
  },
  embassy_monitor: { meeting: 'psc', choices: { protest: { axes: { foreign: 5 } }, publish: { axes: { politics: -4 }, regions: { europe: 3, americas: 3 } } } },
  sunnylands: {
    meeting: 'psc', saying: 'pacific',
    choices: {
      new_type: { axes: { foreign: 3 }, regions: { americas: 6 } },
      small_talk: { axes: { foreign: -3 }, regions: { americas: 3 } },
      cyber: { axes: { foreign: 8 }, regions: { americas: -6 }, blocs: { pla: 6 } },
    },
  },
  cash_crunch: {
    meeting: 'psc',
    choices: {
      hold: { axes: { economics: -4 }, blocs: { jiang: -6, tuanpai: 3 } },
      inject: { axes: { economics: 4 }, blocs: { jiang: 4 } },
      blame: { axes: { foreign: 4 } },
    },
  },
  trial: { meeting: 'psc', choices: { liveblog: { axes: { politics: 4 }, blocs: { security: -6 } }, closed: { axes: { politics: 2 }, blocs: { security: 4, elders: 3 } } } },
  new_silk_road: {
    meeting: 'politburo', saying: 'community',
    choices: {
      grand: { axes: { foreign: 6, economics: 6 }, regions: { centralasia: 12, seasia: 6, africa: 6 }, blocs: { jiang: 4, pla: 3 } },
      pilot: { axes: { foreign: 2 }, regions: { centralasia: 6 } },
      domestic: { axes: { foreign: -4 }, regions: { centralasia: -4 } },
    },
  },
  third_plenum: {
    meeting: 'plenum', saying: 'reform',
    choices: {
      decisive: { axes: { economics: -15 }, blocs: { tuanpai: 10, jiang: -4, security: -6 }, regions: { europe: 4, americas: 4 } },
      characteristics: { axes: { economics: 3 } },
      small_group: { axes: { politics: 12 }, blocs: { tuanpai: -10, elders: -4 }, strength: { xi: 3, tuanpai: -3 } },
    },
  },
  adiz: {
    meeting: 'cmc',
    choices: {
      declare: { axes: { foreign: 12 }, blocs: { pla: 10 }, regions: { seasia: -6, americas: -5 } },
      drawer: { blocs: { pla: -4 } },
      hotline: { axes: { foreign: -8 }, blocs: { pla: -8 }, regions: { seasia: 4 } },
    },
  },
  demographics: { meeting: 'psc', choices: { relax: { axes: { politics: -3 } }, keep: { axes: { politics: 3 } } } },
  ghost_city: { meeting: 'politburo', choices: { praise: { axes: { economics: 4 } }, audit: { axes: { politics: 4 }, dirt: { jiang: 8 } } } },
  eiffel: { meeting: 'politburo', choices: { ban: { axes: { politics: 4 } } } },
  island_building: {
    meeting: 'cmc', saying: 'fight_win',
    choices: {
      runways: { axes: { foreign: 15 }, blocs: { pla: 12 }, regions: { seasia: -12, americas: -6 } },
      lighthouses: { axes: { foreign: 6 }, blocs: { pla: 4 }, regions: { seasia: -4 } },
      pause: { axes: { foreign: -10 }, blocs: { pla: -12 }, regions: { seasia: 6 } },
    },
  },
  biggest_tiger: {
    meeting: 'psc', saying: 'cage',
    choices: {
      investigate: { axes: { politics: 10 }, blocs: { security: -30, jiang: -12, elders: -10, princelings: 4 }, strength: { security: -6, xi: 3, princelings: 3 }, backlash: 15, organs: { polileg: true }, dirt: { security: -20 } },
      sleep: { blocs: { security: 10, jiang: 5, elders: 5 } },
    },
  },
  flies_upgrade: { meeting: 'politburo', choices: { tigers_too: { axes: { politics: 8 }, blocs: { security: -12, jiang: -6 } } } },
  oil_rig: { meeting: 'cmc', choices: { escort: { axes: { foreign: 10 }, blocs: { pla: 6 }, regions: { seasia: -10 } }, typhoon: { axes: { foreign: -6 }, blocs: { pla: -4 }, regions: { seasia: 4 } } } },
  gas_deal: { meeting: 'psc', choices: { bargain: { regions: { centralasia: -2 } }, friendship: { axes: { foreign: 3 }, regions: { centralasia: 4, europe: -3 } }, lng: { regions: { americas: 2 } } } },
  hk_decision: {
    meeting: 'psc',
    choices: {
      screened: { axes: { politics: 10 }, blocs: { security: 4, tuanpai: -4 }, regions: { europe: -5, americas: -5 } },
      broader: { axes: { politics: -12 }, blocs: { tuanpai: 6, security: -8, princelings: -8, elders: -6 }, regions: { europe: 6, americas: 6 } },
      delay: {},
    },
  },
  umbrellas: { meeting: 'psc', choices: { wait: { axes: { politics: -2 } }, clear: { axes: { politics: 6 }, regions: { europe: -8, americas: -8 } } } },
  apec_blue: { meeting: 'work_conference', choices: { shut: { axes: { politics: 3 }, regions: { all: 2 } } } },
  aiib: {
    meeting: 'psc', saying: 'community',
    choices: {
      found: { axes: { foreign: 4 }, regions: { seasia: 8, centralasia: 6, europe: 6, africa: 4, americas: -4 } },
      world_bank: { axes: { foreign: -4 } },
    },
  },
  climate_deal: { meeting: 'psc', saying: 'green', choices: { peak: { axes: { foreign: -4 }, regions: { europe: 8, americas: 6 } }, developing: { axes: { foreign: 4 }, regions: { africa: 4, europe: -4 } } } },
  football: { meeting: 'politburo' },
  under_the_dome: { meeting: 'psc', saying: 'green', choices: { keep_up: { axes: { politics: -8 }, blocs: { tuanpai: 4 } }, take_down: { axes: { politics: 6 }, organs: { propaganda: true } } } },
  mic2025: { meeting: 'work_conference', choices: { fanfare: { axes: { economics: 8, foreign: 6 }, regions: { americas: -8, europe: -4 } }, quiet: { axes: { economics: 6 } }, market: { axes: { economics: -6 }, blocs: { tuanpai: 4 } } } },
  bull_market: { meeting: 'psc', choices: { cheer: { blocs: { jiang: 4 } }, cool: { axes: { economics: 3 } } } },
  stock_crash: { meeting: 'psc', choices: { national_team: { axes: { economics: 10 } }, floor: { axes: { economics: -8 }, blocs: { jiang: -6 } }, arrest: { axes: { politics: 8, economics: 6 }, dirt: { jiang: 10 } } } },
  toilet_revolution: { meeting: 'politburo' },
  devaluation: { meeting: 'psc', choices: { devalue: { axes: { foreign: 3 }, regions: { americas: -4 } }, defend: { regions: { americas: 2, europe: 2 } } } },
  victory_parade: {
    meeting: 'cmc', saying: 'fight_win',
    choices: {
      parade_cut: { axes: { foreign: 4 }, blocs: { pla: -12 }, regions: { all: 2 } },
      parade: { axes: { foreign: 10 }, blocs: { pla: 10 }, regions: { seasia: -4 } },
      modest: { axes: { foreign: -6 }, blocs: { pla: -6 } },
    },
  },
  pla_reform: {
    meeting: 'cmc',
    choices: {
      sweeping: { axes: { politics: 10 }, blocs: { pla: -20 }, strength: { pla: -5, xi: 5 }, backlash: 8, organs: { garrison: true } },
      incremental: { blocs: { pla: 6 } },
    },
  },
  two_children: { meeting: 'plenum', choices: { two: { axes: { politics: -3 } } } },
  cross_strait: { meeting: 'psc', choices: { meet: { axes: { foreign: -6 }, strait: { tension: -15 } }, decline: { axes: { foreign: 6 }, blocs: { pla: 4 }, strait: { tension: 5, deterrence: 3 } } } },
  lazy_cadres: { meeting: 'politburo', choices: { campaign: { axes: { politics: 6 } }, ease: { axes: { politics: -6 }, blocs: { jiang: 6, tuanpai: 4 } } } },
  circuit_breaker: { meeting: 'psc' },
  generals_cellar: { meeting: 'cmc', choices: { example: { blocs: { pla: -15 }, strength: { pla: -3, xi: 3 }, backlash: 6, dirt: { pla: -15 } }, internal: { blocs: { pla: 6 } } } },
  supply_side: { meeting: 'cewc', choices: { close: { axes: { economics: -6 }, blocs: { jiang: -4 } }, merge: { axes: { economics: 8 } } } },
  resemblance: { meeting: 'politburo', choices: { ban: { axes: { politics: 6 }, organs: { propaganda: true } }, ignore: { axes: { politics: -4 } } } },
  capital_flight: { meeting: 'psc', choices: { controls: { axes: { economics: 8 }, blocs: { jiang: -6 } }, flow: { axes: { economics: -6 } } } },
  arbitration: {
    meeting: 'psc',
    choices: {
      waste_paper: { axes: { foreign: 12 }, blocs: { pla: 6 }, regions: { seasia: -10, europe: -4, americas: -6 } },
      manila: { axes: { foreign: -6 }, regions: { seasia: 10 } },
      ignore: { regions: { seasia: -3 } },
    },
  },
  g20: { meeting: 'work_conference', choices: { lavish: { regions: { all: 3 } }, modest: { regions: { all: 1 } } } },
  the_core: {
    meeting: 'plenum', saying: 'four_confidences',
    choices: {
      accept: { axes: { politics: 15 }, blocs: { tuanpai: -10, elders: -8, jiang: -4 }, strength: { xi: 3, tuanpai: -3 } },
      decline: { axes: { politics: -8 }, blocs: { tuanpai: 8, elders: 8 } },
    },
  },
  us_election: { meeting: 'psc', choices: { prepare: { axes: { foreign: 6 }, strait: { deterrence: 5 } }, soybeans: { axes: { foreign: -4 }, regions: { americas: 6 }, strait: { tension: -5 } } } },
  bike_mountain: { meeting: 'politburo' },
  davos: { meeting: 'work_conference', saying: 'community', choices: { defend: { axes: { economics: -4 }, regions: { europe: 8, africa: 2 } } } },
  xiongan: { meeting: 'politburo', choices: { millennium: { axes: { politics: 6 } } } },
  brf: { meeting: 'work_conference', saying: 'community', choices: { pledge: { axes: { foreign: 6 }, regions: { centralasia: 8, africa: 8, seasia: 6 } }, consolidate: { regions: { africa: 2 } } } },
  port_lease: { meeting: 'psc', choices: { lease: { axes: { foreign: 8 }, regions: { seasia: -6, africa: -4 } }, restructure: { axes: { foreign: -4 }, regions: { seasia: 4, africa: 6 } } } },
  paris: { meeting: 'psc', saying: 'green', choices: { reaffirm: { axes: { foreign: -4 }, regions: { europe: 8 } }, slow: { regions: { europe: -6 } } } },
  doklam: { meeting: 'cmc', choices: { road: { axes: { foreign: 10 }, blocs: { pla: 8 } }, disengage: { axes: { foreign: -6 }, blocs: { pla: -6 } } } },
  rockets: { meeting: 'psc', choices: { sanctions: { axes: { foreign: -6 }, regions: { americas: 6, europe: 3 } }, shield: { axes: { foreign: 6 }, regions: { americas: -8 } } } },
  congress19: {
    meeting: 'congress', saying: 'original',
    choices: {
      thought: { axes: { politics: 18 }, blocs: { tuanpai: -10, elders: -10, jiang: -6 }, strength: { xi: 4, jiang: -2, tuanpai: -2 } },
      addendum: { axes: { politics: 4 }, blocs: { elders: 4 } },
      successor: { axes: { politics: -10 }, blocs: { tuanpai: 12, elders: 10, xi: -10 } },
    },
  },
  term_limits: { meeting: 'congress', saying: 'leads_all', choices: { draft: { axes: { politics: 12 }, blocs: { tuanpai: -12, elders: -12, jiang: -6 }, backlash: 6 }, leave: { axes: { politics: -6 }, blocs: { elders: 6, tuanpai: 4 } } } },
  round_numbers: { meeting: 'politburo', choices: { auditors: { axes: { politics: 3 }, dirt: { jiang: 4 } } } },
  square_dance: { meeting: 'politburo' },
  petitioner: { meeting: 'politburo', choices: { reverse: { axes: { politics: -3 } } } },
  tech_founder: { meeting: 'politburo', choices: { applaud: { axes: { economics: -6 }, blocs: { jiang: 4 } }, tea: { axes: { economics: 6, politics: 4 } } } },
  pandas: { meeting: 'psc', choices: { lend: { regions: { europe: 5 } }, leverage: { axes: { foreign: 3 } } } },
  boycott: { meeting: 'politburo', choices: { encourage: { axes: { foreign: 6 }, regions: { americas: -3, europe: -3 } }, discourage: { axes: { foreign: -4 } } } },
};
