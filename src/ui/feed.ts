import type { FeedItem } from "../feed/api";
import { el } from "./elements";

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

export function renderLikesList(
  root: HTMLElement,
  items: { id: number; name: string; url: string }[],
  onRemove: (id: number) => void
) {
  root.innerHTML = "";
  if (!items.length) {
    root.append(el("p", "muted", "no saved moods yet"));
    return;
  }
  items.forEach(x => {
    const row = el("div", "saved-item");
    const img = el("img", "saved-thumb") as HTMLImageElement;
    img.src = x.url;
    img.alt = x.name;
    const text = el("div", "", x.name);
    const btn = el("button", "btn", "remove");
    btn.addEventListener("click", () => onRemove(x.id));
    row.append(img, text, btn);
    root.append(row);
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
