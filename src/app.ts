import { generateNames } from "./design/names";
import { getFeed } from "./feed/api";
import { likes } from "./store/likes";
import { renderFeed, renderLikesList, appendToFeed } from "./ui";

export function mountApp() {
  const feedEl = document.getElementById("feed")!;
  const savedEl = document.getElementById("saved-list")!;
  const loadBtn = document.getElementById("load-more") as HTMLButtonElement;

  const PER_ROW = 4;
  const INITIAL_ROWS = 6;
  const names = generateNames(200);

  let nextId = 1;
  function makeBatch(rows: number) {
    const count = rows * PER_ROW;
    const items = getFeed(count, nextId, names.slice(nextId, nextId + count));
    nextId += count;
    return items;
  }

  const initial = makeBatch(INITIAL_ROWS);

  const refreshSaved = () => {
    renderLikesList(savedEl, likes.list(), (id) => {
      likes.remove(id);
      refreshSaved();
    });
  };

  const onToggleLike = (item: {id:number;name:string;url:string}) => {
    if (likes.has(item.id)) likes.remove(item.id);
    else likes.add({ id:item.id, name:item.name, url:item.url });
    refreshSaved();
  };

  renderFeed(feedEl, initial, (id)=>likes.has(id), onToggleLike);
  refreshSaved();

  loadBtn.addEventListener("click", () => {
    const more = makeBatch(1);
    appendToFeed(feedEl, more, (id)=>likes.has(id), onToggleLike);
  });
}
