import { MutableRefObject, RefObject } from 'react';

export declare function useHorizontalScrollCenter_v1<Container extends HTMLElement = HTMLUListElement, Item extends HTMLElement = HTMLLIElement>({
  scrollBehavior,
  triggerKey,
}?: {
  scrollBehavior?: ScrollBehavior;
  triggerKey?: unknown;
}): {
  containerElRef: MutableRefObject<Container | null>;
  activeElRef: RefObject<Item>;
};
