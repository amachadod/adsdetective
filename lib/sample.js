'use strict';

// Invented data for sample mode. None of these advertisers are real.
const SAMPLE = [
  ['Sample Tea House', 214, 9, 'Sample: a starter kit with a slow morning video.', ['facebook', 'instagram'], 480000, ['Long runner', 'Many ads']],
  ['Sample Card Battler', 151, 4, 'Sample: build a deck and challenge a friend.', ['facebook', 'instagram'], 95000, ['Long runner']],
  ['Sample Skin Lab', 126, 6, 'Sample: a serum routine in three steps.', ['facebook', 'instagram', 'messenger'], 210000, ['Long runner', 'Many ads']],
  ['Sample Trail Shoes', 73, 3, 'Sample: a runner tests one pair for a month.', ['facebook'], 38000, []],
  ['Sample Meal Box', 58, 7, 'Sample: dinner for two in twenty minutes.', ['facebook', 'instagram', 'audience_network'], 160000, ['Many ads']],
  ['Sample Language App', 31, 2, 'Sample: order a coffee in Portuguese.', ['instagram'], 22000, []],
  ['Sample Desk Lamp', 12, 5, 'Sample: one lamp, three moods.', ['facebook', 'instagram'], 51000, ['Many ads']],
  ['Sample Retro Console', 6, 1, 'Sample: a pocket console for old favourites.', ['facebook'], null, ['New']],
];

function sampleResult() {
  const today = new Date();
  const advertisers = SAMPLE.map(([advertiser, days, adCount, snippet, platforms, maxReach, signals]) => ({
    advertiser,
    pageId: '',
    adCount,
    activeCount: adCount,
    longestDays: days,
    firstSeen: new Date(today.getTime() - days * 86400000).toISOString().slice(0, 10),
    platforms,
    languages: ['en'],
    maxReach,
    snippet,
    signals,
    adLibraryUrl: null,
  }));
  return { advertisers, totals: { advertisers: advertisers.length, ads: advertisers.reduce((n, a) => n + a.adCount, 0) } };
}

module.exports = { sampleResult };
