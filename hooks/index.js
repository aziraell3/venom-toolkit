import { useEffect, useRef } from 'react';

export function useHorizontalScrollCenter_v1({ scrollBehavior = 'auto', triggerKey } = {}) {
  const containerElRef = useRef(null);
  const activeElRef = useRef(null);

  useEffect(() => {
    const container = containerElRef.current;
    const activeItem = activeElRef.current;

    if (!container || !activeItem) {
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const activeRect = activeItem.getBoundingClientRect();
    const nextScrollLeft = container.scrollLeft + activeRect.left - containerRect.left - container.clientWidth / 2 + activeItem.clientWidth / 2;
    const left = Math.max(0, nextScrollLeft);

    if (typeof container.scrollTo === 'function') {
      container.scrollTo({ left, behavior: scrollBehavior });
      return;
    }

    container.scrollLeft = left;
  }, [scrollBehavior, triggerKey]);

  return {
    containerElRef,
    activeElRef,
  };
}
