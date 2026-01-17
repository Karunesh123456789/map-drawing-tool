/**
 * Dynamic configuration for shape limits.
 * Easily adjustable maximum shapes per type.
 */
export const SHAPE_LIMITS = {
  Polygon: 10,
  Rectangle: 5,
  Circle: 5,
  LineString: 20
} as const;

/**
 * Map configuration
 */
export const MAP_CONFIG = {
  center: [20.5937, 78.9629] as [number, number], // Central India
  zoom: 5,
  tileUrl: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution: "© OpenStreetMap contributors"
};