import { useEffect } from "react";

interface SmoothScrollProps {
  enabled?: boolean;
  intensity?: number;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function isMobileDevice() {
  return (
    window.matchMedia("(max-width: 767px)").matches ||
    /iPhone|iPod|Android.+Mobile|Windows Phone|webOS|BlackBerry/i.test(navigator.userAgent)
  );
}

function canScrollElement(el: HTMLElement, delta: number) {
  const maxScroll = el.scrollHeight - el.clientHeight;
  return (delta > 0 && el.scrollTop < maxScroll - 1) || (delta < 0 && el.scrollTop > 1);
}

function findScrollableAncestor(path: EventTarget[], delta: number): HTMLElement | null {
  for (const item of path) {
    if (!(item instanceof HTMLElement)) continue;
    if (item === document.documentElement || item === document.body) break;
    if (item.scrollHeight - item.clientHeight < 1) continue;
    const style = getComputedStyle(item);
    if (
      /^(auto|scroll|overlay)$/.test(style.overflowY) &&
      (canScrollElement(item, delta) || /^(contain|none)$/.test(style.overscrollBehaviorY))
    ) {
      return item;
    }
  }
  return null;
}

/**
 * Replicates Framer's Smooth Scroll component (intensity: 15) using
 * exponential frame-rate-independent damping on wheel & anchor scrolling.
 */
export function SmoothScroll({ enabled = true, intensity = 15 }: SmoothScrollProps) {
  useEffect(() => {
    if (!enabled || typeof window === "undefined" || isMobileDevice()) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let currentY = window.scrollY;
    let targetY = currentY;
    let lastAppliedY = currentY;
    let subpixelOffset = 0;
    let leftoverDelta = 0;
    let nonCancelableMode = false;
    let nonCancelableTime = -Infinity;
    let rafId = 0;
    let lastFrameTime = 0;
    let scrollLocked = false;
    let lastWheelTarget: { node: HTMLElement | null; time: number } | null = null;
    let maxScrollCache = -1;
    let zoomFactor = 0;

    // Exact intensity-to-damping mapping from Lento Smooth Scroll (intensity=15 -> rate=0.184)
    const normalized = clamp(intensity, 0, 100) / 100;
    const rate =
      normalized <= 0.5
        ? 0.22 - (normalized / 0.5) * 0.12
        : 0.1 - 0.07 * ((normalized - 0.5) / 0.5);

    const getZoomScale = () => {
      if (!zoomFactor) {
        const doc = document.documentElement;
        const vv = window.visualViewport;
        const factor = vv
          ? Math.min((vv.width * vv.scale) / doc.clientWidth, (vv.height * vv.scale) / doc.clientHeight)
          : 1;
        zoomFactor = Number.isFinite(factor) && factor > 0 && Math.abs(factor - 1) > 0.02 ? factor : 1;
      }
      return zoomFactor;
    };

    const getMaxScroll = () => {
      if (maxScrollCache < 0) {
        maxScrollCache = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      }
      return maxScrollCache;
    };

    const applyScroll = (nextY: number) => {
      const dir = Math.sign(nextY - lastAppliedY);
      if (!dir) return;
      const prevOffset = subpixelOffset;
      window.scrollTo({ top: nextY + subpixelOffset, behavior: "instant" as ScrollBehavior });
      let actual = window.scrollY;
      for (let i = 0; i < 3 && (actual - lastAppliedY) * dir < 0; i++) {
        subpixelOffset = clamp(subpixelOffset + dir, -3, 3);
        window.scrollTo({ top: nextY + subpixelOffset, behavior: "instant" as ScrollBehavior });
        actual = window.scrollY;
      }
      if ((actual - lastAppliedY) * dir < 0) {
        subpixelOffset = prevOffset;
      }
      lastAppliedY = actual;
    };

    const syncPositions = () => {
      currentY = targetY = lastAppliedY = window.scrollY;
    };

    const stopAnimation = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
      leftoverDelta = 0;
      nonCancelableMode = false;
      syncPositions();
    };

    const isOverflowHidden = () => {
      const docY = getComputedStyle(document.documentElement).overflowY;
      const bodyY = getComputedStyle(document.body).overflowY;
      return docY === "hidden" || docY === "clip" || bodyY === "hidden" || bodyY === "clip";
    };

    const checkLockState = () => {
      const locked = isOverflowHidden();
      if (locked && !scrollLocked) stopAnimation();
      if (!locked && scrollLocked) syncPositions();
      scrollLocked = locked;
    };

    const step = (dt: number) => {
      const factor = 1 - Math.exp(-rate * 60 * dt);
      currentY += (targetY - currentY) * factor;
      if (Math.abs(targetY - currentY) < 0.35) {
        currentY = targetY;
      }
      applyScroll(currentY);
      if (currentY !== targetY) return true;
      leftoverDelta = targetY - lastAppliedY;
      currentY = targetY = lastAppliedY;
      return false;
    };

    const tick = (now: number) => {
      if (scrollLocked || reducedMotion.matches) {
        stopAnimation();
        return;
      }
      const dt = lastFrameTime ? (now - lastFrameTime) / 1000 : 1 / 60;
      const safeDt = Number.isFinite(dt) ? Math.max(0, dt) : 0;
      lastFrameTime = Math.max(lastFrameTime, now);
      if (step(safeDt)) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastFrameTime = 0;
      }
    };

    const startLoop = () => {
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (scrollLocked || reducedMotion.matches || event.ctrlKey) return;
      const path = event.composedPath();
      const consecutive =
        !!lastWheelTarget &&
        event.timeStamp - lastWheelTarget.time < 150 &&
        (!lastWheelTarget.node || path.includes(lastWheelTarget.node));

      if (!consecutive) zoomFactor = 0;

      const unitScale =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16 * getZoomScale()
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? window.innerHeight
            : getZoomScale();

      const delta = event.deltaY * unitScale;
      if (!delta) return;

      const nested = consecutive ? lastWheelTarget!.node : findScrollableAncestor(path, delta);
      lastWheelTarget = { node: nested, time: event.timeStamp };

      if (nested) {
        if (event.cancelable && !canScrollElement(nested, delta)) {
          event.preventDefault();
        }
        return;
      }

      if (!event.cancelable) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
          lastFrameTime = 0;
          leftoverDelta += targetY - currentY;
        }
        nonCancelableMode = true;
        nonCancelableTime = event.timeStamp;
        return;
      }

