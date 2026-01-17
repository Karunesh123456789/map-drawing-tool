import { useRef, useState } from "react";
import L from "leaflet";
import type { Feature } from "geojson";
import { SHAPE_LIMITS } from "../config/config";
import { applyPolygonRules } from "../utils/polygonRules";

/**
 * Custom hook for managing drawn features on the map.
 * Handles adding, removing, and validating features.
 */
export const useFeatures = () => {
  const [features, setFeatures] = useState<Feature[]>([]);
  const featureGroupRef = useRef<L.FeatureGroup>(null);

  /**
   * Adds a new feature to the collection after validation.
   */
  const addFeature = (feature: Feature) => {
    setFeatures(prev => [...prev, feature]);
  };

  /**
   * Removes a layer from the map.
   */
  const removeLayer = (layer: L.Layer) => {
    featureGroupRef.current?.removeLayer(layer);
  };

  /**
   * Replaces an old layer with a new processed feature.
   */
  const replaceLayer = (oldLayer: L.Layer, feature: Feature) => {
    removeLayer(oldLayer);
    const newLayer = L.geoJSON(feature);
    newLayer.eachLayer(l =>
      featureGroupRef.current?.addLayer(l)
    );
  };

  /**
   * Handles the creation of new drawn shapes.
   * Applies validation rules and shape limits.
   */
  const handleCreated = (e: any) => {
    const layer = e.layer;
    const feature = layer.toGeoJSON();
    const type = feature.geometry.type;

    // LineStrings have no overlap restrictions
    if (type === "LineString") {
      addFeature(feature);
      return;
    }

    // Shape limit check
    const currentCount = features.filter(
      f => f.geometry.type === type
    ).length;

    if (currentCount >= SHAPE_LIMITS[type as keyof typeof SHAPE_LIMITS]) {
      alert(`Maximum ${type} limit reached`);
      removeLayer(layer);
      return;
    }

    try {
      const processed = applyPolygonRules(feature, features);
      replaceLayer(layer, processed);
      addFeature(processed);
    } catch (err: any) {
      alert(err.message);
      removeLayer(layer);
    }
  };

  return {
    features,
    featureGroupRef,
    handleCreated
  };
};