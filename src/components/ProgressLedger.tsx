import type { CSSProperties } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../config/categories';
import type { Idea } from '../types';
import { getProgressMessage } from '../lib/utils';

interface ProgressLedgerProps {
  ideas: Idea[];
  doneIds: string[];
  customCount: number;
  onReset: () => void;
}

export function ProgressLedger({ ideas, doneIds, customCount, onReset }: ProgressLedgerProps) {
  const doneSet = new Set(doneIds);
  const total = ideas.length;
  const doneCount = ideas.reduce((count, idea) => count + (doneSet.has(idea.id) ? 1 : 0), 0);
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);
  const allDone = total > 0 && doneCount === total;
  const hasRecords = doneCount > 0 || customCount > 0;
  const message = getProgressMessage(doneCount, total);

  const categoryStats = CATEGORIES.map((category) => {
    const inCategory = ideas.filter((idea) => idea.category === category.id);
    const done = inCategory.reduce((count, idea) => count + (doneSet.has(idea.id) ? 1 : 0), 0);
    return {
      ...category,
      done,
      total: inCategory.length,
      percent: inCategory.length === 0 ? 0 : Math.round((done / inCategory.length) * 100),
    };
  });

  return (
    <section id="ledger" className="ledger-section" aria-labelledby="ledger-title">
      <div className="container">
        <div className={`ledger ${allDone ? 'is-complete' : ''}`}>
          <div className="ledger-top">
            <div className="ledger-eyebrow">
              <span className="kicker kicker-plain">YOUR DATE LEDGER</span>
              <span className="ledger-auto">自动保存在本机</span>
            </div>
            {hasRecords ? (
              <button type="button" className="ledger-reset" onClick={onReset}>
                <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
                重置记录
              </button>
            ) : (
              <span className="ledger-hint">还没有打卡记录，随时可以开始</span>
            )}
          </div>

          <div className="ledger-main">
            <div className="ledger-count" aria-hidden="true">
              <span className="ledger-count-done">{String(doneCount).padStart(2, '0')}</span>
              <span className="ledger-count-total">/ {total}</span>
            </div>

            <div className="ledger-body">
              <div className="ledger-title-row">
                <h2 id="ledger-title">我们的打卡簿</h2>
                <span className="ledger-percent">{percent}%</span>
              </div>
              <div
                className="ledger-bar"
                role="progressbar"
                aria-label="打卡进度"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={doneCount}
                aria-valuetext={`已完成 ${doneCount} / ${total}`}
              >
                <span className="ledger-bar-fill" style={{ width: `${percent}%` }} />
              </div>
              <p className="ledger-message" aria-live="polite">
                {allDone && <Sparkles size={15} strokeWidth={2.2} aria-hidden="true" />}
                {message}
              </p>
            </div>

            {allDone && (
              <div className="ledger-complete-stamp" aria-hidden="true">
                全部点亮
              </div>
            )}
          </div>

          <ul className="ledger-cats" aria-label="各分类打卡进度">
            {categoryStats.map((category) => {
              const Icon = category.icon;
              const style = {
                '--cat-color': category.color,
                '--cat-soft': category.soft,
              } as CSSProperties;
              return (
                <li key={category.id} className="ledger-cat" style={style}>
                  <div className="ledger-cat-head">
                    <span className="ledger-cat-icon" aria-hidden="true">
                      <Icon size={14} strokeWidth={2} />
                    </span>
                    <span className="ledger-cat-name">{category.label}</span>
                    <span className="ledger-cat-count">
                      {category.done}/{category.total}
                    </span>
                  </div>
                  <div className="ledger-cat-bar" aria-hidden="true">
                    <span style={{ width: `${category.percent}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
