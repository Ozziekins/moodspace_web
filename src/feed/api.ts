export type FeedItem = { id: number; url: string; name: string };

const TAGS = "interior,furniture";

const HEIGHTS = [420, 480, 560, 640, 680];

function pickHeight(id: number) {
  return HEIGHTS[id % HEIGHTS.length];
}

export function buildImageUrl(id: number, w = 640) {
  const h = pickHeight(id);
  return `https://loremflickr.com/${w}/${h}/${TAGS}?lock=${id}`;
}

export function getFeed(count = 24, startId = 1, names: string[]): FeedItem[] {
  const items: FeedItem[] = [];
  for (let i = 0; i < count; i++) {
    const id = startId + i;
    items.push({
      id,
      url: buildImageUrl(id),
      name: names[i % names.length] || `untitled room ${id}`
    });
  }
  return items;
}
