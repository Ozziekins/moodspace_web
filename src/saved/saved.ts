import { el } from '../ui';
import type { LikeItem } from '../storage';

export function renderSavedList(
  root: HTMLElement,
  items: LikeItem[],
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