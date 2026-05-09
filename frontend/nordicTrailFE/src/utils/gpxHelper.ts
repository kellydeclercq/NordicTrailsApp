import type { TrailCoords } from "../types/uploadRoute";


export const getTrailCoordinates = async (
  gpxFile: File,
): Promise<TrailCoords | null> => {
  try {
    const text = await gpxFile.text();

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(text, "text/xml");

    // DOMParser signals malformed XML via a <parsererror> element
    if (xmlDoc.querySelector("parsererror")) {
      return null;
    }

    const firstPoint =
      xmlDoc.querySelector("trkpt") ?? xmlDoc.querySelector("wpt");

    if (!firstPoint) {
      return null;
    }

    const latRaw = firstPoint.getAttribute("lat");
    const lonRaw = firstPoint.getAttribute("lon");

    if (!latRaw || !lonRaw) {
      return null;
    }

    const lat = parseFloat(latRaw);
    const lon = parseFloat(lonRaw);

    if (isNaN(lat) || isNaN(lon)) {
      return null;
    }
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return null; // coordinate values out of range
    }

    return { lat, lon };
  } catch {
    // gpxFile.text() can throw on read failure
    return null;
  }
};
