import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark';

interface ThemeStore {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

/** 同步到 document，减少首屏闪烁 */
export function applyThemeToDocument(mode: ThemeMode) {
  document.documentElement.setAttribute('data-theme', mode);
  document.documentElement.style.colorScheme = mode;
}

/** 从 localStorage 恢复主题（在 React 挂载前调用） */
export function initThemeFromStorage() {
  try {
    const raw = localStorage.getItem('app-theme');
    if (!raw) return;
    const parsed = JSON.parse(raw) as { state?: { mode?: ThemeMode } };
    const mode = parsed?.state?.mode;
    if (mode === 'light' || mode === 'dark') {
      applyThemeToDocument(mode);
    }
  } catch {
    /* 忽略解析错误，使用默认浅色 */
  }
}

const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      mode: 'light',
      setMode: (mode) => {
        applyThemeToDocument(mode);
        set({ mode });
      },
      toggleMode: () => {
        const next = get().mode === 'light' ? 'dark' : 'light';
        applyThemeToDocument(next);
        set({ mode: next });
      },
    }),
    {
      name: 'app-theme',
      onRehydrateStorage: () => (state) => {
        if (state?.mode) {
          applyThemeToDocument(state.mode);
        }
      },
    }
  )
);

export default useThemeStore;
