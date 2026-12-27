import type { CSSProperties } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  HeartHandshake,
  Wallet,
} from 'lucide-react';
import { CATEGORY_MAP } from '../config/categories';
import type { Idea } from '../types';
import { formatBudget, formatDuration } from '../lib/utils';

interface IdeaCardProps {
  idea: Idea;
  done: boolean;
  onOpen: (ideaId: string) => void;
  onToggleDone: (ideaId: string) => void;
}

export function IdeaCard({ idea, done, onOpen, onToggleDone }: IdeaCardProps) {
  const category = CATEGORY_MAP[idea.category];
  const CategoryIcon = category.icon;
  const style = {
    '--cat-color': category.color,
    '--cat-soft': category.soft,
  } as CSSProperties;
  const description = idea.description || '一个只属于你们的私藏点子，等一个好时机去实现。';
  const hasMeta = idea.duration !== undefined || idea.budget !== undefined || idea.shyFriendly;

  return (
    <article className={`idea-card ${done ? 'is-done' : ''}`} style={style}>
      <div className="card-top">
        <span className="card-cat">
          <span className="card-cat-icon" aria-hidden="true">
            <CategoryIcon size={14} strokeWidth={2.1} />
          </span>
          {category.label}
        </span>
        <span className={`card-no ${idea.isCustom ? 'card-no--custom' : ''}`}>
          {idea.isCustom ? 'MY IDEA' : `NO. ${String(idea.no ?? 0).padStart(2, '0')}`}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-title">
          <button type="button" className="card-title-btn" onClick={() => onOpen(idea.id)}>
            {idea.title}
          </button>
        </h3>
        <p className="card-desc">{description}</p>
      </div>

      {hasMeta && (
        <ul className="card-meta" aria-label="提案信息">
          {idea.duration !== undefined && (
            <li>
              <Clock size={14} strokeWidth={2} aria-hidden="true" />
              {formatDuration(idea.duration)}
            </li>
          )}
          {idea.budget !== undefined && (
            <li>
              <Wallet size={14} strokeWidth={2} aria-hidden="true" />
              {formatBudget(idea.budget)}
            </li>
          )}
          {idea.shyFriendly && (
            <li className="card-meta-shy">
              <HeartHandshake size={14} strokeWidth={2} aria-hidden="true" />
              社恐友好
            </li>
          )}
        </ul>
      )}

      <div className="card-foot">
        <button type="button" className="card-link" onClick={() => onOpen(idea.id)}>
          看玩法
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`check-btn ${done ? 'is-done' : ''}`}
          aria-pressed={done}
          aria-label={done ? `已打卡：${idea.title}（取消打卡）` : `打卡：${idea.title}`}
          onClick={() => onToggleDone(idea.id)}
        >
          <span className="check-box" aria-hidden="true">
            {done && <Check size={12} strokeWidth={3.2} />}
          </span>
          {done ? '已打卡' : '打卡'}
        </button>
      </div>
    </article>
  );
}
