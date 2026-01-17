import { Map } from "./components/Map";
import { ExportButton } from "./components/ExportButton";
import { useFeatures } from "./hooks/useFeatures";
import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";

// Fix for default markers in webpack/bundlers
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

/**
 * Main application component for the map drawing tool.
 * Provides a full-screen map with drawing capabilities and export functionality.
 */
export default function App() {
  const { features, featureGroupRef, handleCreated } = useFeatures();

  return (
    <>
      <ExportButton features={features} />
      <Map featureGroupRef={featureGroupRef} onCreated={handleCreated} />
    </>
  );
}