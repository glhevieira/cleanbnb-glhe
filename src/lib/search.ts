import { z } from 'zod';
import { profiles, type Profile } from '@/config/site';
export function validateProfileSearch(search: Record<string, unknown>): { profil?: Profile } {
  const parsed = z.enum(profiles).safeParse(search['profil']);
  return parsed.success ? { profil: parsed.data } : {};
}
