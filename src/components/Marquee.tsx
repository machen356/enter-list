const PHRASES = ['不尬聊', '不踩雷', '不将就', '好好玩', '两个人', '一件事'];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((groupIndex) => (
          <div className="marquee-group" key={groupIndex}>
            {PHRASES.map((phrase) => (
              <span className="marquee-item" key={`${groupIndex}-${phrase}`}>
                {phrase}
                <svg viewBox="0 0 20 20" className="marquee-star">
                  <path
                    d="M10 0 C10.8 6.2 13.8 9.2 20 10 C13.8 10.8 10.8 13.8 10 20 C9.2 13.8 6.2 10.8 0 10 C6.2 9.2 9.2 6.2 10 0 Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
