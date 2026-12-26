// ==================================================
// SHARED TYPES
// ==================================================

export interface ProjectCardData {
  badge: string;
  title: string;
  imageUrl: string;
  description?: string;
  tags?: string[];
  buttonText?: string;
  href?: string;
}

// ==================================================
// CAROUSEL STATE TYPES
// ==================================================

export interface Measurements {
  positions: number[];
  cardWidth: number;
  setWidth: number;
  viewportWidth: number;
}

export interface DragState {
  active: boolean;
  moved: boolean;
  pointerStartX: number;
  trackStartX: number;
  lastPointerX: number;
  lastPointerTime: number;
  velocity: number;
}

export interface MotionState {
  velocity: number;
  momentumActive: boolean;
  autoScrollActive: boolean;
}

// ==================================================
// GALLERY CONFIGURATION
// ==================================================

export const GALLERY_CONFIG = {
  copies: 3,

  // Automatic scrolling
  autoScroll: {
    startOnLoad: true,
    speed: 100,
    delay: 10000,
  },

  // Dragging and momentum
  drag: {
    threshold: 5,
    maxVelocity: 2500,
    minMomentumVelocity: 80,
    stopVelocity: 25,
    friction: 4,
    wheelMultiplier: 8,
  },

  // Card snapping
  snap: {
    duration: 0.5,
    ease: "power3.out",
  },

  // Card scaling
  scaling: {
    minScale: 0.90,
    maxScale: 1.00,

    // Distance from the center where scaling reaches minimum.
    focusRange: 1.0,

    // Higher values make cards grow faster.
    growSpeed: 12,

    // Higher values make cards shrink faster.
    shrinkSpeed: 9,
  },

  // Debugging
  debug: {
    enabled: false,
    interval: 300,
  },
} as const;

// ==================================================
// DEFAULT CARD CONTENT
// ==================================================

export const DEFAULT_DESCRIPTION =
  "A sleek analytics dashboard to show insights and display multiple real-time statistical data management.";

export const DEFAULT_TECHNOLOGIES = [
  "React",
  "TypeScript",
];
