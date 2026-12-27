import { ChevronDown, HeartHandshake, RotateCcw, Search, Wallet, X } from 'lucide-react';
import { CATEGORIES } from '../config/categories';
import type { BudgetFilter, CategoryId } from '../types';
import { BUDGET_OPTIONS } from '../lib/utils';

export interface FilterState {
  category: CategoryId | 'all';
  query: string;
  budget: BudgetFilter;
  shyOnly: boolean;
}

interface FilterBarProps {
  filters: FilterState;
  counts: Record<CategoryId | 'all', number>;
  resultCount: number;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<FilterState>) => void;
  onReset: () => void;
}

export function FilterBar({
  filters,
  counts,
  resultCount,
  hasActiveFilters,
  onChange,
  onReset,
}: FilterBarProps) {
  const activeCategoryLabel =
    filters.category === 'all' ? null : CATEGORIES.find((category) => category.id === filters.category)?.label;

  return (
    <div className="filter-shell">
      <div className="filter-tabs" role="group" aria-label="按场景筛选">
        <button
          type="button"
          className={`filter-tab ${filters.category === 'all' ? 'is-active' : ''}`}
          aria-pressed={filters.category === 'all'}
          onClick={() => onChange({ category: 'all' })}
        >
          全部
          <span className="filter-tab-count">{counts.all}</span>
        </button>
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`filter-tab ${filters.category === category.id ? 'is-active' : ''}`}
            aria-pressed={filters.category === category.id}
            onClick={() => onChange({ category: category.id })}
          >
            {category.label}
            <span className="filter-tab-count">{counts[category.id]}</span>
          </button>
        ))}
      </div>

      <div className="filter-controls">
        <div className="search-field">
          <Search size={17} strokeWidth={2} aria-hidden="true" />
          <label htmlFor="idea-search" className="sr-only">
            搜索提案
          </label>
          <input
            id="idea-search"
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder="搜玩法、场景或关键词…"
            autoComplete="off"
            enterKeyHint="search"
          />
          {filters.query.length > 0 && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onChange({ query: '' })}
              aria-label="清空搜索关键词"
            >
              <X size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          )}
        </div>

        <label className="select-field">
          <Wallet size={16} strokeWidth={2} aria-hidden="true" />
          <span className="sr-only">人均预算</span>
          <select
            value={filters.budget}
            onChange={(event) => onChange({ budget: event.target.value as BudgetFilter })}
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown size={15} strokeWidth={2} aria-hidden="true" className="select-chevron" />
        </label>

        <button
          type="button"
          className={`filter-toggle ${filters.shyOnly ? 'is-active' : ''}`}
          aria-pressed={filters.shyOnly}
          onClick={() => onChange({ shyOnly: !filters.shyOnly })}
        >
          <HeartHandshake size={16} strokeWidth={2} aria-hidden="true" />
          只看社恐友好
        </button>
      </div>

      <div className="filter-summary">
        <p aria-live="polite">
          找到 <strong>{resultCount}</strong> 个提案
          {activeCategoryLabel ? ` · ${activeCategoryLabel}` : ''}
          {filters.query.trim() ? ` · 含「${filters.query.trim()}」` : ''}
          {filters.shyOnly ? ' · 社恐友好' : ''}
        </p>
        {hasActiveFilters && (
          <button type="button" className="clear-filters" onClick={onReset}>
            <RotateCcw size={13} strokeWidth={2.2} aria-hidden="true" />
            清空筛选
          </button>
        )}
      </div>
    </div>
  );
}
