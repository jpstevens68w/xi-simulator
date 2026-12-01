import { en } from './en';
import type { Locale } from './en';
import type { EventDef, EventText } from '../engine/types';

export type { Locale };

/** Register locales here. A missing key in a locale falls back to English. */
export const LOCALES: Record<string, Locale> = { en };

let current: Locale = en;

export function setLocale(lang: string) {
  current = LOCALES[lang] ?? en;
}

export function L(): Locale {
  return current;
}

/** Replace {name} placeholders. */
export function fmt(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

/** UI string by key with placeholder substitution. */
export function t(key: keyof Locale['ui'], vars?: Record<string, string | number>): string {
  const v = (current.ui[key] ?? en.ui[key]) as unknown;
  return typeof v === 'string' ? fmt(v, vars) : String(key);
}

/** Text for an event: inline text (e.g. generated events) wins over the locale file. */
export function eventText(ev: EventDef): EventText {
  const key = ev.textKey ?? ev.id;
  return ev.inlineText ?? current.events[key] ?? en.events[key] ?? { title: ev.id, text: '', choices: {} };
}

export function dateLabel(year: number, quarter: number): string {
  return t('quarter', { q: quarter, year });
}
