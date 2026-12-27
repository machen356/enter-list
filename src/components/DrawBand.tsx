import { Dices, Sparkles } from 'lucide-react';

interface DrawBandProps {
  onDraw: () => void;
}

export function DrawBand({ onDraw }: DrawBandProps) {
  return (
    <section className="draw-band-section" aria-labelledby="draw-band-title">
      <div className="container">
        <div className="draw-band">
          <div className="draw-band-copy">
            <span className="kicker kicker-cream">CAN&apos;T DECIDE?</span>
            <h2 id="draw-band-title">
              选择困难？
              <br />
              <span className="draw-band-accent">让手气</span>替你们决定。
            </h2>
            <p>
              从还没打卡的提案里随机抽一个。抽到不喜欢的可以换；抽到心动的，今晚就出发。
            </p>
            <button type="button" className="btn btn-cream btn-lg" onClick={onDraw}>
              <Dices size={19} strokeWidth={2} aria-hidden="true" />
              抽一个今晚的提案
            </button>
          </div>

          <div className="draw-band-art" aria-hidden="true">
            <div className="lucky-card lucky-card-back" />
            <div className="lucky-card lucky-card-main">
              <div className="lucky-top">
                <span>LUCKY DATE</span>
                <span>NO. 001</span>
              </div>
              <div className="lucky-face">
                <span>?</span>
                <Sparkles size={26} strokeWidth={1.8} />
              </div>
              <div className="lucky-perf" />
              <div className="lucky-bottom">
                <span>凭此签，换一次心动</span>
                <span>✦</span>
              </div>
            </div>
            <div className="lucky-seal">
              <span>
                交给
                <br />
                手气
              </span>
            </div>
            <svg className="lucky-doodle lucky-doodle-star" viewBox="0 0 24 24">
              <path
                d="M12 1 C12.8 8 16 11.2 23 12 C16 12.8 12.8 16 12 23 C11.2 16 8 12.8 1 12 C8 11.2 11.2 8 12 1 Z"
                fill="currentColor"
              />
            </svg>
            <svg className="lucky-doodle lucky-doodle-ring" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
