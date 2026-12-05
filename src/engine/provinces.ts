// Provincial play: party secretaries, growth, local debt and stability per province; the centre against the
// regions; flashpoints; showcase projects; strongmen. Pure functions that act on a cloned state.
//
// Hooks for other systems:
//  - localDebt(state) is the provinces' average local-government (LGFV) debt, 0..100.
//  - addProvincialDebt(s, amount, provinces?) spreads new borrowing across the provinces. The NDRC panel's
//    national pile (economy.ts addLocalDebt) routes every change here; bailouts and defaults handled province
//    by province flow back to the national pile through nationalShare.
//  - provincesCoupTerm(state) is added to coup risk; provincialHeirs(state) joins the heir pool.
import type { Rng } from './rng';
import { BLOCS } from './types';
import type { BlocKey, GameState, NewsItem, RegionKey } from './types';
import { CONTENT_END_TURN } from './calendar';
import {
  CADRES, FIXED_ISSUES, PARTY_CONGRESS_TURNS, PROV, PROVINCES, PROVINCE_DEFS, RESPONSES, SHOWCASES, WEST, cadre,
} from '../content/provinces';
import type { CadreDef, IssueKind, ProvinceKey, ResponseKey, ShowcaseKey } from '../content/provinces';

export type { ProvinceKey, ShowcaseKey, IssueKind, ResponseKey };

export interface Province {
  /** Cadre id of the Party secretary (for Hong Kong, the Liaison Office director). */
  boss: string;
  /** True growth score, 0..100. 50 is about 7% a year. */
  growth: number;
  /** How much the reported figure is padded, in growth-score points. */
  gap: number;
  /** Local-government (LGFV) debt, 0..100. */
  debt: number;
  stability: number;
  /** The boss's local following. A big one makes a strongman. */
  cult: number;
  /** Quarters the boss has held the post. */
  tenure: number;
  strongman?: boolean;
}

export type SecurityLevel = 'soft' | 'firm' | 'crackdown';
export const SECURITY_LEVELS: SecurityLevel[] = ['soft', 'firm', 'crackdown'];
export type FrontierKey = 'xinjiang' | 'tibet';

export interface Issue {
  id: string;
  kind: IssueKind;
  province: ProvinceKey;
  turn: number;
}

export type UnrestOrder = 'concede' | 'arrest' | 'censor';
export type CrisisOrder = 'mobilize' | 'coverup';

export interface ProvincesState {
  map: Record<ProvinceKey, Province>;
  /** 0..100: share of revenue the provinces keep. Low = the centre claws it back. */
  fiscal: number;
  fiscalSet: boolean;
  /** 0 autonomy .. 100 National Security Law. */
  hongkong: number;
  hongkongSet: boolean;
  security: Record<FrontierKey, SecurityLevel>;
  showcase: ShowcaseKey | null;
  showcaseTurn: number | null;
  poverty: boolean;
  /** 0..100: the "common prosperity" score the poverty campaign builds. */
  prosperity: number;
  /** How officials handle trouble you do not handle yourself. */
  orders: { unrest: UnrestOrder; crisis: CrisisOrder };
  issues: Issue[];
  appointments: number;
  inspections: number;
  /** Fractions of regional standing not yet applied (standing is shown in whole points). */
  drift: Partial<Record<RegionKey, number>>;
  /** Fractions of bloc attitude not yet applied. */
  carry: Partial<Record<BlocKey, number>>;
  inspected: Partial<Record<ProvinceKey, number>>;
}

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

export function newProvinces(): ProvincesState {
  const map = {} as Record<ProvinceKey, Province>;
  for (const p of PROVINCES) {
    const d = PROVINCE_DEFS[p];
    map[p] = { boss: d.boss, growth: d.base, gap: 0, debt: d.debt, stability: d.stability, cult: p === 'chongqing' ? 20 : 0, tenure: 4 };
  }
  return {
    map,
    fiscal: PROV.fiscalStart,
    fiscalSet: false,
    hongkong: PROV.hongkongStart,
    hongkongSet: false,
    security: { xinjiang: 'firm', tibet: 'firm' },
    showcase: null,
    showcaseTurn: null,
    poverty: false,
    prosperity: 10,
    orders: { unrest: 'censor', crisis: 'mobilize' },
    issues: [],
    appointments: PROV.appointments,
    inspections: PROV.inspections,
    drift: {},
    carry: {},
    inspected: {},
  };
}

