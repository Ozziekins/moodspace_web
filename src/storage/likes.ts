import type { LikeItem } from './types';

const STORAGE_KEY = "moodspace_likes";

function loadLikes(): LikeItem[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLikes(likes: LikeItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(likes));
}

export const likes = {
  list(): LikeItem[] {
    return loadLikes();
  },

  has(id: number): boolean {
    const all = loadLikes();
    return all.some(item => item.id === id);
  },

  add(item: { id: number; name: string; url: string }): LikeItem {
    const all = loadLikes();
    const existing = all.find(x => x.id === item.id);
    if (existing) return existing;

    const newLike: LikeItem = {
      ...item,
      createdAt: new Date().toISOString(),
    };

    all.push(newLike);
    saveLikes(all);
    return newLike;
  },

  remove(id: number): boolean {
    const all = loadLikes();
    const next = all.filter(x => x.id !== id);
    if (next.length === all.length) return false;
    saveLikes(next);
    return true;
  },
};