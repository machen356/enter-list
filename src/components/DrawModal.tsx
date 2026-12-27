import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  Clock,
  Dices,
  HeartHandshake,
  Lightbulb,
  RefreshCw,
  Wallet,
} from 'lucide-react';
import { CATEGORY_MAP } from '../config/categories';
import type { Idea } from '../types';
import { formatBudget, formatDuration } from '../lib/utils';
import { Modal } from './Modal';

interface DrawModalProps {
  ideas: Idea[];
  doneIds: string[];
  onClose: () => void;
  onAccept: (idea: Idea) => void;
}

const DRAW_DURATION_MS = 900;
const SHUFFLE_INTERVAL_MS = 70;

export function DrawModal({ ideas, doneIds, onClose, onAccept }: DrawModalProps) {
  const doneSet = useMemo(() => new Set(doneIds), [doneIds]);
  const [phase, setPhase] = useState<'drawing' | 'result'>('drawing');
  const [display, setDisplay] = useState<Idea | null>(ideas[0] ?? null);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const startDraw = useCallback(
    (excludeId: string | null) => {
      clearTimers();
      if (ideas.length === 0) return;

      const notDone = ideas.filter((idea) => !doneSet.has(idea.id));
      const primaryPool = notDone.length > 0 ? notDone : ideas;
      const withoutPrevious = primaryPool.filter((idea) => idea.id !== excludeId);
      const pool = withoutPrevious.length > 0 ? withoutPrevious : primaryPool;
      const pick = pool[Math.floor(Math.random() * pool.length)];

      const reduceMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduceMotion || ideas.length < 2) {
        setDisplay(pick);
        setPhase('result');
        return;
      }

      setPhase('drawing');
      intervalRef.current = window.setInterval(() => {
        const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
        setDisplay(randomIdea);
      }, SHUFFLE_INTERVAL_MS);

      timeoutRef.current = window.setTimeout(() => {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        timeoutRef.current = null;
        setDisplay(pick);
        setPhase('result');
      }, DRAW_DURATION_MS);
    },
    [clearTimers, doneSet, ideas],
  );

  useEffect(() => {
    startDraw(null);
    return clearTimers;
  }, [clearTimers, startDraw]);

  const remainingCount = ideas.reduce((count, idea) => count + (doneSet.has(idea.id) ? 0 : 1), 0);
  const category = display ? CATEGORY_MAP[display.category] : null;
  const CategoryIcon = category?.icon;
  const style = category
    ? ({ '--cat-color': category.color, '--cat-soft': category.soft } as CSSProperties)
    : undefined;

  const isResult = phase === 'result';
  const alreadyDone = display ? doneSet.has(display.id) : false;
  const cardTitle = display?.title ?? '';

  return (
    <Modal
      labelledBy="draw-title"
      describedBy="draw-sub"
      onClose={onClose}
      size="md"
      overlayClassName="draw-overlay"
      panelClassName="draw-modal"
      closeLabel="关闭手气抽签"
    >
      <div className="draw-head">
        <span className="kicker kicker-plain">
          <Dices size={14} strokeWidth={2.1} aria-hidden="true" />
          LUCKY DRAW · 手气抽签
        </span>
        <h2 id="draw-title" className="draw-heading">
          {isResult ? '抽中了，就它吧？' : '正在替你们翻清单…'}
        </h2>
        <p id="draw-sub" className="draw-sub">
          {remainingCount > 0
            ? `从 ${remainingCount} 个还没打卡的提案里，替你们抽一个。`
            : '全部提案都打卡过啦，再抽一次重温心动。'}
        </p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {isResult ? `抽中了：${cardTitle}` : '正在抽取'}
      </p>

      <div
        className={`draw-card ${isResult ? 'is-result' : 'is-drawing'}`}
        style={style}
        aria-busy={!isResult}
      >
        {display && category && CategoryIcon ? (
          <>
            <div className="draw-card-top">
              <span className="draw-cat">
                <span className="draw-cat-icon" aria-hidden="true">
                  <CategoryIcon size={14} strokeWidth={2.1} />
                </span>
                {category.label}
              </span>
              <span className="draw-no">
                {display.isCustom ? 'MY IDEA' : `NO. ${String(display.no ?? 0).padStart(2, '0')}`}
              </span>
            </div>

            <p className="draw-card-title">{display.title}</p>
            <p className="draw-card-desc">{display.description}</p>

            <ul className="draw-card-meta" aria-label="提案信息">
              {display.duration !== undefined && (
                <li>
                  <Clock size={14} strokeWidth={2} aria-hidden="true" />
                  约 {formatDuration(display.duration)}
                </li>
              )}
              {display.budget !== undefined && (
                <li>
                  <Wallet size={14} strokeWidth={2} aria-hidden="true" />
                  {formatBudget(display.budget)}
                </li>
              )}
              {display.shyFriendly && (
                <li>
                  <HeartHandshake size={14} strokeWidth={2} aria-hidden="true" />
                  社恐友好
                </li>
              )}
            </ul>

            <div className={`draw-tip ${isResult ? '' : 'is-hidden'}`} aria-hidden={!isResult}>
              <Lightbulb size={16} strokeWidth={2} aria-hidden="true" />
              <p>{display.tip || '没有固定玩法，跟着当时的心情走就好。'}</p>
            </div>
          </>
        ) : (
          <p className="draw-empty">清单里暂时没有可以抽的提案。</p>
        )}
      </div>

      <div className="draw-actions">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => startDraw(display?.id ?? null)}
          disabled={!isResult || ideas.length < 2}
        >
          <RefreshCw size={16} strokeWidth={2.1} aria-hidden="true" />
          换一个
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            if (!display) return;
            onAccept(display);
            onClose();
          }}
          disabled={!isResult || !display}
        >
          {alreadyDone ? '就它了，收下这张签' : '就它了，去打卡'}
          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </Modal>
  );
}
