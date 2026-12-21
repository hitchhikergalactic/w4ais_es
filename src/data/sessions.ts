import { getCollection, type CollectionEntry } from 'astro:content';
import type { Theme } from './site';

export type Session = CollectionEntry<'sessions'>;

export async function getSessions(): Promise<Session[]> {
  const sessions = await getCollection('sessions');
  return sessions.sort((a, b) => a.data.order - b.data.order);
}

// Cada sesión tiene versión clara (session-x.html) y oscura (session-x-dark.html).
export function sessionHref(session: Session, theme: Theme = 'light'): string {
  return `session-${session.id}${theme === 'dark' ? '-dark' : ''}.html`;
}

export type Speaker = { name: string; role?: string; photo?: string; linkedin?: string };

// Ponentes de una sesión: la lista speakers si hay varias; si no, la ponente única de los campos sueltos.
export function speakersOf(s: Session['data']): Speaker[] {
  return s.speakers ?? [{ name: s.speaker, role: s.speakerRole, photo: s.photo, linkedin: s.linkedin }];
}

export const initialsOf = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
