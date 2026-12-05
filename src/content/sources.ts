// Which kind of paper an event card arrives on. Purely presentational: it never changes an effect.
import type { EventDef } from '../engine/types';

export type SourceFormat = 'directive' | 'neican' | 'cable' | 'leak' | 'flash' | 'weibo' | 'phone';

/** Presenters whose items arrive as a given format by default. */
const BY_CHARACTER: Record<string, SourceFormat> = {
  wang_qishan: 'neican',
  secretary_ma: 'neican',
  dr_qian: 'neican',
  wang_yi: 'cable',
  ambassador: 'leak',
  general_zhao: 'flash',
  aunt_zhang: 'weibo',
  lucy_hou: 'weibo',
};

/** Items whose story is public anger or an internal report, whoever presents them. */
const BY_EVENT: Record<string, SourceFormat> = {
  airpocalypse: 'weibo',
  under_the_dome: 'weibo',
  resemblance: 'weibo',
  boycott: 'weibo',
  football: 'weibo',
  trial: 'weibo',
  stock_crash: 'weibo',
  lazy_cadres: 'neican',
  ghost_city: 'neican',
  capital_flight: 'neican',
  mss_chief: 'neican',
  // Formal decisions stay on red-header paper even from these presenters.
  pla_reform: 'directive',
  victory_parade: 'directive',
  xu_caihou: 'neican',
  guo_boxiong: 'neican',
};

export function sourceOf(ev: EventDef): SourceFormat {
  if (ev.meeting === 'red_phone') return 'phone';
  if (ev.meeting === 'prologue') return 'directive';
  // Gossip arrives as an internal reference report; the summer retreat on red-header paper.
  if (ev.intrigue?.kind === 'beidaihe') return 'directive';
  if (ev.intrigue?.unverified && !BY_EVENT[ev.id] && ev.character !== 'general_zhao') return 'neican';
  return BY_EVENT[ev.id] ?? BY_CHARACTER[ev.character] ?? 'directive';
}
