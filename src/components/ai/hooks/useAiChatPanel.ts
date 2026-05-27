import { useCallback, useEffect, useRef, useState } from 'react';

const PANEL_TRANSITION_MS = 280;

/** 面板淡入淡出：关闭时延迟卸载以播放退出动画 */
export function useAiChatPanel() {
  const [open, setOpen] = useState(false);
  const [panelMounted, setPanelMounted] = useState(false);
  const [panelActive, setPanelActive] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current != null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const openPanel = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
    setPanelMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setPanelActive(true));
    });
  }, [clearCloseTimer]);

  const closePanel = useCallback(() => {
    setOpen(false);
    setPanelActive(false);
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setPanelMounted(false);
      closeTimerRef.current = null;
    }, PANEL_TRANSITION_MS);
  }, [clearCloseTimer]);

  const togglePanel = useCallback(() => {
    if (open) closePanel();
    else openPanel();
  }, [open, closePanel, openPanel]);

  return {
    open,
    panelMounted,
    panelActive,
    openPanel,
    closePanel,
    togglePanel,
  };
}
