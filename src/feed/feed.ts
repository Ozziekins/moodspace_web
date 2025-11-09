import type { FeedItem } from '../api';
import { el } from '../ui';

export function renderFeed(
  root: HTMLElement,
  items: FeedItem[],
  isLiked: (id: number) => boolean,
  onToggleLike: (item: FeedItem) => void
) {
  root.innerHTML = "";
  items.forEach(item => {
    const tile = el("div", "tile");
    const img = new Image();
    img.src = item.url;
    img.alt = item.name;
    tile.append(img);

    const overlay = el("div", "overlay");
    const top = el("div", "overlay-top");

    const heart = el("button", "icon-btn heart", isLiked(item.id) ? "♥" : "♡");

    heart.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onToggleLike(item);

      const liked = heart.classList.toggle("active");
      heart.textContent = liked ? "♥" : "♡";
    });

    top.append(heart);

    const nameBadge = el("div", "name-badge", item.name);
    overlay.append(top, nameBadge);
    tile.append(overlay);

    root.append(tile);
  });
}

export function appendToFeed(
  root: HTMLElement,
  items: FeedItem[],
  isLiked: (id: number) => boolean,
  onToggleLike: (item: FeedItem) => void
) {
  items.forEach(item => {
    const tile = el("div", "tile");
    const img = new Image();
    img.src = item.url;
    img.alt = item.name;
    tile.append(img);

    const overlay = el("div", "overlay");
    const top = el("div", "overlay-top");

    const heart = el("button", "icon-btn heart", isLiked(item.id) ? "♥" : "♡");
    heart.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onToggleLike(item);

      const liked = heart.classList.toggle("active");
      heart.textContent = liked ? "♥" : "♡";
    });

    top.append(heart);

    const nameBadge = el("div", "name-badge", item.name);
    overlay.append(top, nameBadge);
    tile.append(overlay);

    root.append(tile);
  });
}