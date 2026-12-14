import type { Relationship, SiteData } from '@/types';
import { buildDefaultPages, defaultDesignSettings } from './defaults';

/** Template demo content (clearly sample data — used only for theme previews, never saved). */
export function sampleSite(
  themeId: string,
  opts: { recipient?: string; sender?: string; relationship?: Relationship; description?: string; pages?: number } = {},
): SiteData {
  const relationship = opts.relationship ?? 'Best Friend';
  return {
    websiteTitle: 'Happy New Year',
    recipientName: opts.recipient?.trim() || 'Rahul',
    senderName: opts.sender?.trim() || 'Aarav',
    themeId,
    pages: buildDefaultPages(relationship, opts.description ?? '', opts.pages ?? 5),
    designSettings: defaultDesignSettings(themeId),
  };
}
