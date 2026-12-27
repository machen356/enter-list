import { CATEGORY_MAP, SETTING_LABEL } from '../config/categories';
import type { BudgetFilter, CategoryId, CustomIdeaInput, Idea } from '../types';

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} 分钟`;
  const hours = minutes / 60;
  const rounded = Number.isInteger(hours) ? String(hours) : hours.toFixed(1);
  return `${rounded} 小时`;
}

export function formatBudget(budget: number): string {
  return budget <= 0 ? '0 元' : `¥${budget}/人`;
}

export function matchesBudget(budget: number | undefined, filter: BudgetFilter): boolean {
  if (filter === 'all') return true;
  if (budget === undefined) return false;
  if (filter === 'under100') return budget <= 100;
  if (filter === '100to200') return budget > 100 && budget <= 200;
  return budget > 200;
}

export function buildSearchText(idea: Idea): string {
  const category = CATEGORY_MAP[idea.category];
  return [
    idea.title,
    idea.description,
    category.label,
    category.en,
    idea.shyFriendly ? '社恐友好 社恐' : '',
    idea.setting ? SETTING_LABEL[idea.setting] : '',
    idea.budget === undefined ? '' : `预算 ${idea.budget}`,
    idea.stages.join(' '),
    idea.steps.join(' '),
    idea.tip,
  ]
    .join(' ')
    .toLowerCase();
}

/** 所有关键词都要命中，支持「咖啡 室内」这样的组合搜索 */
export function matchesQuery(idea: Idea, query: string, haystack = buildSearchText(idea)): boolean {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return tokens.every((token) => haystack.includes(token));
}

export function createCustomIdea(input: CustomIdeaInput): Idea {
  const randomPart =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);

  return {
    id: `custom-${Date.now().toString(36)}-${randomPart}`,
    category: input.category,
    title: input.title.trim(),
    description: input.description.trim(),
    shyFriendly: false,
    stages: [],
    steps: [],
    tip: '',
    isCustom: true,
  };
}

export function getProgressMessage(done: number, total: number): string {
  if (total === 0) return '清单还空着，先添一个你们的私藏点子吧。';
  if (done === 0) return '清单还空着。先挑一件最不费力的开始。';
  if (done >= total) return '全部打卡完成！接下来，把喜欢的再做一遍。';
  const ratio = done / total;
  if (ratio < 0.25) return `好的开始，你们已经解锁了 ${done} 种相处方式。`;
  if (ratio < 0.5) return '默契正在升温，要不要试试更远一点的地方？';
  if (ratio < 0.75) return '已经过半啦，你们已经是半个约会玩家。';
  return '只差最后几步，就能集齐整本清单。';
}

export const BUDGET_OPTIONS: Array<{ value: BudgetFilter; label: string }> = [
  { value: 'all', label: '预算不限' },
  { value: 'under100', label: '¥100 以内' },
  { value: '100to200', label: '¥100–200' },
  { value: 'over200', label: '¥200 以上' },
];

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === 'string' && value in CATEGORY_MAP;
}
