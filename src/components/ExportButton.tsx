import { exportGeoJSON } from "../services/exportService";
import type { Feature } from "geojson";

interface ExportButtonProps {
  features: Feature[];
}

/**
 * Button component for exporting drawn features as GeoJSON.
 */
export const ExportButton = ({ features }: ExportButtonProps) => {
  const handleExport = () => {
    exportGeoJSON(features);
  };

  return (
    <button
      onClick={handleExport}
      style={{
        position: "absolute",
        zIndex: 1000,
        top: 12,
        left: 12,
        padding: "10px 14px",
        background: "#1f2937",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      Export GeoJSON
    </button>
  );
};