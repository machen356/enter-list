import { RotateCcw, Trash2 } from 'lucide-react';
import { Modal } from './Modal';

interface ConfirmResetModalProps {
  doneCount: number;
  customCount: number;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmResetModal({ doneCount, customCount, onClose, onConfirm }: ConfirmResetModalProps) {
  const detail = [
    doneCount > 0 ? `已打卡的 ${doneCount} 个提案` : '',
    customCount > 0 ? `${customCount} 个自定义点子` : '',
  ]
    .filter(Boolean)
    .join('，和 ');

  return (
    <Modal
      labelledBy="reset-title"
      describedBy="reset-desc"
      onClose={onClose}
      size="sm"
      panelClassName="confirm-modal"
      closeLabel="关闭重置确认"
    >
      <div className="confirm-body">
        <span className="confirm-icon" aria-hidden="true">
          <RotateCcw size={22} strokeWidth={2} />
        </span>
        <h2 id="reset-title">清空全部记录？</h2>
        <p id="reset-desc">
          {detail || '所有打卡记录和自定义点子'}都会被清空，而且无法恢复。清单里的编辑精选提案会保留。
        </p>
      </div>
      <div className="confirm-actions">
        <button type="button" className="btn btn-primary" onClick={onClose} data-autofocus>
          再想想
        </button>
        <button type="button" className="btn btn-danger-outline" onClick={onConfirm}>
          <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
          清空记录
        </button>
      </div>
    </Modal>
  );
}
