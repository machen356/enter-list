import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, Plus, SearchX } from 'lucide-react';
import { AddIdeaModal } from './components/AddIdeaModal';
import { ConfirmResetModal } from './components/ConfirmResetModal';
import { DrawBand } from './components/DrawBand';
import { DrawModal } from './components/DrawModal';
import { FilterBar, type FilterState } from './components/FilterBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IdeaCard } from './components/IdeaCard';
import { IdeaDetailModal } from './components/IdeaDetailModal';
import { Marquee } from './components/Marquee';
import { ProgressLedger } from './components/ProgressLedger';
import { Toast, type ToastMessage } from './components/Toast';
import { CATEGORIES, CATEGORY_MAP } from './config/categories';
import { IDEAS } from './data/ideas';
import { loadState, saveState } from './lib/storage';
import {
  buildSearchText,
  createCustomIdea,
  matchesBudget,
  matchesQuery,
} from './lib/utils';
import type { CategoryId, CustomIdeaInput, Idea, PersistedState } from './types';

const PAGE_SIZE = 9;

const EMPTY_FILTERS: FilterState = {
  category: 'all',
  query: '',
  budget: 'all',
  shyOnly: false,
};

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadState());
  const { doneIds, customIdeas } = persisted;

  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [drawOpen, setDrawOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const toastSeqRef = useRef(0);

  useEffect(() => {
    saveState(persisted);
  }, [persisted]);

  useEffect(
    () => () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    },
    [],
  );

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastSeqRef.current += 1;
    setToast({ id: toastSeqRef.current, message });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const allIdeas = useMemo<Idea[]>(() => [...customIdeas, ...IDEAS], [customIdeas]);
  const ideaById = useMemo(() => new Map(allIdeas.map((idea) => [idea.id, idea])), [allIdeas]);
  const searchIndex = useMemo(
    () => new Map(allIdeas.map((idea) => [idea.id, buildSearchText(idea)])),
    [allIdeas],
  );
  const doneSet = useMemo(() => new Set(doneIds), [doneIds]);

  const counts = useMemo(() => {
    const next = { all: allIdeas.length } as Record<CategoryId | 'all', number>;
    for (const category of CATEGORIES) next[category.id] = 0;
    for (const idea of allIdeas) next[idea.category] += 1;
    return next;
  }, [allIdeas]);

  const filteredIdeas = useMemo(
    () =>
      allIdeas.filter((idea) => {
        if (filters.category !== 'all' && idea.category !== filters.category) return false;
        if (filters.shyOnly && !idea.shyFriendly) return false;
        if (!matchesBudget(idea.budget, filters.budget)) return false;
        if (!matchesQuery(idea, filters.query, searchIndex.get(idea.id) ?? '')) return false;
        return true;
      }),
    [allIdeas, filters, searchIndex],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters.category, filters.query, filters.budget, filters.shyOnly]);

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.query.trim() !== '' ||
    filters.budget !== 'all' ||
    filters.shyOnly;

  const visibleIdeas = filteredIdeas.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredIdeas.length - visibleIdeas.length);
  const detailIdea = detailId ? ideaById.get(detailId) ?? null : null;

  const updateFilters = useCallback((patch: Partial<FilterState>) => {
    setFilters((previous) => ({ ...previous, ...patch }));
  }, []);

  const resetFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

  const handleToggleDone = useCallback(
    (ideaId: string) => {
      const idea = ideaById.get(ideaId);
      if (!idea) return;
      const isDone = doneSet.has(ideaId);
      setPersisted((previous) => {
        const exists = previous.doneIds.includes(ideaId);
        return {
          ...previous,
          doneIds: exists
            ? previous.doneIds.filter((id) => id !== ideaId)
            : [...previous.doneIds, ideaId],
        };
      });
      showToast(isDone ? `已取消打卡《${idea.title}》` : `已打卡《${idea.title}》，祝你们玩得开心。`);
    },
    [doneSet, ideaById, showToast],
  );

  const handleDrawAccept = useCallback(
    (idea: Idea) => {
      const alreadyDone = doneSet.has(idea.id);
      if (!alreadyDone) {
        setPersisted((previous) =>
          previous.doneIds.includes(idea.id)
            ? previous
            : { ...previous, doneIds: [...previous.doneIds, idea.id] },
        );
      }
      showToast(
        alreadyDone
          ? `又抽到《${idea.title}》，看来是缘分。`
          : `抽中并打卡《${idea.title}》，祝你们玩得开心。`,
      );
    },
    [doneSet, showToast],
  );

  const handleAddIdea = useCallback(
    (input: CustomIdeaInput) => {
      const idea = createCustomIdea(input);
      setPersisted((previous) => ({
        ...previous,
        customIdeas: [idea, ...previous.customIdeas],
      }));
      setFilters({
        category: input.category,
        query: '',
        budget: 'all',
        shyOnly: false,
      });
      setAddOpen(false);
      showToast(`已收进「${CATEGORY_MAP[input.category].label}」，记得去打卡。`);

      const reduceMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => {
        document.getElementById('list')?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }, 80);
    },
    [showToast],
  );

  const handleDeleteCustom = useCallback(
    (ideaId: string) => {
      const idea = ideaById.get(ideaId);
      if (!idea) return;
      setPersisted((previous) => ({
        customIdeas: previous.customIdeas.filter((item) => item.id !== ideaId),
        doneIds: previous.doneIds.filter((id) => id !== ideaId),
      }));
      setDetailId(null);
      showToast(`已删除自定义点子《${idea.title}》。`);
    },
    [ideaById, showToast],
  );

  const handleConfirmReset = useCallback(() => {
    setPersisted({ doneIds: [], customIdeas: [] });
    setResetOpen(false);
    showToast('记录已清空，清单还是原来那本。');
  }, [showToast]);

  const openDraw = useCallback(() => {
    dismissToast();
    setDrawOpen(true);
  }, [dismissToast]);

  const openAdd = useCallback(() => {
    dismissToast();
    setAddOpen(true);
  }, [dismissToast]);

  const openDetail = useCallback(
    (ideaId: string) => {
      dismissToast();
      setDetailId(ideaId);
    },
    [dismissToast],
  );

  const openReset = useCallback(() => {
    dismissToast();
    setResetOpen(true);
  }, [dismissToast]);

  return (
    <div id="top" className="app">
      <a className="skip-link" href="#list">
        跳到清单
      </a>

      <Header onDraw={openDraw} onAdd={openAdd} />

      <main>
        <Hero totalIdeas={allIdeas.length} onDraw={openDraw} onOpenDetail={openDetail} />
        <Marquee />

        <ProgressLedger
          ideas={allIdeas}
          doneIds={doneIds}
          customCount={customIdeas.length}
          onReset={openReset}
        />

        <section id="list" className="list-section" aria-labelledby="list-title">
          <div className="container">
            <header className="section-head">
              <div className="section-head-title">
                <span className="kicker">THE LIST · 慢慢挑</span>
                <h2 id="list-title">
                  按你们的节奏，
                  <br className="br-desktop" />
                  挑一件小事
                </h2>
              </div>
              <div className="section-head-side">
                <p>
                  每个提案都标好了时长、人均预算和社恐友好度。点「看玩法」有具体步骤，打卡记录会自动保存在这台设备。
                </p>
                <button type="button" className="text-link" onClick={openAdd}>
                  <Plus size={15} strokeWidth={2.2} aria-hidden="true" />
                  没有喜欢的？自己添一个
                </button>
              </div>
            </header>

            <FilterBar
              filters={filters}
              counts={counts}
              resultCount={filteredIdeas.length}
              hasActiveFilters={hasActiveFilters}
              onChange={updateFilters}
              onReset={resetFilters}
            />

            {filteredIdeas.length > 0 ? (
              <>
                <div className="idea-grid">
                  {visibleIdeas.map((idea) => (
                    <IdeaCard
                      key={idea.id}
                      idea={idea}
                      done={doneSet.has(idea.id)}
                      onOpen={openDetail}
                      onToggleDone={handleToggleDone}
                    />
                  ))}
                </div>

                {remainingCount > 0 && (
                  <div className="load-more-wrap">
                    <button
                      type="button"
                      className="btn btn-outline btn-lg"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    >
                      再翻 {Math.min(PAGE_SIZE, remainingCount)} 个提案
                      <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <span className="load-more-count" aria-live="polite">
                      已显示 {visibleIdeas.length} / {filteredIdeas.length}
                    </span>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">
                  <SearchX size={28} strokeWidth={1.8} />
                </span>
                <h3>这个条件下，暂时没有提案</h3>
                <p>换个关键词，或者把筛选条件放宽一点。也可以自己添一个只属于你们的点子。</p>
                <div className="empty-actions">
                  <button type="button" className="btn btn-primary" onClick={resetFilters}>
                    清空全部筛选
                  </button>
                  <button type="button" className="btn btn-outline" onClick={openAdd}>
                    <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
                    添个点子
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <DrawBand onDraw={openDraw} />
      </main>

      <Footer onDraw={openDraw} onAdd={openAdd} />

      <Toast toast={toast} />

      {detailIdea && (
        <IdeaDetailModal
          idea={detailIdea}
          done={doneSet.has(detailIdea.id)}
          onClose={() => setDetailId(null)}
          onToggleDone={handleToggleDone}
          onDeleteCustom={handleDeleteCustom}
        />
      )}

      {drawOpen && (
        <DrawModal
          ideas={allIdeas}
          doneIds={doneIds}
          onClose={() => setDrawOpen(false)}
          onAccept={handleDrawAccept}
        />
      )}

      {addOpen && (
        <AddIdeaModal
          initialCategory={filters.category === 'all' ? 'city' : filters.category}
          onClose={() => setAddOpen(false)}
          onSubmit={handleAddIdea}
        />
      )}

      {resetOpen && (
        <ConfirmResetModal
          doneCount={doneIds.length}
          customCount={customIdeas.length}
          onClose={() => setResetOpen(false)}
          onConfirm={handleConfirmReset}
        />
      )}
    </div>
  );
}
