import type { CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Clock,
  Dices,
  Heart,
  HeartHandshake,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { CATEGORY_MAP } from '../config/categories';
import { HERO_IDEA_ID, IDEAS } from '../data/ideas';
import { formatDuration } from '../lib/utils';
import { HeroIllustration } from './HeroIllustration';

interface HeroProps {
  totalIdeas: number;
  onDraw: () => void;
  onOpenDetail: (ideaId: string) => void;
}

function HeroStamp() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="hero-stamp-path" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="#FAF8F5" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text
        fill="currentColor"
        fontFamily="Figtree Variable, Noto Sans SC Variable, sans-serif"
        fontSize="8.3"
        fontWeight="700"
        letterSpacing="1.8"
      >
        <textPath href="#hero-stamp-path" startOffset="0">
          GOOD DATE · 不尬聊认证 · GOOD DATE · 不踩雷保证 ·
        </textPath>
      </text>
      <text
        x="60"
        y="57"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Noto Serif SC Variable, serif"
        fontSize="16"
        fontWeight="800"
      >
        不尬聊
      </text>
      <text
        x="60"
        y="73"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Noto Sans SC Variable, sans-serif"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="3.5"
      >
        认证
      </text>
      <text x="60" y="86" textAnchor="middle" fill="currentColor" fontSize="8">
        ★
      </text>
    </svg>
  );
}

export function Hero({ totalIdeas, onDraw, onOpenDetail }: HeroProps) {
  const idea = IDEAS.find((item) => item.id === HERO_IDEA_ID) ?? IDEAS[0];
  const category = CATEGORY_MAP[idea.category];
  const CategoryIcon = category.icon;
  const categoryStyle = {
    '--cat-color': category.color,
    '--cat-soft': category.soft,
  } as CSSProperties;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-couple">
            <p className="hero-couple-names">
              马琛 <span className="hero-couple-amp" aria-hidden="true">&amp;</span> 彭景鑫
            </p>
            <p className="hero-couple-tag">
              <span className="eyebrow-dot" aria-hidden="true" />
              专属约会清单
            </p>
          </div>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-line">相亲，也可以</span>
            <span className="hero-title-line hero-title-accent">
              很好玩<span className="hero-title-period">。</span>
              <svg
                className="hero-underline"
                viewBox="0 0 300 22"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M5 15 C 68 4, 188 2, 294 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M36 21 C 105 13, 198 13, 262 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-lead">
            给<strong>马琛</strong>和<strong>彭景鑫</strong>的 {totalIdeas} 件不费力、不踩雷的小事。挑一个今晚就出发，或者，把选择交给手气。
          </p>

          <div className="hero-cta">
            <button type="button" className="btn btn-primary btn-lg" onClick={onDraw}>
              <Dices size={19} strokeWidth={2} aria-hidden="true" />
              帮我抽一个
            </button>
            <a className="btn btn-outline btn-lg" href="#list">
              先逛逛清单
              <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero-facts" aria-label="清单特点">
            <li>
              <strong>{totalIdeas}</strong> 个提案
            </li>
            <li>
              <strong>6</strong> 种场景
            </li>
            <li>
              <strong>¥0</strong> 起
            </li>
            <li>无需登录</li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="hero-back-card" aria-hidden="true">
            <span>TOP 03</span>
            <strong>
              初次见面
              <br />
              不踩雷
            </strong>
            <i />
          </div>

          <article className="hero-ticket" aria-label="给马琛和彭景鑫的推荐">
            <div className="ticket-top">
              <span className="ticket-kicker">
                <Sparkles size={13} strokeWidth={2.2} aria-hidden="true" />
                给马琛 &amp; 彭景鑫的推荐
              </span>
              <span className="ticket-no">
                NO. {String(idea.no ?? 0).padStart(2, '0')} / {totalIdeas}
              </span>
            </div>

            <div className="ticket-illustration">
              <HeroIllustration />
            </div>

            <div className="ticket-body">
              <div className="ticket-tags">
                <span className="mini-cat" style={categoryStyle}>
                  <CategoryIcon size={13} strokeWidth={2} aria-hidden="true" />
                  {category.label}
                </span>
                {idea.shyFriendly && (
                  <span className="mini-tag">
                    <HeartHandshake size={13} strokeWidth={2} aria-hidden="true" />
                    社恐友好
                  </span>
                )}
              </div>

              <p className="ticket-title">{idea.title}</p>
              <p className="ticket-desc">{idea.description}</p>

              <div className="ticket-meta">
                {idea.duration !== undefined && (
                  <span>
                    <Clock size={14} strokeWidth={2} aria-hidden="true" />
                    约 {formatDuration(idea.duration)}
                  </span>
                )}
                {idea.budget !== undefined && (
                  <span>
                    <Wallet size={14} strokeWidth={2} aria-hidden="true" />
                    人均约 ¥{idea.budget}
                  </span>
                )}
              </div>

              <button type="button" className="ticket-link" onClick={() => onOpenDetail(idea.id)}>
                看看怎么玩
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>

            <div className="ticket-perf" aria-hidden="true" />
            <div className="ticket-stub">
              <div className="stub-copy">
                <span className="stub-label">ADMIT TWO · 马琛 &amp; 彭景鑫</span>
                <span className="stub-text">有效期：心动的时候</span>
              </div>
              <span className="barcode" aria-hidden="true" />
            </div>
          </article>

          <div className="hero-note" aria-hidden="true">
            <span className="hero-note-tape" />
            <p>
              不用硬找话题，
              <br />
              一起做点小事就好。
            </p>
            <Heart size={15} strokeWidth={2} className="hero-note-heart" />
          </div>

          <div className="hero-stamp">
            <HeroStamp />
          </div>
        </div>
      </div>
    </section>
  );
}
