import { useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { Check, Plus } from 'lucide-react';
import { CATEGORIES } from '../config/categories';
import type { CategoryId, CustomIdeaInput } from '../types';
import { Modal } from './Modal';

interface AddIdeaModalProps {
  initialCategory?: CategoryId;
  onClose: () => void;
  onSubmit: (input: CustomIdeaInput) => void;
}

const TITLE_MAX = 30;
const DESC_MAX = 80;

export function AddIdeaModal({ initialCategory = 'city', onClose, onSubmit }: AddIdeaModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryId>(initialCategory);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const titleInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('先给这个点子起个名字吧。');
      titleInputRef.current?.focus();
      return;
    }
    onSubmit({ title: trimmedTitle, category, description: description.trim() });
  };

  return (
    <Modal
      labelledBy="add-title"
      describedBy="add-sub"
      onClose={onClose}
      size="md"
      panelClassName="add-modal"
      closeLabel="关闭添加点子"
    >
      <form className="add-form" onSubmit={handleSubmit} noValidate>
        <div className="form-head">
          <span className="kicker kicker-plain">ADD YOUR OWN</span>
          <h2 id="add-title">添一个你们的私藏点子</h2>
          <p id="add-sub">清单里没有的玩法，自己写上去。它会和清单里的其他提案一起，出现在清单和打卡簿里。</p>
        </div>

        <div className="field">
          <div className="field-label-row">
            <label htmlFor="custom-idea-title">
              点子名称 <span className="required" aria-hidden="true">*</span>
            </label>
            <span className="char-count" aria-hidden="true">
              {title.length}/{TITLE_MAX}
            </span>
          </div>
          <input
            ref={titleInputRef}
            id="custom-idea-title"
            data-autofocus
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error) setError('');
            }}
            maxLength={TITLE_MAX}
            placeholder="比如：去江边放一次风筝"
            autoComplete="off"
            aria-required="true"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'custom-idea-title-error' : undefined}
            className={error ? 'has-error' : ''}
          />
          {error && (
            <p id="custom-idea-title-error" className="field-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <fieldset className="field category-fieldset">
          <legend>放进哪个分类</legend>
          <div className="cat-options">
            {CATEGORIES.map((item) => {
              const Icon = item.icon;
              const selected = category === item.id;
              const style = {
                '--cat-color': item.color,
                '--cat-soft': item.soft,
              } as CSSProperties;
              return (
                <label
                  key={item.id}
                  className={`cat-option ${selected ? 'is-selected' : ''}`}
                  style={style}
                >
                  <input
                    type="radio"
                    name="custom-category"
                    value={item.id}
                    checked={selected}
                    onChange={() => setCategory(item.id)}
                    className="sr-only"
                  />
                  <span className="cat-option-icon" aria-hidden="true">
                    <Icon size={15} strokeWidth={2.1} />
                  </span>
                  <span>{item.label}</span>
                  {selected && <Check size={14} strokeWidth={2.6} aria-hidden="true" className="cat-option-check" />}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="field">
          <div className="field-label-row">
            <label htmlFor="custom-idea-desc">
              一句话说明 <span className="optional">选填</span>
            </label>
            <span className="char-count" aria-hidden="true">
              {description.length}/{DESC_MAX}
            </span>
          </div>
          <textarea
            id="custom-idea-desc"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={DESC_MAX}
            rows={3}
            placeholder="好玩在哪？需要准备什么？"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            取消
          </button>
          <button type="submit" className="btn btn-primary">
            <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
            收进清单
          </button>
        </div>
      </form>
    </Modal>
  );
}
