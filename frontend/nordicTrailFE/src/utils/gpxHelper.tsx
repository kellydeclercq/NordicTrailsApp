import axios from "axios";


interface TrailCoords {
  lat: number;
  lon: number;
}

//TODO deze fucntie naar backend brengen en gewoon alles laten werken via gpx coordinaten in de backen + object teruggeven met inforamtie over locatie en weer
export const getTrailCoordinates = async (
  gpxBlobName: string,
): Promise<TrailCoords | null> => {
  try {
    const response = await axios.get(
      `http://localhost:5175/export/gpx/${gpxBlobName}`,
      {
        responseType: "text",
      },
    );

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(response.data, "text/xml");

    // We zoeken eerst naar een trackpoint, en erna een waypoint
    const firstPoint =
      xmlDoc.querySelector("trkpt") || xmlDoc.querySelector("wpt");

    if (firstPoint) {
      const lat = firstPoint.getAttribute("lat");
      const lon = firstPoint.getAttribute("lon");

      if (lat && lon) {
        return {
          lat: parseFloat(lat),
          lon: parseFloat(lon),
        };
      }
    }

    return null;
  } catch (error) {
    console.error("Fout bij het parsen van GPX coördinaten:", error);
    return null;
  }
};
