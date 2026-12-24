import { getCollection } from 'astro:content';
import { sitePath } from './site-path';

const publicationDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' });
const displayDate = new Intl.DateTimeFormat('de-DE', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export const newsIndex = sitePath('/news/');
export const newsPath = (slug: string) => sitePath(`/news/${slug}/`);
export const newsDateISO = (date: Date) => date.toISOString().slice(0, 10);
export const formatNewsDate = (date: Date) => displayDate.format(date);

export async function getPublishedNews() {
  const today = publicationDay.format(new Date());
  const entries = await getCollection('news', ({ data }) => newsDateISO(data.publishDate) <= today);
  return entries.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}
