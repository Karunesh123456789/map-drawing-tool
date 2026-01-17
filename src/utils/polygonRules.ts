import booleanDisjoint from "@turf/boolean-disjoint";
import booleanContains from "@turf/boolean-contains";
import difference from "@turf/difference";
import type { Feature } from "geojson";

/**
 * Applies polygon overlap rules to ensure non-overlapping shapes.
 * - Blocks fully enclosing polygons
 * - Auto-trims partial overlaps
 * - Allows disjoint polygons
 *
 * @param newFeature - The newly drawn feature
 * @param existingFeatures - Array of already drawn features
 * @returns Processed feature or throws error
 */
export const applyPolygonRules = (
  newFeature: Feature,
  existingFeatures: Feature[]
): Feature => {
  let result = newFeature;

  for (const existing of existingFeatures) {
    // LineStrings have no overlap restrictions
    if (existing.geometry.type === "LineString") {
      continue;
    }

    // Skip if shapes don't overlap at all
    if (booleanDisjoint(result, existing)) {
      continue;
    }

    // ❌ Fully enclosing polygon → BLOCK
    if (booleanContains(result, existing)) {
      throw new Error("Polygon cannot fully enclose another polygon");
    }

    // ✂️ Partial overlap → AUTO TRIM
    // @ts-ignore - Turf types issue
    const diff = difference(result, existing);
    if (!diff) {
      throw new Error("Invalid polygon overlap detected");
    }

    result = diff;
  }

  return result;
};