/** The provinces' state, filling it in for saves made before provincial play. */
export function prov(state: GameState): ProvincesState {
  return state.provinces ?? newProvinces();
}

const active = (state: GameState) => state.phase === 'turn' || state.phase === 'plan';

// ------------------------------------------------------------------ readings

/** Growth score to an annual rate, in percent. */
export function growthRate(score: number): number {
  return Math.round((2 + score / 10) * 10) / 10;
}

/** What the province reports. Inspectors see the truth for a year after a visit. */
export function reportedGrowth(state: GameState, p: ProvinceKey): number {
  const pr = prov(state).map[p];
  return clamp(pr.growth + pr.gap);
}

export function bossOf(state: GameState, p: ProvinceKey): CadreDef {
  return cadre(prov(state).map[p].boss) ?? CADRES[0];
}

export function localDebt(state: GameState): number {
  const m = prov(state).map;
  return round1(PROVINCES.reduce((sum, p) => sum + m[p].debt, 0) / PROVINCES.length);
}

/** Spread new local borrowing across provinces (all of them, or a list). Mutates a cloned state. */
export function addProvincialDebt(s: GameState, amount: number, provinces: ProvinceKey[] = [...PROVINCES]) {
  const ps = prov(s);
  for (const p of provinces) ps.map[p].debt = round1(clamp(ps.map[p].debt + amount));
  s.provinces = ps;
}

/** A province's debt changed by a decision at the centre (bailout, default): the national pile moves by its share. */
function nationalShare(s: GameState, delta: number) {
  if (!delta || !s.economy) return;
  s.economy.localDebt = round1(clamp(s.economy.localDebt + delta / PROVINCES.length));
}

/** Posts held by each bloc. */
export function postsByBloc(state: GameState): Record<BlocKey, number> {
  const out = Object.fromEntries(BLOCS.map((b) => [b, 0])) as Record<BlocKey, number>;
  for (const p of PROVINCES) out[bossOf(state, p).bloc] += 1;
  return out;
}

/** Coup risk from strongmen with a cult of their own. Your own people count for less. */
export function provincesCoupTerm(state: GameState): number {
  if (!state.provinces) return 0;
  let risk = 0;
  for (const p of PROVINCES) {
    const pr = state.provinces.map[p];
    if (pr.cult <= 60) continue;
    risk += (pr.cult - 60) * (bossOf(state, p).bloc === 'xi' ? 0.05 : 0.2);
  }
  return Math.round(Math.min(12, risk) * 10) / 10;
}

/** Cadres who hold a key post long enough to be considered for the succession. */
export function provincialHeirs(state: GameState): CadreDef[] {
  if (!state.provinces) return [];
  return PROVINCES.filter((p) => PROVINCE_DEFS[p].key && state.provinces!.map[p].tenure >= PROV.heirTenure).map((p) => bossOf(state, p));
}

/** Cadres not in a post. */
export function reserveCadres(state: GameState): CadreDef[] {
  const posted = new Set(PROVINCES.map((p) => prov(state).map[p].boss));
  const heir = state.succession.heirId;
  return CADRES.filter((c) => !posted.has(c.id) && c.id !== heir).sort((a, b) => (a.bloc === 'xi' ? 0 : 1) - (b.bloc === 'xi' ? 0 : 1));
}

// ------------------------------------------------------------------ helpers that mutate a cloned state

function bump(s: GameState, meter: keyof GameState['meters'], d: number) {
  s.meters[meter] = round1(clamp(s.meters[meter] + d));
}
/** Bloc attitudes move in whole points; fractions carry over in the provinces' state. */
function attitude(s: GameState, b: BlocKey, d: number) {
  const ps = s.provinces ?? (s.provinces = newProvinces());
  const v = (ps.carry[b] ?? 0) + d;
  const whole = Math.trunc(v);
  ps.carry[b] = round1(v - whole);
  if (whole) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + whole, -100, 100));
}
function normalize(s: GameState) {
  const total = BLOCS.reduce((sum, b) => sum + Math.max(1, s.blocs[b].strength), 0);
  for (const b of BLOCS) s.blocs[b].strength = round1((Math.max(1, s.blocs[b].strength) / total) * 100);
}
/** Regional standing moves in whole points; fractions carry over. */
function region(s: GameState, ps: ProvincesState, r: RegionKey, d: number) {
  const v = (ps.drift[r] ?? 0) + d;
  const whole = Math.trunc(v);
  ps.drift[r] = round1(v - whole);
  if (whole) s.regions[r] = Math.round(clamp(s.regions[r] + whole));
}

