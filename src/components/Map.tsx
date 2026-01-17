import { MapContainer, TileLayer, FeatureGroup } from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import { MAP_CONFIG } from "../config/config";
import type { RefObject } from "react";
import type L from "leaflet";

interface MapProps {
  featureGroupRef: RefObject<L.FeatureGroup>;
  onCreated: (e: any) => void;
}

/**
 * Map component that renders the OpenStreetMap with drawing controls.
 */
export const Map = ({ featureGroupRef, onCreated }: MapProps) => {
  return (
    <MapContainer
      center={MAP_CONFIG.center}
      zoom={MAP_CONFIG.zoom}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        url={MAP_CONFIG.tileUrl}
        attribution={MAP_CONFIG.attribution}
      />

      <FeatureGroup ref={featureGroupRef}>
        <EditControl
          position="topright"
          onCreated={onCreated}
          draw={{
            polygon: true,
            rectangle: true,
            circle: true,
            polyline: true,
            marker: false,
            circlemarker: false
          }}
        />
      </FeatureGroup>
    </MapContainer>
  );
};