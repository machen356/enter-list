import { useState, type CSSProperties } from 'react';
import {
  Check,
  CircleCheck,
  Clock,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Trash2,
  Undo2,
  Users,
  Wallet,
} from 'lucide-react';
import { CATEGORY_MAP, SETTING_LABEL } from '../config/categories';
import type { Idea } from '../types';
import { formatDuration } from '../lib/utils';
import { Modal } from './Modal';

interface IdeaDetailModalProps {
  idea: Idea;
  done: boolean;
  onClose: () => void;
  onToggleDone: (ideaId: string) => void;
  onDeleteCustom: (ideaId: string) => void;
}

export function IdeaDetailModal({
  idea,
  done,
  onClose,
  onToggleDone,
  onDeleteCustom,
}: IdeaDetailModalProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const category = CATEGORY_MAP[idea.category];
  const CategoryIcon = category.icon;
  const style = {
    '--cat-color': category.color,
    '--cat-soft': category.soft,
  } as CSSProperties;

  const showSetting = Boolean(idea.setting) && !idea.isCustom;
  const showStages = idea.stages.length > 0;
  const showShy = !idea.isCustom;
  const hasFacts = idea.duration !== undefined || idea.budget !== undefined || showSetting || showStages || showShy;

  return (
    <Modal
      labelledBy="detail-title"
      describedBy="detail-desc"
      onClose={onClose}
      size="lg"
      panelClassName="detail-modal"
      closeLabel="关闭提案详情"
    >
      <div className="detail-hero" style={style}>
        <div className="detail-hero-top">
          <span className="detail-cat">
            <span className="detail-cat-icon" aria-hidden="true">
              <CategoryIcon size={15} strokeWidth={2.1} />
            </span>
            {category.label}
            <span className="detail-cat-en">{category.en}</span>
          </span>
          <span className={`detail-no ${idea.isCustom ? 'detail-no--custom' : ''}`}>
            {idea.isCustom ? 'MY IDEA' : `NO. ${String(idea.no ?? 0).padStart(2, '0')}`}
          </span>
        </div>
        <h2 id="detail-title" className="detail-title">
          {idea.title}
        </h2>
        <p id="detail-desc" className="detail-desc">
          {idea.description || '一个只属于你们的私藏点子，等一个好时机去实现。'}
        </p>
      </div>

      <div className="detail-content">
        <div className="detail-main">
          {done && (
            <div className="detail-done-banner">
              <CircleCheck size={19} strokeWidth={2.1} aria-hidden="true" />
              <span>这件小事已经打卡啦。想再做一遍，随时可以。</span>
            </div>
          )}

          {idea.steps.length > 0 && (
            <section className="detail-section" aria-labelledby="detail-howto">
              <h3 id="detail-howto" className="detail-h3">
                <span className="detail-h3-en">HOW TO PLAY</span>
                怎么玩
              </h3>
              <ol className="detail-steps">
                {idea.steps.map((step, index) => (
                  <li key={index}>
                    <span className="step-no" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {idea.tip && (
            <aside className="detail-tip" aria-labelledby="detail-tip-title">
              <span className="detail-tip-icon" aria-hidden="true">
                <Lightbulb size={18} strokeWidth={2} />
              </span>
              <div>
                <h3 id="detail-tip-title">防冷场小锦囊</h3>
                <p>{idea.tip}</p>
              </div>
            </aside>
          )}

          {idea.isCustom && !idea.description && (
            <p className="detail-custom-note">
              还没有写说明也没关系，把当时想到的画面留到见面时再讲给对方听。
            </p>
          )}

          <p className="detail-footnote">
            <span aria-hidden="true">＊</span>
            初次见面，请优先选择人多的公共场所；涉及居家、饮酒或户外的提案，请把安全放在第一位。
          </p>
        </div>

        <aside className="detail-side" aria-label="提案信息">
          {hasFacts ? (
            <dl className="detail-facts">
              {idea.duration !== undefined && (
                <div>
                  <dt>
                    <Clock size={15} strokeWidth={2} aria-hidden="true" />
                    预计时长
                  </dt>
                  <dd>约 {formatDuration(idea.duration)}</dd>
                </div>
              )}
              {idea.budget !== undefined && (
                <div>
                  <dt>
                    <Wallet size={15} strokeWidth={2} aria-hidden="true" />
                    人均预算
                  </dt>
                  <dd>{idea.budget <= 0 ? '0 元' : `约 ¥${idea.budget}`}</dd>
                </div>
              )}
              {showSetting && idea.setting && (
                <div>
                  <dt>
                    <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                    场景
                  </dt>
                  <dd>{SETTING_LABEL[idea.setting]}</dd>
                </div>
              )}
              {showStages && (
                <div>
                  <dt>
                    <Users size={15} strokeWidth={2} aria-hidden="true" />
                    适合阶段
                  </dt>
                  <dd className="fact-chips">
                    {idea.stages.map((stage) => (
                      <span key={stage}>{stage}</span>
                    ))}
                  </dd>
                </div>
              )}
              {showShy && (
                <div>
                  <dt>
                    <HeartHandshake size={15} strokeWidth={2} aria-hidden="true" />
                    社恐友好
                  </dt>
                  <dd>{idea.shyFriendly ? '是，放心去' : '需要一点主动'}</dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="detail-side-note">
              自定义点子没有时长和预算限制，怎么安排，你们说了算。
            </p>
          )}
          <p className="detail-side-cat-note">
            <strong>{category.label}</strong>
            {category.caption}
          </p>
        </aside>
      </div>

      <div className="detail-actions">
        {idea.isCustom ? (
          confirmingDelete ? (
            <div className="delete-confirm">
              <span>确定删除这个自定义点子？</span>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setConfirmingDelete(false)}
              >
                再想想
              </button>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => onDeleteCustom(idea.id)}
              >
                确认删除
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="detail-delete"
              onClick={() => setConfirmingDelete(true)}
            >
              <Trash2 size={15} strokeWidth={2} aria-hidden="true" />
              删除点子
            </button>
          )
        ) : (
          <span className="detail-actions-note">打卡记录只保存在这台设备</span>
        )}

        <div className="detail-actions-right">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            先收着
          </button>
          <button
            type="button"
            className={`btn ${done ? 'btn-outline-coffee' : 'btn-primary'}`}
            onClick={() => onToggleDone(idea.id)}
          >
            {done ? (
              <>
                <Undo2 size={17} strokeWidth={2.1} aria-hidden="true" />
                取消打卡
              </>
            ) : (
              <>
                <Check size={17} strokeWidth={2.4} aria-hidden="true" />
                打卡这件小事
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