function allowance(nextTurn: number) {
  if (nextTurn > CONTENT_END_TURN) return { appointments: PROV.planAppointments, inspections: PROV.planInspections };
  return {
    appointments: PARTY_CONGRESS_TURNS.includes(nextTurn) ? PROV.congressAppointments : PROV.appointments,
    inspections: PROV.inspections,
  };
}

// ------------------------------------------------------------------ issues

const CONCEDE_COST = 5;
const MOBILIZE_COST = 4;
const BAILOUT_COST = 8;

export function responseCost(kind: IssueKind, r: ResponseKey): number {
  if (r === 'concede') return CONCEDE_COST;
  if (r === 'bailout') return BAILOUT_COST;
  if (r === 'mobilize' && kind !== 'epidemic') return MOBILIZE_COST;
  return 0;
}

/** Apply a response to an issue. Mutates a cloned state. */
function respond(s: GameState, ps: ProvincesState, issue: Issue, r: ResponseKey, standing: boolean): NewsItem {
  const pr = ps.map[issue.province];
  const debtBefore = pr.debt;
  const hk = issue.kind === 'hk_protest';
  s.capital = Math.max(0, s.capital - responseCost(issue.kind, r));
  switch (r) {
    case 'concede':
      pr.stability += 15;
      bump(s, 'mood', 1);
      bump(s, 'power', -1);
      if (hk) ps.hongkong = clamp(ps.hongkong - 10);
      break;
    case 'arrest':
      pr.stability += 10;
      bump(s, 'mood', -1.5);
      bump(s, 'international', hk ? -3 : -1.5);
      attitude(s, 'security', 3);
      if (hk) {
        region(s, ps, 'europe', -2);
        region(s, ps, 'americas', -2);
        s.strait.tension = round1(clamp(s.strait.tension + 3));
      }
      break;
    case 'censor':
      pr.stability += 2;
      s.hidden = round1(clamp(s.hidden + (hk ? 10 : 6)));
      bump(s, 'international', -0.5);
      break;
    case 'mobilize':
      if (issue.kind === 'epidemic') {
        bump(s, 'economy', -4);
        bump(s, 'international', 2);
        bump(s, 'mood', -1);
        pr.stability -= 4;
      } else {
        bump(s, 'economy', -1.5);
        bump(s, 'mood', 2);
        pr.stability += 10;
        attitude(s, 'pla', 2);
      }
      break;
    case 'coverup':
      if (issue.kind === 'epidemic') {
        s.hidden = round1(clamp(s.hidden + 18));
        bump(s, 'international', -2);
        pr.stability -= 2;
      } else {
        s.hidden = round1(clamp(s.hidden + 8));
        pr.stability -= 6;
      }
      break;
    case 'bailout':
      bump(s, 'economy', -0.8);
      pr.debt -= 35;
      pr.stability += 4;
      break;
    case 'default':
      pr.debt -= 45;
      pr.stability -= 15;
      pr.growth -= 10;
      bump(s, 'economy', -1.5);
      bump(s, 'mood', -1);
      break;
  }
  pr.stability = round1(clamp(pr.stability));
  pr.debt = round1(clamp(pr.debt));
  nationalShare(s, pr.debt - debtBefore);
  pr.growth = round1(clamp(pr.growth));
  return { kind: 'action', key: 'prov_response', turn: s.turn, data: { issue: issue.id, kind: issue.kind, province: issue.province, response: r, standing } };
}

/** The response officials give under your standing orders, falling back when you cannot pay for it. */
export function standingResponse(state: GameState, kind: IssueKind): ResponseKey {
  const ps = prov(state);
  const wanted: ResponseKey =
    kind === 'lgfv' ? 'bailout' : (RESPONSES[kind] as readonly string[]).includes('concede') ? ps.orders.unrest : ps.orders.crisis;
  if (state.capital >= responseCost(kind, wanted)) return wanted;
  return kind === 'lgfv' ? 'default' : wanted === 'concede' ? 'censor' : 'coverup';
}

