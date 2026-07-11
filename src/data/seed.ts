import type { QuantityMap } from "../types";

// Reproduces the exact initial state shown in the design:
// Cam v4 x1 (white), Cam Pan v3 x2 (white), Motion Sensor x2, Sense Hub x1,
// MicroSD Card x2, Cam Unlimited plan x1. Everything else starts at 0.
export const SEED_QUANTITIES: QuantityMap = {
  "cam-v4:white": 1,
  "cam-pan-v3:white": 2,
  "sense-motion-sensor:sense-motion-sensor": 2,
  "sense-hub:sense-hub": 1,
  "microsd-256:microsd-256": 2,
  "cam-unlimited:cam-unlimited": 1,
};

export const SEED_ACTIVE_VARIANT: Record<string, string> = {
  "cam-v4": "white",
  "cam-pan-v3": "white",
  "cam-floodlight-v2": "white",
  "battery-cam-pro": "white",
};
