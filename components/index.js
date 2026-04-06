import { createElement, useEffect, useState } from 'react';

const animationCache = new Map();

export function Lottie_v1({ src, animationData, children = null, ...props }) {
  const [LottieComponent, setLottieComponent] = useState(null);
  const [resolvedAnimationData, setResolvedAnimationData] = useState(() => animationData ?? (src ? animationCache.get(src) ?? null : null));

  useEffect(() => {
    let isDisposed = false;

    import('lottie-react')
      .then((module) => {
        if (!isDisposed) {
          setLottieComponent(() => module.default ?? null);
        }
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      isDisposed = true;
    };
  }, []);

  useEffect(() => {
    if (animationData) {
      setResolvedAnimationData(animationData);
      return;
    }

    if (!src) {
      setResolvedAnimationData(null);
      return;
    }

    const cachedAnimationData = animationCache.get(src);
    if (cachedAnimationData) {
      setResolvedAnimationData(cachedAnimationData);
      return;
    }

    let isDisposed = false;
    const controller = new AbortController();

    fetch(src, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load lottie animation: ${src}`);
        }

        return response.json();
      })
      .then((json) => {
        if (isDisposed) {
          return;
        }

        animationCache.set(src, json);
        setResolvedAnimationData(json);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error(error);
        }
      });

    return () => {
      isDisposed = true;
      controller.abort();
    };
  }, [animationData, src]);

  if (typeof window === 'undefined' || !LottieComponent || !resolvedAnimationData) {
    return children;
  }

  return createElement(LottieComponent, {
    animationData: resolvedAnimationData,
    ...props,
  });
}
