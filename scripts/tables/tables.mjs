// Shared by scripts/tables/build.mjs and the tablesAsPictures filter in eleventy.config.js.
import { createHash } from 'node:crypto';
import * as cheerio from 'cheerio';

export const TABLE_PATTERN = /<table[\s\S]*?<\/table>/g;

const tidy = (text) => text.replace(/\s+/g, ' ').trim();

// The table's cells as text, one array per row.
export function tableRows(html) {
  const $ = cheerio.load(html, null, false);
  $('br').replaceWith(' ');
  return $('tr')
    .map((_, tr) => [$(tr).find('th, td').map((_, cell) => tidy($(cell).text())).get()])
    .get()
    .filter((row) => row.some(Boolean));
}

// A short key that changes only when the table's text does.
export const tableKey = (html) =>
  createHash('sha1').update(tableRows(html).map((row) => row.join(' | ')).join('\n')).digest('hex').slice(0, 12);

// The test crosspost.njk and crosspost-single.njk use, read from a post's front matter.
export function isCrosspost(source) {
  const front = source.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';
  const field = (name) => front.match(new RegExp(`^${name}:\\s*(.*)$`, 'm'))?.[1] || '';
  const tags = field('internal_tags');
  const topics = field('topics');
  const title = field('title').replace(/^["']|["']$/g, '').toLowerCase();
  return ['"#the-druid-deep-dive"', '"#ddd"', '"#sagix-apothecary"', '"#videos"', '"#video"'].some((t) => tags.includes(t))
    || topics.includes('"The Druid Deep Dive"') || title.includes('druid deep dive') || title.startsWith('video') || title.startsWith('new video');
}

// The text of the block just before a table, to find where it goes when adding the picture by hand.
export function textBefore(source, index) {
  const blocks = source.slice(0, index).replace(/<\/?[a-zA-Z][^>]*>/g, '\n').split(/\n\s*\n|\n/).map(tidy).filter((t) => t.length > 1);
  return blocks.at(-1) || '';
}
