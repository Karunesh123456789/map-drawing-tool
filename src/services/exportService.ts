import type { Feature } from "geojson";

/**
 * Exports drawn features as a GeoJSON file.
 * Downloads the file to user's default download location.
 *
 * @param features - Array of drawn features
 */
export const exportGeoJSON = (features: Feature[]): void => {
  const geojson = {
    type: "FeatureCollection",
    features: features.map(f => ({
      ...f,
      properties: {
        shapeType: f.geometry.type
      }
    }))
  };

  const blob = new Blob(
    [JSON.stringify(geojson, null, 2)],
    { type: "application/json" }
  );

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "drawn-features.geojson";
  link.click();

  // Clean up the URL object
  URL.revokeObjectURL(link.href);
};