      event.preventDefault();
      if (nonCancelableMode) {
        nonCancelableMode = false;
        syncPositions();
      }

      const carry = consecutive && Math.sign(leftoverDelta) === Math.sign(delta) ? leftoverDelta : 0;
      leftoverDelta = 0;
      if (!consecutive || targetY + carry + delta > getMaxScroll()) {
        maxScrollCache = -1;
      }

      const nextTarget = clamp(targetY + carry + delta, 0, getMaxScroll());
      if (nextTarget !== targetY) {
        targetY = nextTarget;
        if (!rafId) {
          currentY = lastAppliedY = window.scrollY;
          startLoop();
          lastFrameTime = performance.now();
          if (!step(1 / 60)) {
            cancelAnimationFrame(rafId);
            rafId = 0;
            lastFrameTime = 0;
          }
        }
      }
    };

    const onNativeScroll = () => {
      const y = window.scrollY;
      const diff = y - lastAppliedY;
      if (rafId && Math.abs(diff) < 1) return;
      if (rafId && performance.now() - nonCancelableTime < 250 && Math.sign(diff) === Math.sign(targetY - currentY)) {
        currentY += diff;
        targetY += diff;
        lastAppliedY = y;
      } else {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
          lastFrameTime = 0;
        }
        if (!nonCancelableMode && Math.abs(diff) >= 1) {
          leftoverDelta = 0;
        }
        currentY = targetY = lastAppliedY = y;
      }
    };

    const onResize = () => {
      maxScrollCache = -1;
    };

    const observer = new MutationObserver(() => checkLockState());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style", "class"] });

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("touchstart", stopAnimation, { passive: true });
    window.addEventListener("resize", onResize);
    reducedMotion.addEventListener("change", stopAnimation);

    checkLockState();

    return () => {
      stopAnimation();
      observer.disconnect();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("touchstart", stopAnimation);
      window.removeEventListener("resize", onResize);
      reducedMotion.removeEventListener("change", stopAnimation);
    };
  }, [enabled, intensity]);

  return null;
}
