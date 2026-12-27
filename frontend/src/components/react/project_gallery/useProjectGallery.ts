
import { useRef } from "react";

import type {
  PointerEvent as ReactPointerEvent,
  MouseEvent as ReactMouseEvent,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  GALLERY_CONFIG,
  type ProjectCardData,
  type Measurements,
  type DragState,
  type MotionState,
} from "./gallery.config";

gsap.registerPlugin(useGSAP);

// ==================================================
// GALLERY HOOK
// ==================================================

export function useProjectGallery(cards: ProjectCardData[]) {

  // ==================================================
  // DOM REFERENCES
  // ==================================================

  const galleryRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // ==================================================
  // INTERACTION STATE
  // ==================================================

  const dragRef = useRef<DragState>({
    active: false,
    moved: false,
    pointerStartX: 0,
    trackStartX: 0,
    lastPointerX: 0,
    lastPointerTime: 0,
    velocity: 0,
  });

  const suppressClickRef = useRef(false);

  const clickResetTimerRef =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  const touchStartYRef = useRef(0);

  // ==================================================
  // ANIMATION STATE
  // ==================================================

  const motionRef = useRef<MotionState>({
    velocity: 0,
    momentumActive: false,
    autoScrollActive: false,
  });

  const isSnappingRef = useRef(false);

  const idleTimerRef =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  // ==================================================
  // MEASUREMENTS
  // ==================================================

  const measurementsRef = useRef<Measurements>({
    positions: [],
    cardWidth: 0,
    setWidth: 0,
    viewportWidth: 0,
  });

  // ==================================================
  // CARD REFERENCES
  // ==================================================

  const cardFramesRef = useRef<HTMLElement[]>([]);
  const cardElementsRef = useRef<HTMLElement[]>([]);
  const currentScalesRef = useRef<number[]>([]);

  const lastDebugTimeRef = useRef(0);

  // ==================================================
  // TRACK POSITIONING
  // ==================================================

  function getTrackX(): number {
    if (!trackRef.current) return 0;

    return gsap.getProperty(
      trackRef.current,
      "x"
    ) as number;
  }

  function getSnapX(index: number): number {
    const {
      positions,
      cardWidth,
      viewportWidth,
    } = measurementsRef.current;

    const position = positions[index];

    if (position === undefined) return 0;

    return (
      viewportWidth / 2 -
      (position + cardWidth / 2)
    );
  }

  function normalizeTrackX(value: number): number {
    const {
      positions,
      setWidth,
      cardWidth,
    } = measurementsRef.current;

    const count = cards.length;

    if (!setWidth || !count) return value;

    const firstCenter = getSnapX(count);

    const spacing =
      positions[count + 1] !== undefined
        ? positions[count + 1] - positions[count]
        : cardWidth;

    const upperBoundary = firstCenter + spacing / 2;

    const offset =
      ((upperBoundary - value) % setWidth + setWidth) %
      setWidth;

    return upperBoundary - offset;
  }

  // ==================================================
  // CARD SCALING
  // ==================================================

  function updateCardScales(deltaSeconds: number): void {
    const gallery = galleryRef.current;

    if (!gallery || !cardFramesRef.current.length) return;

    const scaling = GALLERY_CONFIG.scaling;

    // Find the center of the visible gallery.
    const galleryRect = gallery.getBoundingClientRect();

    const viewportCenter =
      galleryRect.left + galleryRect.width / 2;

    const debugRows: Array<Record<string, number>> = [];

    cardFramesRef.current.forEach((frame, index) => {
      const card = cardElementsRef.current[index];

      if (!card) return;

      // Measure the actual card position.
      const frameRect = frame.getBoundingClientRect();

      const cardCenter =
        frameRect.left + frameRect.width / 2;

      // Distance from the gallery center.
      const distance = Math.abs(
        cardCenter - viewportCenter
      );

      // Determine the scaling range.
      const focusDistance = Math.max(
        frameRect.width * scaling.focusRange,
        1
      );

      // Convert distance to a value between 0 and 1.
      const progress = gsap.utils.clamp(
        0,
        1,
        1 - distance / focusDistance
      );

      // Smooth interpolation based on distance.
      const easedProgress =
        progress * progress * (3 - 2 * progress);

      // Calculate target scale.
      const targetScale =
        scaling.minScale +
        easedProgress *
          (scaling.maxScale - scaling.minScale);

      // --------------------------------------------
      // Growth and shrink speed
      // --------------------------------------------

      const currentScale =
        currentScalesRef.current[index] ??
        scaling.minScale;

      const isGrowing = targetScale > currentScale;

      const speed = isGrowing
        ? scaling.growSpeed
        : scaling.shrinkSpeed;

      const interpolation =
        1 - Math.exp(
          -speed * Math.max(deltaSeconds, 0)
        );

      let nextScale =
        currentScale +
        (targetScale - currentScale) * interpolation;

      // Prevent tiny floating-point differences.
      if (Math.abs(targetScale - nextScale) < 0.001) {
        nextScale = targetScale;
      }

      currentScalesRef.current[index] = nextScale;

      // Apply the scale directly through GSAP.
      gsap.set(card, {
        scale: nextScale,
      });

      // --------------------------------------------
      // Debugging
      // --------------------------------------------

      if (GALLERY_CONFIG.debug.enabled) {
        debugRows.push({
          index,
          distance: Math.round(distance),
          progress: Number(progress.toFixed(3)),
          targetScale: Number(targetScale.toFixed(3)),
          currentScale: Number(nextScale.toFixed(3)),
        });
      }
    });

    // Log at a controlled interval.
    const now = performance.now();

    if (
      GALLERY_CONFIG.debug.enabled &&
      now - lastDebugTimeRef.current >=
        GALLERY_CONFIG.debug.interval
    ) {
      lastDebugTimeRef.current = now;

      console.groupCollapsed("[Gallery Scale Debug]");
      console.log("Gallery center:", viewportCenter);
      console.table(debugRows);
      console.groupEnd();
    }
  }

  // ==================================================
  // AUTOPLAY TIMER
  // ==================================================

  function clearIdleTimer(): void {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }

  function scheduleAutoScroll(): void {
    motionRef.current.autoScrollActive = false;

    clearIdleTimer();

    idleTimerRef.current = window.setTimeout(() => {
      idleTimerRef.current = null;

      // Don't restart autoplay during dragging,
      // momentum, or snapping.
      if (
        dragRef.current.active ||
        motionRef.current.momentumActive ||
        isSnappingRef.current
      ) {
        scheduleAutoScroll();
        return;
      }

      motionRef.current.autoScrollActive = true;
    }, GALLERY_CONFIG.autoScroll.delay);
  }

  // ==================================================
  // SNAPPING
  // ==================================================

  function getClosestCardIndex(trackX: number): number {
    const { positions } = measurementsRef.current;

    let closestIndex = 0;
    let closestDistance = Infinity;

    positions.forEach((_, index) => {
      const distance = Math.abs(
        getSnapX(index) - trackX
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }

  function snapToNearest(): void {
    const track = trackRef.current;

    if (!track || !cards.length) return;

    const closestIndex = getClosestCardIndex(getTrackX());

    // Move to the equivalent card in the middle set.
    const logicalIndex = closestIndex % cards.length;
    const middleCopyIndex = logicalIndex + cards.length;

    gsap.killTweensOf(track);

    isSnappingRef.current = true;

    gsap.to(track, {
      x: getSnapX(middleCopyIndex),
      duration: GALLERY_CONFIG.snap.duration,
      ease: GALLERY_CONFIG.snap.ease,

      onComplete: () => {
        if (!trackRef.current) return;

        const finalX = getTrackX();

        gsap.set(trackRef.current, {
          x: normalizeTrackX(finalX),
        });

        isSnappingRef.current = false;
      },
    });
  }

  // ==================================================
  // MOMENTUM
  // ==================================================

  function startMomentum(initialVelocity: number): void {
    const motion = motionRef.current;
    const drag = GALLERY_CONFIG.drag;

    motion.velocity = gsap.utils.clamp(
      -drag.maxVelocity,
      drag.maxVelocity,
      initialVelocity
    );

    if (
      Math.abs(motion.velocity) <
      drag.minMomentumVelocity
    ) {
      motion.momentumActive = false;
      motion.velocity = 0;

      snapToNearest();
      return;
    }

    motion.momentumActive = true;
  }

  // ==================================================
  // CLICK PROTECTION
  // ==================================================

  function handleClickCapture(
    event: ReactMouseEvent<HTMLDivElement>
  ): void {
    // Allow normal clicks unless the gallery was dragged.
    if (!suppressClickRef.current) return;

    // Prevent accidental navigation after dragging.
    event.preventDefault();
    event.stopPropagation();

    suppressClickRef.current = false;

    if (clickResetTimerRef.current !== null) {
      window.clearTimeout(clickResetTimerRef.current);
      clickResetTimerRef.current = null;
    }
  }

  // ==================================================
  // DESKTOP POINTER INTERACTION
  // ==================================================

  function handlePointerDown(
    event: ReactPointerEvent<HTMLDivElement>
  ): void {
    // Mobile uses native touch events instead.
    if (event.pointerType === "touch") return;

    if (event.pointerType === "mouse" && event.button !== 0) return;

    const target = event.target;

    // Allow links and buttons to work normally.
    if (
      target instanceof Element &&
      target.closest("a, button")
    ) {
      return;
    }

    const track = trackRef.current;

    if (!track) return;

    scheduleAutoScroll();

    const drag = dragRef.current;
    const motion = motionRef.current;

    drag.active = true;
    drag.moved = false;

    drag.pointerStartX = event.clientX;
    drag.trackStartX = getTrackX();

    drag.lastPointerX = event.clientX;
    drag.lastPointerTime = performance.now();

    drag.velocity = 0;

    motion.momentumActive = false;
    motion.velocity = 0;

    // Stop any existing snap animation.
    isSnappingRef.current = false;
    gsap.killTweensOf(track);

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLDivElement>
  ): void {
    // Mobile uses native touch events instead.
    if (event.pointerType === "touch") return;

    const drag = dragRef.current;
    const track = trackRef.current;

    if (!drag.active || !track) return;

    const deltaX = event.clientX - drag.pointerStartX;

    if (
      Math.abs(deltaX) > GALLERY_CONFIG.drag.threshold
    ) {
      drag.moved = true;
    }

    if (!drag.moved) return;

    event.preventDefault();

    // Update the track position.
    const nextX = normalizeTrackX(
      drag.trackStartX + deltaX
    );

    gsap.set(track, {
      x: nextX,
    });

    // Calculate pointer velocity.
    const now = performance.now();
    const elapsed = now - drag.lastPointerTime;

    if (elapsed > 0) {
      drag.velocity =
        ((event.clientX - drag.lastPointerX) / elapsed) *
        1000;
    }

    drag.lastPointerX = event.clientX;
    drag.lastPointerTime = now;
  }

  function handlePointerUp(
    event: ReactPointerEvent<HTMLDivElement>
  ): void {
    // Mobile uses native touch events instead.
    if (event.pointerType === "touch") return;

    const drag = dragRef.current;

    if (!drag.active) return;

    drag.active = false;

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (drag.moved) {
      // Continue movement using momentum.
      startMomentum(drag.velocity);
    }

    drag.moved = false;

    scheduleAutoScroll();
  }

  function handlePointerCancel(
    event: ReactPointerEvent<HTMLDivElement>
  ): void {
    // Mobile uses native touch events instead.
    if (event.pointerType === "touch") return;

    const drag = dragRef.current;

    if (!drag.active) return;

    drag.active = false;

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (drag.moved) {
      const motion = motionRef.current;

      motion.momentumActive = false;
      motion.velocity = 0;

      snapToNearest();
    }

    drag.moved = false;

    scheduleAutoScroll();
  }

  // ==================================================
  // NATIVE MOBILE TOUCH INTERACTION
  // ==================================================

  // ----------------------------------------------
  // Touch Start
  // ----------------------------------------------

  function handleTouchStart(event: TouchEvent): void {
    // Only support one finger at a time.
    if (event.touches.length !== 1) return;

    const touch = event.touches[0];
    const track = trackRef.current;

    if (!track) return;

    scheduleAutoScroll();

    const drag = dragRef.current;
    const motion = motionRef.current;

    // Initialize touch dragging.
    drag.active = true;
    drag.moved = false;

    drag.pointerStartX = touch.clientX;
    drag.trackStartX = getTrackX();

    drag.lastPointerX = touch.clientX;
    drag.lastPointerTime = performance.now();

    drag.velocity = 0;

    // Store the vertical starting position.
    touchStartYRef.current = touch.clientY;

    // Stop existing motion.
    motion.momentumActive = false;
    motion.velocity = 0;

    isSnappingRef.current = false;

    gsap.killTweensOf(track);
  }

  // ----------------------------------------------
  // Touch Move
  // ----------------------------------------------

  function handleTouchMove(event: TouchEvent): void {
    const drag = dragRef.current;
    const track = trackRef.current;

    if (!drag.active || !track) return;

    // Cancel dragging if multiple fingers are introduced.
    if (event.touches.length !== 1) {
      handleTouchCancel();
      return;
    }

    const touch = event.touches[0];

    const deltaX = touch.clientX - drag.pointerStartX;
    const deltaY = touch.clientY - touchStartYRef.current;

    // --------------------------------------------
    // Determine swipe direction
    // --------------------------------------------

    if (!drag.moved) {
      const hasPassedThreshold =
        Math.max(Math.abs(deltaX), Math.abs(deltaY)) >
        GALLERY_CONFIG.drag.threshold;

      if (!hasPassedThreshold) return;

      // Let the browser handle vertical page scrolling.
      if (Math.abs(deltaY) > Math.abs(deltaX)) {
        drag.active = false;
        drag.moved = false;

        scheduleAutoScroll();
        return;
      }

      // Horizontal gesture: take control of the gallery.
      drag.moved = true;
    }

    // Prevent the browser from handling horizontal movement.
    if (event.cancelable) {
      event.preventDefault();
    }

    // --------------------------------------------
    // Move the gallery
    // --------------------------------------------

    const nextX = normalizeTrackX(
      drag.trackStartX + deltaX
    );

    gsap.set(track, {
      x: nextX,
    });

    // --------------------------------------------
    // Calculate touch velocity
    // --------------------------------------------

    const now = performance.now();
    const elapsed = now - drag.lastPointerTime;

    if (elapsed > 0) {
      drag.velocity =
        ((touch.clientX - drag.lastPointerX) / elapsed) *
        1000;
    }

    drag.lastPointerX = touch.clientX;
    drag.lastPointerTime = now;
  }

  // ----------------------------------------------
  // Touch End
  // ----------------------------------------------

  function handleTouchEnd(): void {
    const drag = dragRef.current;

    if (!drag.active) return;

    drag.active = false;

    if (drag.moved) {
      // Prevent accidental project clicks after dragging.
      suppressClickRef.current = true;

      if (clickResetTimerRef.current !== null) {
        window.clearTimeout(clickResetTimerRef.current);
      }

      clickResetTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
        clickResetTimerRef.current = null;
      }, 500);

      // Continue movement using momentum.
      startMomentum(drag.velocity);
    }

    drag.moved = false;

    scheduleAutoScroll();
  }

  // ----------------------------------------------
  // Touch Cancel
  // ----------------------------------------------

  function handleTouchCancel(): void {
    const drag = dragRef.current;

    if (!drag.active) return;

    drag.active = false;

    if (drag.moved) {
      const motion = motionRef.current;

      motion.momentumActive = false;
      motion.velocity = 0;

      // Return to the nearest card.
      snapToNearest();
    }

    drag.moved = false;

    scheduleAutoScroll();
  }

  // ==================================================
  // CAROUSEL INITIALIZATION
  // ==================================================

  useGSAP(
    () => {
      const gallery = galleryRef.current;
      const track = trackRef.current;

      if (!gallery || !track || !cards.length) return;

      // --------------------------------------------
      // Measure carousel
      // --------------------------------------------

      function measureCarousel(): void {
        if (!track || !gallery) return;

        const frames = Array.from(
          track.querySelectorAll<HTMLElement>(".card-frame")
        );

        if (!frames.length) return;

        const previousPositions =
          measurementsRef.current.positions;

        // Preserve the currently focused card on resize.
        const previousLogicalIndex =
          previousPositions.length
            ? getClosestCardIndex(getTrackX()) % cards.length
            : 0;

        const trackRect = track.getBoundingClientRect();

        const firstFrame = frames[0];

        if (!firstFrame) return;

        const viewportWidth = gallery.clientWidth;
        const cardWidth = firstFrame.offsetWidth;

        // Positions are relative to the track.
        const positions = frames.map((frame) => {
          return (
            frame.getBoundingClientRect().left -
            trackRect.left
          );
        });

        const firstPosition = positions[0];
        const secondSetPosition = positions[cards.length];

        if (
          firstPosition === undefined ||
          secondSetPosition === undefined
        ) {
          return;
        }

        const setWidth =
          secondSetPosition - firstPosition;

        if (!cardWidth || !setWidth) return;

        measurementsRef.current = {
          positions,
          cardWidth,
          setWidth,
          viewportWidth,
        };

        // Store card frames and card elements.
        cardFramesRef.current = frames;

        cardElementsRef.current = frames
          .map((frame) =>
            frame.querySelector<HTMLElement>(".project-card")
          )
          .filter(
            (card): card is HTMLElement => card !== null
          );

        if (
          cardElementsRef.current.length !== frames.length
        ) {
          console.error("[Gallery] Card/frame count mismatch.");
          return;
        }

        // Only initialize scale values when the card count changes.
        if (
          currentScalesRef.current.length !==
          cardElementsRef.current.length
        ) {
          currentScalesRef.current =
            cardElementsRef.current.map(
              () => GALLERY_CONFIG.scaling.minScale
            );

          gsap.set(cardElementsRef.current, {
            scale: GALLERY_CONFIG.scaling.minScale,
            transformOrigin: "center center",
            force3D: true,
          });
        }

        // Center the currently focused card.
        const targetIndex =
          previousLogicalIndex + cards.length;

        const initialX = getSnapX(targetIndex);

        gsap.set(track, {
          x: initialX,
          opacity: 1,
        });

        // Refresh the scaling after measuring.
        updateCardScales(1 / 60);
      }

      // --------------------------------------------
      // Wheel scrolling
      // --------------------------------------------

      function handleWheel(event: WheelEvent): void {
        // Let scrollable elements inside the gallery handle their own scrolling.
        const target = event.target;

        if (
          target instanceof Element &&
          target.closest(".project-description")
        ) {
          return;
        }

        // Use the wheel to move the gallery otherwise.
        event.preventDefault();

        scheduleAutoScroll();

        const delta =
          Math.abs(event.deltaX) > Math.abs(event.deltaY)
            ? event.deltaX
            : event.deltaY;

        const motion = motionRef.current;
        const drag = GALLERY_CONFIG.drag;

        gsap.killTweensOf(track);
        isSnappingRef.current = false;

        motion.velocity = gsap.utils.clamp(
          -drag.maxVelocity,
          drag.maxVelocity,
          motion.velocity -
            delta * drag.wheelMultiplier
        );

        motion.momentumActive = true;
      }

      // --------------------------------------------
      // Animation ticker
      // --------------------------------------------

      function updateMotion(
        _time: number,
        deltaTime: number
      ): void {
        const motion = motionRef.current;
        const drag = dragRef.current;

        const deltaSeconds = Math.min(
          Math.max(deltaTime / 1000, 0),
          0.1
        );

        // Don't move the track while dragging.
        if (!drag.active) {
          let currentX = getTrackX();

          // Automatic scrolling.
          if (motion.autoScrollActive) {
            currentX = normalizeTrackX(
              currentX -
                GALLERY_CONFIG.autoScroll.speed *
                  deltaSeconds
            );

            gsap.set(track, { x: currentX });
          }

          // Momentum scrolling.
          else if (motion.momentumActive) {
            currentX = normalizeTrackX(
              currentX +
                motion.velocity * deltaSeconds
            );

            gsap.set(track, { x: currentX });

            // Gradually slow down.
            motion.velocity *= Math.exp(
              -GALLERY_CONFIG.drag.friction *
                deltaSeconds
            );

            if (
              Math.abs(motion.velocity) <
              GALLERY_CONFIG.drag.stopVelocity
            ) {
              motion.momentumActive = false;
              motion.velocity = 0;

              snapToNearest();
            }
          }
        }

        // Update scaling on every frame.
        updateCardScales(deltaSeconds);
      }

      // ==================================================
      // START CAROUSEL
      // ==================================================

      measureCarousel();

      // Start scrolling immediately when configured.
      motionRef.current.autoScrollActive =
        GALLERY_CONFIG.autoScroll.startOnLoad;

      if (!GALLERY_CONFIG.autoScroll.startOnLoad) {
        scheduleAutoScroll();
      }

      // Respond to container size changes.
      const resizeObserver = new ResizeObserver(
        measureCarousel
      );

      resizeObserver.observe(gallery);

      // --------------------------------------------
      // Register event listeners
      // --------------------------------------------

      // Desktop wheel interaction.
      gallery.addEventListener("wheel", handleWheel, {
        passive: false,
      });

      // Native mobile touch interactions.
      gallery.addEventListener("touchstart", handleTouchStart, {
        passive: true,
      });

      gallery.addEventListener("touchmove", handleTouchMove, {
        passive: false,
      });

      gallery.addEventListener("touchend", handleTouchEnd, {
        passive: true,
      });

      gallery.addEventListener("touchcancel", handleTouchCancel, {
        passive: true,
      });

      // GSAP animation ticker.
      gsap.ticker.add(updateMotion);

      // ==================================================
      // CLEANUP
      // ==================================================

      return () => {
        resizeObserver.disconnect();

        // Remove wheel listener.
        gallery.removeEventListener(
          "wheel",
          handleWheel
        );

        // Remove native touch listeners.
        gallery.removeEventListener(
          "touchstart",
          handleTouchStart
        );

        gallery.removeEventListener(
          "touchmove",
          handleTouchMove
        );

        gallery.removeEventListener(
          "touchend",
          handleTouchEnd
        );

        gallery.removeEventListener(
          "touchcancel",
          handleTouchCancel
        );

        // Remove animation ticker.
        gsap.ticker.remove(updateMotion);

        clearIdleTimer();

        if (clickResetTimerRef.current !== null) {
          window.clearTimeout(clickResetTimerRef.current);
          clickResetTimerRef.current = null;
        }

        suppressClickRef.current = false;

        gsap.killTweensOf(track);
      };
    },
    {
      scope: galleryRef,
      dependencies: [cards.length],
      revertOnUpdate: true,
    }
  );

  // ==================================================
  // RETURN CONTROLS TO THE COMPONENT
  // ==================================================

  return {
    galleryRef,
    trackRef,

    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleClickCapture,
  };
}