export function canRespond(state: GameState, issueId: string, r: ResponseKey): boolean {
  const issue = prov(state).issues.find((i) => i.id === issueId);
  if (!active(state) || !issue || !(RESPONSES[issue.kind] as readonly string[]).includes(r)) return false;
  return state.capital >= responseCost(issue.kind, r);
}

export function resolveIssue(state: GameState, issueId: string, r: ResponseKey): GameState {
  if (!canRespond(state, issueId, r)) return state;
  const s = structuredClone(state);
  const ps = (s.provinces = prov(s));
  const issue = ps.issues.find((i) => i.id === issueId)!;
  ps.issues = ps.issues.filter((i) => i.id !== issueId);
  s.pending.push(respond(s, ps, issue, r, false));
  s.provinces = ps;
  return s;
}

function newIssues(s: GameState, ps: ProvincesState, rng: Rng, turn: number): Issue[] {
  const out: Issue[] = [];
  const has = (p: ProvinceKey, k: IssueKind) => ps.issues.some((i) => i.province === p && i.kind === k) || out.some((i) => i.province === p && i.kind === k);
  for (const f of FIXED_ISSUES) if (f.turn === turn) out.push({ id: f.id, kind: f.kind, province: f.province, turn });
  let random = 0;
  for (const p of PROVINCES) {
    const pr = ps.map[p];
    if (pr.debt > PROV.debtBurst && !has(p, 'lgfv') && rng.chance((pr.debt - PROV.debtBurst) / 60)) {
      out.push({ id: `lgfv_${p}_${turn}`, kind: 'lgfv', province: p, turn });
    }
    if (random < 2 && pr.stability < 45 && p !== 'hongkong' && rng.chance((45 - pr.stability) / 120)) {
      const kind: IssueKind = pr.debt > 65 && rng.chance(0.4) ? 'deposits' : 'protest';
      if (!has(p, kind)) {
        out.push({ id: `${kind}_${p}_${turn}`, kind, province: p, turn });
        random += 1;
      }
    }
  }
  if (rng.chance(PROV.disasterChance)) {
    const prone = PROVINCES.filter((p) => (PROVINCE_DEFS[p].hazards ?? []).some((h) => h === 'flood' || h === 'quake'));
    const p = prone[rng.int(0, prone.length - 1)];
    const kinds = (PROVINCE_DEFS[p].hazards ?? []).filter((h) => h === 'flood' || h === 'quake');
    const kind = kinds[rng.int(0, kinds.length - 1)];
    if (!has(p, kind)) out.push({ id: `${kind}_${p}_${turn}`, kind, province: p, turn });
  }
  if (s.turn > 28 && rng.chance(0.006)) {
    const p = rng.chance(0.5) ? 'guangdong' : 'hubei';
    if (!has(p, 'epidemic')) out.push({ id: `epidemic_${p}_${turn}`, kind: 'epidemic', province: p, turn });
  }
  return out;
}

// ------------------------------------------------------------------ the quarter

/**
 * Called once per simulated quarter, after the meters move. Unhandled issues fall to standing orders,
 * provinces grow, borrow and simmer, and new trouble appears for the coming quarter.
 */
