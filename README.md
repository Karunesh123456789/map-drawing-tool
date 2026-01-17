# Map Drawing Tool

A React + TypeScript web application for drawing and managing geometrical features on OpenStreetMap tiles.

## Features

- **Map Rendering**: OpenStreetMap free tiles with smooth zooming and panning
- **Drawing Tools**: Draw Circles, Rectangles, Polygons, and Line Strings
- **Spatial Constraints**: Non-overlapping polygons with auto-trim functionality
- **Export**: Download all drawn features as GeoJSON
- **Dynamic Configuration**: Easily adjustable shape limits

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Mapping**: Leaflet + React-Leaflet + React-Leaflet-Draw
- **Spatial Operations**: Turf.js
- **Build Tool**: Vite
- **Styling**: CSS

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── Map.tsx
│   └── ExportButton.tsx
├── hooks/         # Custom React hooks
│   └── useFeatures.ts
├── utils/         # Utility functions
│   └── polygonRules.ts
├── services/      # External services
│   └── exportService.ts
├── config/        # Configuration files
│   └── config.ts
├── App.tsx        # Main application component
├── main.tsx       # Application entry point
└── index.css      # Global styles
```

## Installation & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**: http://localhost:5173

## Usage

1. **Draw Shapes**: Use the toolbar on the top-right of the map
2. **Constraints**:
   - Polygons, Rectangles, Circles cannot overlap
   - Overlaps are automatically trimmed
   - Full enclosure is blocked with error message
   - Line Strings can overlap freely
3. **Limits**: Configurable maximum shapes per type in `src/config/config.ts`
4. **Export**: Click "Export GeoJSON" to download features

## Polygon Overlap Logic

The application enforces non-overlapping rules for polygonal shapes (Polygon, Rectangle, Circle) using Turf.js spatial operations:

1. **Disjoint Check**: If shapes don't overlap at all, allow both
2. **Enclosure Block**: If a new shape fully contains an existing shape, throw error and reject
3. **Auto-Trim**: If shapes partially overlap, use `turf.difference()` to trim the new shape
4. **LineString Exemption**: LineStrings can cross/overlap any shapes without restrictions

**Example Flow**:
- User draws a polygon
- System checks against all existing polygons
- If overlap detected, applies trimming logic
- If trimming fails or enclosure detected, shows alert and removes invalid shape

## Sample GeoJSON Export

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[78.0, 20.0], [79.0, 20.0], [79.0, 21.0], [78.0, 21.0], [78.0, 20.0]]]
      },
      "properties": {
        "shapeType": "Polygon"
      }
    }
  ]
}
```

## Configuration

Edit `src/config/config.ts` to adjust:
- Shape limits per type
- Map center and zoom
- Tile provider URL

## Code Quality

- Strict TypeScript typing
- Modular component architecture
- Custom hooks for state management
- Separated concerns (config, utils, services)
- Inline comments for complex logic