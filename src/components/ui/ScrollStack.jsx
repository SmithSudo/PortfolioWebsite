'use client';

import { Children, Fragment, isValidElement, useLayoutEffect, useRef } from 'react';
import './ScrollStack.css';

const resolveOffset = (value, size) => {
  if (typeof value === 'number') return value;
  const text = String(value).trim();
  if (text.endsWith('%')) return (parseFloat(text) / 100) * size;
  return parseFloat(text) || 0;
};

const getLayoutTop = (element, stop = null) => {
  let top = 0;
  let node = element;
  while (node && node !== stop) {
    top += node.offsetTop;
    node = node.offsetParent;
    if (node && node !== stop) top += node.clientTop;
  }
  return top;
};

const toLength = value => (typeof value === 'number' ? `${value}px` : value);

const scrollsInside = (node, stop, delta) => {
  for (let element = node; element && element !== stop; element = element.parentElement) {
    if (element.scrollHeight <= element.clientHeight + 1) continue;
    const overflow = getComputedStyle(element).overflowY;
    if (overflow !== 'auto' && overflow !== 'scroll') continue;
    if (delta > 0 ? element.scrollTop + element.clientHeight < element.scrollHeight - 1 : element.scrollTop > 0) {
      return true;
    }
  }
  return false;
};

export const ScrollStackItem = ({ children, itemClassName = '', style, ...rest }) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()} style={style} {...rest}>
    {children}
    <span className="scroll-stack-card__shade" aria-hidden="true" />
  </div>
);