export function provincesQuarter(s: GameState, rng: Rng): NewsItem[] {
  const ps = prov(s);
  s.provinces = ps;
  const news: NewsItem[] = [];

  for (const issue of ps.issues) news.push(respond(s, ps, issue, standingResponse(s, issue.kind), true));
  ps.issues = [];

  const f = (ps.fiscal - 50) / 50;
  const h = ps.hongkong / 100;
  const showcase = ps.showcase ? (SHOWCASES[ps.showcase] as ProvinceKey[]) : [];
  let strengthMoved = false;
  /** How far policy (not the national economy) moves provincial growth, summed over provinces. */
  let policyGrowth = 0;

  for (const p of PROVINCES) {
    const pr = ps.map[p];
    const d = PROVINCE_DEFS[p];
    const boss = bossOf(s, p);
    const inShowcase = showcase.includes(p);
    const tide = d.base + (s.meters.economy - 50) * 0.3;
    let growthTarget = tide + f * 6 + boss.skill;
    if (inShowcase) growthTarget += PROV.showcaseGrowth;
    if (pr.debt > 60) growthTarget -= (pr.debt - 60) * 0.2;
    if (pr.stability < 45) growthTarget -= (45 - pr.stability) * 0.2;
    if (p === 'hongkong') growthTarget -= h * 8;
    pr.growth = round1(clamp(pr.growth + (growthTarget - pr.growth) * 0.25 + (rng.next() * 2 - 1) * 1.5));
    policyGrowth += pr.growth - tide;

    pr.debt = round1(clamp(pr.debt + (p === 'hongkong' ? -0.2 : PROV.debtDrift - f * 0.4 + (inShowcase ? 0.3 : 0) + Math.max(0, boss.skill) * 0.05)));

    let stabTarget = 58 + (pr.growth - 50) * 0.3 - Math.max(0, pr.debt - 70) * 0.3;
    if (!inShowcase && showcase.length) stabTarget -= PROV.jealousy;
    if (ps.poverty && WEST.includes(p)) stabTarget += 6;
    if (p === 'xinjiang' || p === 'tibet') stabTarget += { soft: -6, firm: 4, crackdown: 18 }[ps.security[p]] - 14;
    if (p === 'hongkong') stabTarget = 45 + h * 35 + (pr.growth - 50) * 0.2;
    pr.stability = round1(clamp(pr.stability + (stabTarget - pr.stability) * 0.2 + (rng.next() * 2 - 1) * 1.5));

    // Padding: under pressure to hit targets, bosses round up.
    if (p !== 'hongkong') pr.gap = round1(clamp(pr.gap + boss.padding * (pr.growth < 52 ? 0.35 : 0.1), 0, 20));

    // A popular boss who delivers builds a following.
    const before = pr.cult;
    if (boss.charisma > 1 && pr.growth > 52 && pr.stability > 50) pr.cult = round1(clamp(pr.cult + (boss.charisma - 1) * 4));
    else pr.cult = round1(clamp(pr.cult - 2));
    if (before < PROV.cultStrongman && pr.cult >= PROV.cultStrongman && !pr.strongman) {
      pr.strongman = true;
      news.push({ kind: 'shock', key: 'prov_strongman', turn: s.turn, data: { province: p, boss: boss.id } });
    }
    if (pr.strongman && pr.cult < 50) pr.strongman = false;

    pr.tenure += 1;
    // Posts are a power base: whoever holds them grows their network.
    const gain = (d.key ? (boss.bloc === 'xi' ? 0.06 : 0.03) : 0) + (pr.strongman ? 0.06 : 0);
    if (gain) {
      s.blocs[boss.bloc].strength += gain;
      strengthMoved = true;
    }
    // Leaving a rival's man in place keeps the peace.
    if (boss.bloc !== 'xi') attitude(s, boss.bloc, d.key ? 0.15 : 0.03);
  }
  if (strengthMoved) normalize(s);

  // The centre against the regions.
  bump(s, 'power', -f * 0.3);
  s.capital = Math.round(clamp(s.capital - f * 1.5, 0, 100));
  for (const b of ['tuanpai', 'jiang'] as BlocKey[]) attitude(s, b, f * 0.5);

  // Hong Kong: a tighter grip steadies the street but costs standing abroad, and Taiwan watches.
  bump(s, 'power', (h - 0.3) * 0.3);
  if (h > 0.5) {
    bump(s, 'international', -(h - 0.5) * 0.6);
    region(s, ps, 'europe', -(h - 0.5) * 0.6);
    region(s, ps, 'americas', -(h - 0.5) * 0.6);
    s.strait.tension = round1(clamp(s.strait.tension + (h - 0.5) * 1.0));
  }
  if (ps.hongkong >= 80 && !s.flags.includes('hk_nsl')) {
    s.flags.push('hk_nsl');
    s.strait.tension = round1(clamp(s.strait.tension + 5));
    news.push({ kind: 'shock', key: 'prov_nsl', turn: s.turn });
  }

  // Xinjiang and Tibet.
  for (const r of ['xinjiang', 'tibet'] as FrontierKey[]) {
    if (ps.security[r] !== 'crackdown') {
      if (ps.security[r] === 'soft') bump(s, 'international', 0.1);
      continue;
    }
    bump(s, 'power', 0.2);
    bump(s, 'international', -0.3);
    region(s, ps, 'europe', -0.35);
    region(s, ps, 'americas', -0.25);
    if (r === 'xinjiang') region(s, ps, 'centralasia', -0.15);
    attitude(s, 'security', 0.4);
  }

  // Poverty alleviation in the west.
  if (ps.poverty) {
    if (s.capital >= PROV.povertyCost) {
      s.capital -= PROV.povertyCost;
      bump(s, 'economy', -0.15);
      bump(s, 'mood', 0.15);
      ps.prosperity = round1(clamp(ps.prosperity + 1.5));
      attitude(s, 'tuanpai', 0.2);
      attitude(s, 'elders', 0.2);
    } else {
      ps.poverty = false;
    }
  }
  if (ps.prosperity >= 40 && s.turn >= 32 && !s.flags.includes('poverty_won')) {
    s.flags.push('poverty_won');
    bump(s, 'mood', 3);
    bump(s, 'power', 2);
    news.push({ kind: 'milestone', key: 'prov_poverty', turn: s.turn });
  }

  // The provinces pull on the nation.
  // Growth counts only for what policy adds or takes away, so the national economy does not feed on itself.
  const avgStability = PROVINCES.reduce((sum, p) => sum + ps.map[p].stability, 0) / PROVINCES.length;
  bump(s, 'economy', (policyGrowth / PROVINCES.length) * PROV.economyPull);
  bump(s, 'mood', (avgStability - 55) * PROV.moodPull);

  // Next quarter: new trouble, fresh appointments and inspections.
  const next = s.turn + 1;
  const fresh = newIssues(s, ps, rng, next);
  if (next > CONTENT_END_TURN) {
    // Five-Year Plan years: officials act on standing orders as trouble comes.
    for (const issue of fresh) news.push(respond(s, ps, issue, standingResponse(s, issue.kind), true));
  } else {
    ps.issues = fresh;
    for (const issue of fresh) news.push({ kind: 'shock', key: 'prov_issue', turn: s.turn, data: { issue: issue.id, kind: issue.kind, province: issue.province } });
  }
  const a = allowance(next);
  ps.appointments = a.appointments;
  ps.inspections = a.inspections;
  ps.fiscalSet = false;
  ps.hongkongSet = false;
  s.provinces = ps;
  return news;
}

