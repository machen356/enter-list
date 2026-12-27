export type CategoryId = 'icebreaker' | 'city' | 'table' | 'craft' | 'trip' | 'home';

export type Stage = '初次见面' | '暧昧升温' | '稳定期保鲜';

export type Setting = 'indoor' | 'outdoor' | 'either';

export type BudgetFilter = 'all' | 'under100' | '100to200' | 'over200';

export interface Idea {
  id: string;
  /** 编辑精选提案的编号；自定义点子没有编号 */
  no?: number;
  category: CategoryId;
  title: string;
  description: string;
  /** 预计时长（分钟）；自定义点子可以不填 */
  duration?: number;
  /** 人均预算（元）；自定义点子可以不填 */
  budget?: number;
  shyFriendly: boolean;
  setting?: Setting;
  stages: Stage[];
  steps: string[];
  tip: string;
  isCustom?: boolean;
}

export interface CustomIdeaInput {
  title: string;
  category: CategoryId;
  description: string;
}

export interface PersistedState {
  doneIds: string[];
  customIdeas: Idea[];
}
