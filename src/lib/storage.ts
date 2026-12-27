import { IDEAS } from '../data/ideas';
import type { Idea, PersistedState } from '../types';
import { isCategoryId } from './utils';

export const STORAGE_KEY = 'xq-date-playbook:v1';

const EMPTY_STATE: PersistedState = { doneIds: [], customIdeas: [] };

function sanitizeCustomIdea(value: unknown): Idea | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Record<string, unknown>;
  if (raw.isCustom !== true) return null;
  if (typeof raw.id !== 'string' || !raw.id.startsWith('custom-') || raw.id.length > 80) return null;
  if (!isCategoryId(raw.category)) return null;
  if (typeof raw.title !== 'string') return null;
  const title = raw.title.trim().slice(0, 30);
  if (!title) return null;
  const description = typeof raw.description === 'string' ? raw.description.trim().slice(0, 80) : '';
  const duration =
    typeof raw.duration === 'number' && Number.isFinite(raw.duration) && raw.duration > 0
      ? Math.min(raw.duration, 24 * 60)
      : undefined;
  const budget =
    typeof raw.budget === 'number' && Number.isFinite(raw.budget) && raw.budget >= 0
      ? Math.min(Math.round(raw.budget), 100_000)
      : undefined;

  return {
    id: raw.id,
    category: raw.category,
    title,
    description,
    duration,
    budget,
    shyFriendly: false,
    stages: [],
    steps: [],
    tip: '',
    isCustom: true,
  };
}

export function loadState(): PersistedState {
  if (typeof window === 'undefined') return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return EMPTY_STATE;

    const data = parsed as Record<string, unknown>;
    const customIdeas: Idea[] = [];
    const seenIds = new Set(IDEAS.map((idea) => idea.id));

    if (Array.isArray(data.customIdeas)) {
      for (const candidate of data.customIdeas) {
        const idea = sanitizeCustomIdea(candidate);
        if (idea && !seenIds.has(idea.id)) {
          seenIds.add(idea.id);
          customIdeas.push(idea);
        }
      }
    }

    const doneIds: string[] = [];
    if (Array.isArray(data.doneIds)) {
      const seenDone = new Set<string>();
      for (const id of data.doneIds) {
        if (typeof id === 'string' && seenIds.has(id) && !seenDone.has(id)) {
          seenDone.add(id);
          doneIds.push(id);
        }
      }
    }

    return { doneIds, customIdeas };
  } catch {
    return EMPTY_STATE;
  }
}

export function saveState(state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 隐私模式或存储已满时静默降级：本次会话仍然可用，只是不会持久化。
  }
}