// ------------------------------------------------------------------ player actions

export function appointCost(state: GameState, p: ProvinceKey): number {
  return prov(state).map[p].strongman ? PROV.strongmanCost : PROV.appointCost;
}

export function canAppointSecretary(state: GameState, p: ProvinceKey, cadreId?: string): boolean {
  const ps = prov(state);
  if (!active(state) || ps.appointments <= 0 || state.capital < appointCost(state, p)) return false;
  return cadreId === undefined || reserveCadres(state).some((c) => c.id === cadreId);
}

/** Post a cadre as Party secretary. The outgoing boss's network resents it, more so for a key post. */
export function appointSecretary(state: GameState, p: ProvinceKey, cadreId: string): GameState {
  if (!canAppointSecretary(state, p, cadreId)) return state;
  const s = structuredClone(state);
  const ps = (s.provinces = prov(s));
  const pr = ps.map[p];
  const old = bossOf(s, p);
  const next = cadre(cadreId)!;
  const key = PROVINCE_DEFS[p].key;
  s.capital -= appointCost(s, p);
  ps.appointments -= 1;
  if (old.bloc !== next.bloc) attitude(s, old.bloc, -PROV.removeAnger * (key ? 2 : 1) * (old.bloc === 'xi' ? 0.5 : 1));
  if (next.bloc !== 'xi') attitude(s, next.bloc, 3);
  if (pr.strongman) {
    s.backlash += PROV.strongmanBacklash;
    attitude(s, old.bloc, -6);
  }
  ps.map[p] = { ...pr, boss: next.id, cult: 0, tenure: 0, strongman: false, gap: round1(pr.gap * 0.5) };
  s.pending.push({ kind: 'action', key: 'prov_appoint', turn: s.turn, data: { province: p, boss: next.id, bloc: next.bloc, old: old.id } });
  s.provinces = ps;
  return s;
}

export function inspectCost(state: GameState): number {
  return state.organs.ccdi ? PROV.inspectCost : PROV.inspectCostNoCcdi;
}

