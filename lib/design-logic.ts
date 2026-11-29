"use client";

import { useEffect, useReducer, useRef } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Vals = Record<string, any>;

/**
 * Base class for the page behaviour ported from the design canvas.
 * Each page's `*.logic.js` extends it and returns the values its markup reads
 * from `renderVals()`. `setState` merges and re-renders, like a class component.
 */
export class DCLogic {
  props: Vals = {};
  state: Vals = {};
  notify: () => void = () => {};

  setState(patch: Vals) {
    this.state = { ...this.state, ...patch };
    this.notify();
  }

  renderVals(): Vals {
    return {};
  }

  componentDidMount?(): void;
  componentWillUnmount?(): void;
}

export function useDesignLogic(Logic: new () => DCLogic): Vals {
  const ref = useRef<DCLogic | null>(null);
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  if (!ref.current) ref.current = new Logic();
  const inst = ref.current;
  inst.notify = rerender;

  useEffect(() => {
    inst.componentDidMount?.();
    // React leaves `muted` out of the server HTML, so some browsers refuse to
    // autoplay until it is set. Mute and start every autoplay video once mounted.
    document.querySelectorAll<HTMLVideoElement>("video[autoplay]").forEach((video) => {
      if (video.srcObject) return; // the photo booth's live camera manages itself
      video.muted = true;
      video.play().catch(() => {});
    });
    return () => inst.componentWillUnmount?.();
  }, [inst]);

  return inst.renderVals();
}