const ScrollStack = ({
  children,
  className = '',
  itemDistance = 100,
  itemStackDistance = 24,
  stackPosition = '15%',
  itemScale = 0.05,
  baseScale = 0.8,
  dimAmount = 0.2,
  blurAmount = 0,
  exitBlurAmount = 4.5,
  exitDimAmount = 0.24,
  exitScale = 0.04,
  maxBlur = 6,
  tiltAmount = 0,
  rotationAmount = 0,
  holdDistance = 200,
  footerOffset = 0,
  smoothScroll = true,
  snap = false,
  useWindowScroll = false,
  controlRef,
  onActiveChange,
  onStackComplete
}) => {
  const rootRef = useRef(null);
  const innerRef = useRef(null);
  const endRef = useRef(null);
  const settingsRef = useRef(null);
  const scheduleRef = useRef(null);
  const controlRefHolder = useRef(controlRef);
  controlRefHolder.current = controlRef;
  const items = Children.toArray(children);

  useLayoutEffect(() => {
    settingsRef.current = {
      itemDistance,
      itemStackDistance,
      stackPosition,
      itemScale,
      baseScale,
      dimAmount,
      blurAmount,
      exitBlurAmount,
      exitDimAmount,
      exitScale,
      maxBlur,
      tiltAmount,
      rotationAmount,
      holdDistance,
      footerOffset,
      smoothScroll,
      snap,
      onActiveChange,
      onStackComplete
    };
    scheduleRef.current?.();
  });

  useLayoutEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    const end = endRef.current;
    if (!root || !inner || !end) return undefined;

    const windowed = useWindowScroll;
    const target = windowed ? window : root;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cache = new Map();
    let frame = 0;
    let glide = 0;
    let rest = 0;
    let complete = false;
    let activeIndex = -1;
    let gliding = false;
    let pressed = false;
    let current = 0;
    let goal = 0;
    let written = 0;
    let last = 0;
    let lastScrollPos = readScrollFallback();
    let scrollDir = 1;
    let measured = null;
    let points = [];
    let reach = 0;

    function readScrollFallback() {
      return windowed ? window.scrollY : root.scrollTop;
    }

    const readScroll = () => (windowed ? window.scrollY : root.scrollTop);
    const maxScroll = () =>
      windowed ? document.documentElement.scrollHeight - window.innerHeight : root.scrollHeight - root.clientHeight;
    const writeScroll = value => {
      written = value;
      target.scrollTo({ top: value, behavior: 'instant' });
    };

    const write = (key, value, apply) => {
      if (cache.get(key) === value) return false;
      cache.set(key, value);
      apply(value);
      return true;
    };

    const measure = () => {
      const settings = settingsRef.current;
      const slots = Array.from(inner.children).filter(child => child.hasAttribute('data-stack-slot'));
      if (!settings || !slots.length) {
        measured = null;
        points = [];
        return;
      }

      const viewHeight = windowed ? window.innerHeight : root.clientHeight;
      const viewTop = windowed ? 0 : root.getBoundingClientRect().top + root.clientTop;
      const stackTop = resolveOffset(settings.stackPosition, viewHeight);
      const offset = settings.itemStackDistance;
      const heights = slots.map(slot => slot.offsetHeight);
      const lastIndex = heights.length - 1;
      const lastPin = stackTop + lastIndex * offset;
      const naturalInnerTop = windowed
        ? getLayoutTop(inner, null)
        : inner.getBoundingClientRect().top - viewTop + readScroll();
      const padTop = windowed ? Math.max(0, stackTop - naturalInnerTop) : stackTop;
      const footerReserve = Math.max(0, settings.footerOffset || 0);
      const endHeight =
        settings.holdDistance +
        Math.max(0, viewHeight - (windowed ? footerReserve : 0) - lastPin - heights[lastIndex]);

      write('padTop', padTop, value => {
        inner.style.paddingTop = `${value}px`;
      });
      write('endHeight', endHeight, value => {
        end.style.height = `${value}px`;
      });

      const slotFlowTops = [];
      let flow = naturalInnerTop + padTop;
      points = heights.map((height, i) => {
        slotFlowTops.push(flow);
        const point = flow - stackTop - i * offset;
        flow += height + settings.itemDistance;
        return point;
      });
      reach = Math.max(40, (heights[0] + settings.itemDistance - offset) / 2);

      const cards = slots.map(slot => slot.firstElementChild);
      const shades = cards.map(card => card?.querySelector('.scroll-stack-card__shade') || null);
      const scrollLimit = Math.max(0, maxScroll());
      const hasBlur = settings.blurAmount > 0 || settings.exitBlurAmount > 0;
      const hasTilt = settings.tiltAmount !== 0 || settings.rotationAmount !== 0;

      measured = {
        count: slots.length,
        viewHeight,
        stackTop,
        offset,
        heights,
        slotFlowTops,
        cards,
        shades,
        scrollLimit,
        hasBlur,
        hasTilt
      };
    };

    const update = () => {
      frame = 0;
      const settings = settingsRef.current;
      if (!settings || !measured) return;

      const { count, stackTop, offset, heights, slotFlowTops, cards, shades, hasBlur, hasTilt } = measured;
      const scrollPos = readScroll();
      if (Math.abs(scrollPos - lastScrollPos) > 0.5) {
        scrollDir = scrollPos > lastScrollPos ? 1 : -1;
        lastScrollPos = scrollPos;
      }

      const smooth = x => {
        const t = Math.min(1, Math.max(0, x));
        return t * t * (3 - 2 * t);
      };

      const depths = new Array(count).fill(0);
      const leaves = new Array(count).fill(0);
      let lastCover = 0;
      let nextActive = 0;
      for (let j = 1; j < count; j++) {
        const slotTopInView = Math.max(stackTop + j * offset, slotFlowTops[j] - scrollPos);
        const pinBefore = stackTop + (j - 1) * offset;
        const start = pinBefore + heights[j - 1];
        const span = Math.max(1, heights[j - 1] - offset);
        const cover = Math.min(1, Math.max(0, (start - slotTopInView) / span));
        for (let i = 0; i < j; i++) depths[i] += cover;
        leaves[j] = 1 - cover;
        lastCover = cover;
        if (cover >= 0.5) nextActive = j;
      }

      const dimStep = Math.min(Math.max(settings.dimAmount, 0), 1);
      for (let i = 0; i < count; i++) {
        const card = cards[i];
        if (!card) continue;
        const depth = depths[i];
        const depthEase = depth <= 1 ? smooth(depth) : depth;
        const leaveRaw = leaves[i] < 0.002 ? 0 : leaves[i];
        const leaveEase = smooth(leaveRaw);
        const lean = Math.min(depthEase, 1);

        const scale = Math.max(
          Math.min(settings.baseScale, 1),
          1 - depthEase * settings.itemScale - leaveEase * settings.exitScale
        );
        const dim = Math.min(
          0.65,
          1 - Math.pow(1 - dimStep, depthEase) + leaveEase * settings.exitDimAmount
        );

        let transform = '';
        if (depthEase >= 0.0005 || leaveEase >= 0.0005) {
          if (hasTilt) {
            const tilt = -lean * settings.tiltAmount + leaveEase * settings.tiltAmount * 0.7;
            const turn = lean * settings.rotationAmount * (i % 2 ? -1 : 1);
            const liftY = -Math.min(depthEase, 2) * 6;
            transform = `perspective(1200px) translate3d(0, ${liftY.toFixed(1)}px, 0) rotateX(${tilt.toFixed(2)}deg) rotate(${turn.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          } else {
            transform = `scale(${scale.toFixed(4)})`;
          }
        }

        write(`transform${i}`, transform, value => {
          card.style.transform = value;
        });

        write(`active${i}`, i === nextActive ? 'true' : 'false', value => {
          if (value === 'true') card.setAttribute('data-active', 'true');
          else card.removeAttribute('data-active');
        });

        if (hasBlur) {
          const blurDepthEase = depth <= 1 ? Math.pow(depthEase, 1.5) : 1 + (depth - 1) * 0.5;
          const blurLeaveEase = Math.pow(leaveEase, 1.8);
          const blur = Math.min(
            settings.maxBlur,
            blurDepthEase * settings.blurAmount + blurLeaveEase * settings.exitBlurAmount
          );
          write(`filter${i}`, blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '', value => {
            card.style.filter = value;
          });
        } else if (cache.get(`filter${i}`)) {
          write(`filter${i}`, '', value => {
            card.style.filter = value;
          });
        }

        const shade = shades[i];
        if (shade) {
          write(`dim${i}`, dim.toFixed(3), value => {
            shade.style.opacity = value;
          });
        }
      }

      if (nextActive !== activeIndex) {
        activeIndex = nextActive;
        settings.onActiveChange?.(activeIndex);
      }

      const done = count > 1 && lastCover >= 0.999;
      if (done !== complete) {
        complete = done;
        if (done) settings.onStackComplete?.();
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const remeasureAndSchedule = () => {
      measure();
      schedule();
    };

    const step = now => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (Math.abs(readScroll() - written) > 6) {
        gliding = false;
        glide = 0;
        settleSoon();
        return;
      }
      current += (goal - current) * (1 - Math.pow(0.72, dt * 60));
      if (Math.abs(goal - current) < 0.5) current = goal;
      writeScroll(current);
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      update();
      if (current === goal) {
        gliding = false;
        glide = 0;
        settleSoon();
        return;
      }
      glide = requestAnimationFrame(step);
    };

    const glideTo = value => {
      const limit = measured ? measured.scrollLimit : maxScroll();
      goal = Math.min(Math.max(value, 0), Math.max(0, limit));
      const nowPos = readScroll();
      if (Math.abs(goal - nowPos) > 0.5) {
        scrollDir = goal > nowPos ? 1 : -1;
      }
      if (motion.matches) {
        writeScroll(goal);
        update();
        return;
      }
      if (gliding) return;
      gliding = true;
      current = nowPos;
      written = current;
      last = performance.now();
      glide = requestAnimationFrame(step);
    };

    const getSnapTargets = () => {
      const limit = Math.max(0, measured ? measured.scrollLimit : maxScroll());
      return {
        limit,
        snapPoints: points.map(point => Math.min(Math.max(point, 0), limit))
      };
    };

    const settle = () => {
      rest = 0;
      if (!settingsRef.current?.snap || gliding || pressed) return;
      if (frame) {
        cancelAnimationFrame(frame);
        update();
      }
      if (!points.length) return;
      const { limit, snapPoints } = getSnapTargets();
      const now = readScroll();
      const first = snapPoints[0];
      const lastPoint = snapPoints[snapPoints.length - 1];
      let targetPoint = now;

      if (now < first) {
        if (first - now <= reach) {
          const progress = (now - 0) / Math.max(1, first);
          targetPoint = scrollDir > 0 ? (progress >= 0.28 ? first : 0) : progress <= 0.72 ? 0 : first;
        }
      } else if (now >= lastPoint) {
        if (limit - lastPoint > 1) {
          const progress = (now - lastPoint) / Math.max(1, limit - lastPoint);
          targetPoint = scrollDir > 0 ? (progress >= 0.2 ? limit : lastPoint) : progress <= 0.8 ? lastPoint : limit;
        } else {
          targetPoint = limit;
        }
      } else {
        let lowerIdx = 0;
        for (let i = 0; i < snapPoints.length - 1; i++) {
          if (now >= snapPoints[i] && now <= snapPoints[i + 1]) {
            lowerIdx = i;
            break;
          }
        }
        const lo = snapPoints[lowerIdx];
        const hi = snapPoints[Math.min(lowerIdx + 1, snapPoints.length - 1)];
        const span = Math.max(1, hi - lo);
        const progress = (now - lo) / span;
        targetPoint = scrollDir > 0 ? (progress >= 0.28 ? hi : lo) : progress <= 0.72 ? lo : hi;
      }

      if (Math.abs(targetPoint - now) > 1) glideTo(targetPoint);
    };

    const settleSoon = () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(settle, 110);
    };

    const goToIndex = index => {
      if (!points.length) return;
      const { limit, snapPoints } = getSnapTargets();
      const clamped = Math.max(0, Math.min(index, snapPoints.length - 1));
      const targetPoint = clamped === snapPoints.length - 1 ? limit : snapPoints[clamped];
      window.clearTimeout(rest);
      glideTo(targetPoint);
    };

    const onScroll = () => {
      if (gliding && Math.abs(readScroll() - written) <= 1.5) return;
      schedule();
      if (!gliding) settleSoon();
    };

    const onWheel = event => {
      if (!settingsRef.current?.smoothScroll || motion.matches || event.defaultPrevented || event.ctrlKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const page = measured ? measured.viewHeight : windowed ? window.innerHeight : root.clientHeight;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? page : 1);
      if (!delta || scrollsInside(event.target, windowed ? document.body : root, delta)) return;
      const limit = measured ? measured.scrollLimit : maxScroll();
      const base = gliding ? goal : readScroll();
      if ((delta < 0 && base <= 0) || (delta > 0 && base >= limit - 0.5)) return;
      event.preventDefault();
      scrollDir = delta > 0 ? 1 : -1;
      window.clearTimeout(rest);
      glideTo(base + delta);
    };

    const onPress = () => {
      pressed = true;
      if (gliding) {
        cancelAnimationFrame(glide);
        gliding = false;
        glide = 0;
      }
      window.clearTimeout(rest);
    };

    const onRelease = () => {
      if (!pressed) return;
      pressed = false;
      settleSoon();
    };

    const targetControlRef = controlRefHolder.current;
    if (targetControlRef) {
      targetControlRef.current = { goToIndex };
    }

    const observer = new ResizeObserver(remeasureAndSchedule);
    observer.observe(root);
    observer.observe(inner);
    target.addEventListener('scroll', onScroll, { passive: true });
    target.addEventListener('wheel', onWheel, { passive: false });
    target.addEventListener('pointerdown', onPress, { passive: true });
    window.addEventListener('pointerup', onRelease, { passive: true });
    window.addEventListener('pointercancel', onRelease, { passive: true });
    window.addEventListener('resize', remeasureAndSchedule, { passive: true });
    scheduleRef.current = remeasureAndSchedule;
    measure();
    update();

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(glide);
      window.clearTimeout(rest);
      observer.disconnect();
      target.removeEventListener('scroll', onScroll);
      target.removeEventListener('wheel', onWheel);
      target.removeEventListener('pointerdown', onPress);
      window.removeEventListener('pointerup', onRelease);
      window.removeEventListener('pointercancel', onRelease);
      window.removeEventListener('resize', remeasureAndSchedule);
      if (targetControlRef) targetControlRef.current = null;
      scheduleRef.current = null;
    };
  }, [useWindowScroll]);

  return (
    <div
      ref={rootRef}
      className={`scroll-stack ${useWindowScroll ? 'scroll-stack--window' : 'scroll-stack--contained'} ${className}`.trim()}
    >
      <div ref={innerRef} className="scroll-stack__inner">
        {items.map((child, index) => {
          const gap = itemDistance - (items.length - index) * itemStackDistance;
          return (
            <Fragment key={isValidElement(child) ? (child.key ?? index) : index}>
              {index > 0 && (
                <div aria-hidden="true" style={{ height: Math.max(0, gap), marginTop: Math.min(0, gap) }} />
              )}
              <div
                data-stack-slot=""
                className="scroll-stack__slot"
                style={{
                  top: `calc(${toLength(stackPosition)} + ${index * itemStackDistance}px)`,
                  marginBottom: (items.length - 1 - index) * itemStackDistance,
                  zIndex: index + 1
                }}
              >
                {child}
              </div>
            </Fragment>
          );
        })}
        <div ref={endRef} className="scroll-stack__end" aria-hidden="true" />
      </div>
    </div>
  );
};

export default ScrollStack;
