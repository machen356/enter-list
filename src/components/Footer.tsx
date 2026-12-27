interface FooterProps {
  onDraw: () => void;
  onAdd: () => void;
}

export function Footer({ onDraw, onAdd }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true">
            亲
          </span>
          <div>
            <p className="footer-name">相亲娱乐清单</p>
            <p className="footer-tagline">给每一次见面，多一个好玩的选择。</p>
          </div>
        </div>

        <div className="footer-cols">
          <nav className="footer-col" aria-label="页脚导航">
            <h2>继续逛逛</h2>
            <a href="#list">全部提案</a>
            <a href="#ledger">我们的打卡簿</a>
            <button type="button" onClick={onDraw}>
              手气抽签
            </button>
            <button type="button" onClick={onAdd}>
              添个点子
            </button>
          </nav>
          <div className="footer-col footer-col--note">
            <h2>一点小约定</h2>
            <p>
              初次见面，请优先选择人多的公共场所；「宅家慢聊」更适合已经建立信任之后。玩得开心，也记得照顾好自己和对方。
            </p>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EnterList · 相亲娱乐清单</span>
        <span className="footer-domain">demo.enterlist.ai</span>
      </div>
    </footer>
  );
}
