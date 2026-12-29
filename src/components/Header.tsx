import { Dices, Plus } from 'lucide-react';

interface HeaderProps {
  onDraw: () => void;
  onAdd: () => void;
}

export function Header({ onDraw, onAdd }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            亲
          </span>
          <span className="brand-text">
            <span className="brand-name">相亲娱乐清单</span>
            <span className="brand-sub">马琛 &amp; 彭景鑫 · DATE PLAYBOOK</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="主导航">
          <a href="#list">逛清单</a>
          <a href="#ledger">打卡簿</a>
          <button type="button" onClick={onDraw}>
            手气抽签
          </button>
        </nav>

        <div className="header-actions">
          <button type="button" className="btn btn-quiet btn-sm add-btn" onClick={onAdd}>
            <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
            <span className="add-btn-label">添个点子</span>
          </button>
          <button type="button" className="btn btn-primary btn-sm draw-btn" onClick={onDraw}>
            <Dices size={17} strokeWidth={2} aria-hidden="true" />
            抽一个
          </button>
        </div>
      </div>
    </header>
  );
}
