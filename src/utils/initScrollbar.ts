/**
 * 滚动时在 <html> 上标记 is-scrolling，配合 scrollbar.css 实现淡入淡出
 */
const SCROLL_IDLE_MS = 900;

let scrollIdleTimer: ReturnType<typeof setTimeout> | undefined;

function setScrolling() {
  document.documentElement.classList.add('is-scrolling');
  if (scrollIdleTimer !== undefined) {
    clearTimeout(scrollIdleTimer);
  }
  scrollIdleTimer = setTimeout(() => {
    document.documentElement.classList.remove('is-scrolling');
    scrollIdleTimer = undefined;
  }, SCROLL_IDLE_MS);
}

export function initScrollbar() {
  if (typeof window === 'undefined') return;

  window.addEventListener('scroll', setScrolling, { capture: true, passive: true });
}