export function canInspect(state: GameState, p: ProvinceKey): boolean {
  return active(state) && prov(state).inspections > 0 && state.capital >= inspectCost(state) && p !== 'hongkong';
}

/** Send inspectors. They report the true figures; padding gives the discipline commission a case against the boss's network. */
export function inspect(state: GameState, p: ProvinceKey): GameState {
  if (!canInspect(state, p)) return state;
  const s = structuredClone(state);
  const ps = (s.provinces = prov(s));
  const pr = ps.map[p];
  const boss = bossOf(s, p);
  s.capital -= inspectCost(s);
  ps.inspections -= 1;
  ps.inspected[p] = s.turn;
  const gap = pr.gap;
  pr.gap = 0;
  if (gap >= PROV.inspectCase) {
    s.blocs[boss.bloc].dirt = Math.round(clamp(s.blocs[boss.bloc].dirt + gap * 1.2));
    attitude(s, boss.bloc, -4);
    bump(s, 'power', 1.5);
    s.pending.push({ kind: 'action', key: 'prov_inspect_case', turn: s.turn, data: { province: p, boss: boss.id, bloc: boss.bloc, gap: growthRate(gap) - 2 } });
  } else {
    s.pending.push({ kind: 'action', key: 'prov_inspect_clean', turn: s.turn, data: { province: p, boss: boss.id, bloc: boss.bloc } });
  }
  s.provinces = ps;
  return s;
}

export function dialRange(state: GameState, value: number, set: boolean): [number, number] {
  if (set) return [value, value];
  const step = state.phase === 'plan' ? PROV.dialStep * 2 : PROV.dialStep;
  return [Math.max(0, value - step), Math.min(100, value + step)];
}

/** Fiscal tug-of-war: let provinces keep more revenue for growth, or claw it back for central control. */
export function setFiscal(state: GameState, v: number): GameState {
  const ps = prov(state);
  if (!active(state)) return state;
  const [lo, hi] = dialRange(state, ps.fiscal, ps.fiscalSet);
  const next = Math.round(clamp(v, lo, hi));
  if (next === ps.fiscal) return state;
  return { ...state, provinces: { ...ps, fiscal: next, fiscalSet: true } };
}

export function setHongKong(state: GameState, v: number): GameState {
  const ps = prov(state);
  if (!active(state)) return state;
  const [lo, hi] = dialRange(state, ps.hongkong, ps.hongkongSet);
  const next = Math.round(clamp(v, lo, hi));
  if (next === ps.hongkong) return state;
  return { ...state, provinces: { ...ps, hongkong: next, hongkongSet: true } };
}

export function setSecurity(state: GameState, r: FrontierKey, level: SecurityLevel): GameState {
  const ps = prov(state);
  if (!active(state) || ps.security[r] === level) return state;
  return { ...state, provinces: { ...ps, security: { ...ps.security, [r]: level } } };
}

export function setOrders(state: GameState, orders: Partial<ProvincesState['orders']>): GameState {
  const ps = prov(state);
  return { ...state, provinces: { ...ps, orders: { ...ps.orders, ...orders } } };
}

/** A showcase can be chosen once per Five-Year Plan (every 20 quarters). */
export function canSetShowcase(state: GameState, key: ShowcaseKey): boolean {
  const ps = prov(state);
  if (!active(state) || ps.showcase === key || state.capital < PROV.showcaseCost) return false;
  return ps.showcaseTurn === null || state.turn - ps.showcaseTurn >= 20 || state.phase === 'plan' && state.turn - ps.showcaseTurn >= 16;
}

export function setShowcase(state: GameState, key: ShowcaseKey): GameState {
  if (!canSetShowcase(state, key)) return state;
  const s = structuredClone(state);
  const ps = (s.provinces = prov(s));
  s.capital -= PROV.showcaseCost;
  ps.showcase = key;
  ps.showcaseTurn = s.turn;
  bump(s, 'power', 1);
  s.pending.push({ kind: 'action', key: 'prov_showcase', turn: s.turn, data: { showcase: key } });
  s.provinces = ps;
  return s;
}

export function togglePoverty(state: GameState): GameState {
  const ps = prov(state);
  if (!active(state) || (!ps.poverty && state.capital < PROV.povertyCost)) return state;
  return { ...state, provinces: { ...ps, poverty: !ps.poverty } };
}
